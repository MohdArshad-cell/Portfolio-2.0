"""Run a local Spring Boot baseline. Requires Maven, Java 17+ and Python 3."""
from http.client import HTTPConnection
from pathlib import Path
import os
import subprocess
import sys
import tempfile
import time

pom = """<project>
  <modelVersion>4.0.0</modelVersion>
  <parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>3.5.9</version>
  </parent>
  <groupId>example</groupId><artifactId>baseline</artifactId><version>1</version>
  <dependencies><dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
  </dependency></dependencies>
  <build><plugins><plugin>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-maven-plugin</artifactId>
  </plugin></plugins></build>
</project>"""
source = """package example;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;

@SpringBootApplication
@RestController
public class Baseline {
    public static void main(String[] args) {
        SpringApplication.run(Baseline.class, args);
    }
    @GetMapping("/limited")
    String get() { return "ok"; }
}"""

with tempfile.TemporaryDirectory() as folder:
    root = Path(folder)
    (root / "pom.xml").write_text(pom)
    src = root / "src/main/java/example"
    src.mkdir(parents=True)
    (src / "Baseline.java").write_text(source)
    subprocess.run([os.getenv("MAVEN_CMD", "mvn"), "-q", "package", *sys.argv[1:]],
                   cwd=root, check=True, stdout=sys.stderr)
    server = subprocess.Popen(["java", "-jar", "target/baseline-1.jar",
                               "--server.address=127.0.0.1", "--server.port=39178"],
                              cwd=root, stdout=subprocess.PIPE, text=True)
    try:
        for line in server.stdout:
            if "Started Baseline in" in line:
                break
        else:
            raise RuntimeError("Server failed to start")
        conn = HTTPConnection("127.0.0.1", 39178, timeout=5)
        print("request,status,elapsed_us")
        for i in range(-49, 201):
            start = time.perf_counter_ns()
            conn.request("GET", "/limited")
            response = conn.getresponse()
            body = response.read()
            elapsed = (time.perf_counter_ns() - start) // 1000
            if response.status != 200 or body != b"ok":
                raise RuntimeError("Unexpected response")
            if i > 0:
                print(i, response.status, elapsed, sep=",")
        conn.close()
    finally:
        server.terminate()
        server.wait(timeout=20)
