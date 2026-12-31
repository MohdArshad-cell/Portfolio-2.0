"""Run with Python 3.13, Git and a local checkout. Output goes to the current folder.
python components.py fusion /path/to/FusionRAG    # numpy, pydantic
python components.py breaker /path/to/EventPulse # sqlalchemy, pydantic-settings, coverage
Only named modules from the pinned commit are imported. No model or remote services.
"""
import csv
import logging
import math
import os
import subprocess
import sys
import tempfile
import time
from concurrent.futures import ThreadPoolExecutor
from http.client import HTTPConnection
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from types import SimpleNamespace

REVISIONS = {
    "fusion": ("6a5ca8987ebeb986a2db9618a8b923f0518a07b4",
               ["core/fusion", "core/semantic_cache", "core/models", "utils/logger"]),
    "breaker": ("75843d6800608fd7545edc07b36b4a558936a739",
                ["config", "services/circuit_breaker", "models/client", "models/base"]),
}


def record(name, header, rows):
    with (output / (name + ".csv")).open("w", newline="") as f:
        writer = csv.writer(f, lineterminator="\n")
        writer.writerow(header)
        writer.writerows(rows)
    times = sorted(r[-1] for r in rows)
    print(name, len(rows), "p50/p95/p99 (us)",
          [times[math.ceil(len(times) * q / 100) - 1] for q in (50, 95, 99)])


def fusion():
    import numpy as np
    from app.core.fusion import reciprocal_rank_fusion
    from app.core.models import Chunk, ScoredChunk
    from app.core.semantic_cache import SemanticQueryCache
    logging.disable(logging.INFO)
    items = [Chunk(id=str(i), doc_id="d", text="Example") for i in range(75)]
    lists = [[ScoredChunk(chunk=c, retriever=label) for c in part]
             for label, part in [("keyword", items[:50]), ("vector", items[25:])]]
    expected = ",".join(str(i) for i in range(25, 35)).encode()

    class Handler(BaseHTTPRequestHandler):
        protocol_version = "HTTP/1.1"

        def log_message(self, *args):
            pass

        def do_GET(self):
            result = reciprocal_rank_fusion(lists, top_n=10)
            body = ",".join(c.chunk.id for c in result).encode()
            self.send_response(200)
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            self.wfile.flush()

    with ThreadingHTTPServer(("127.0.0.1", 0), Handler) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        def request(pair):
            client, i = pair
            start = time.perf_counter_ns()
            conn = clients[client]
            conn.request("GET", "/rank")
            response = conn.getresponse()
            body = response.read()
            elapsed = (time.perf_counter_ns() - start) // 1000
            assert response.status == 200 and body == expected
            return client, i, response.status, elapsed

        def run(client):
            return [request((client, i)) for i in range(250)]

        clients = [HTTPConnection(*server.server_address, timeout=10) for _ in range(4)]
        try:
            with ThreadPoolExecutor(4) as pool:
                def warm(client):
                    for i in range(25):
                        request((client, i))
                list(pool.map(warm, range(4)))
                start = time.perf_counter_ns()
                results = list(pool.map(run, range(4)))
                duration = (time.perf_counter_ns() - start) // 1000
                print("wall_us", duration, "requests/s", 1e9 / duration)
                record("fusion", ["client", "request", "status", "run_wall_us", "elapsed_us"],
                       [(*row[:-1], duration, row[-1]) for group in results for row in group])
        finally:
            for conn in clients:
                conn.close()
            server.shutdown()

    vectors = np.random.default_rng(42).normal(size=(384, 384)).tolist()
    cache = SemanticQueryCache()
    for i, vector in enumerate(vectors[:128]):
        cache.put(str(i), vector, {"id": i})
    rows = []
    for i in range(1000):
        key = 128 + i // 4 if i % 4 == 0 else i % 128
        start = time.perf_counter_ns()
        hit = cache.lookup(vectors[key])
        elapsed = (time.perf_counter_ns() - start) // 1000
        assert (hit and hit[0]["id"] == key) if key < 128 else hit is None
        rows.append((i, key, int(hit is not None), elapsed))
    record("cache", ["request", "vector", "hit", "elapsed_us"], rows)
    print(cache.stats())


def breaker():
    from coverage import Coverage
    os.environ.update(CIRCUIT_BREAKER_FAILURE_THRESHOLD="3", CIRCUIT_BREAKER_RESET_SECONDS="1")
    file = Path("app/services/circuit_breaker.py").resolve()
    cov = Coverage(data_file=None, include=[str(file)])
    cov.start()
    from app.services.circuit_breaker import CircuitBreakerService as service
    from app.models.client import ClientState
    client = SimpleNamespace(state=ClientState.ACTIVE.value, consecutive_failures=0, paused_until=None)
    rows = []
    for i in range(5):
        assert service.is_client_available(client)[0]
        assert not service.record_failure(client)
        assert not service.record_failure(client)
        assert service.record_failure(client)
        start = time.perf_counter_ns()
        polls = 0
        while not service.is_client_available(client)[0]:
            polls += 1
            if polls > 150:
                raise TimeoutError("No probe")
            time.sleep(.01)
        assert service.is_client_available(client)[1] == "HALF_OPEN"
        service.record_success(client)
        assert client.state == "ACTIVE" and client.consecutive_failures == 0
        rows.append((i, polls, (time.perf_counter_ns() - start) // 1000))
    cov.stop()
    _, statements, _, missing, _ = cov.analysis2(str(file))
    print("breaker statement coverage", len(statements) - len(missing), "/", len(statements),
          "missing lines", missing)
    record("breaker", ["trial", "blocked_polls", "elapsed_us"], rows)


if __name__ == "__main__":
    mode, repo = sys.argv[1:]
    revision, files = REVISIONS[mode]
    output = Path.cwd()
    with tempfile.TemporaryDirectory() as tmp:
        for module in files:
            path = "app/" + module + ".py"
            dest = Path(tmp, path)
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(subprocess.check_output(["git", "-C", repo, "show", revision + ":" + path]))
        sys.path.insert(0, tmp)
        os.chdir(tmp)
        try:
            (fusion if mode == "fusion" else breaker)()
        finally:
            os.chdir(output)
