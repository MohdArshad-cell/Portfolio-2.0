import { advance, defaults, initial, route } from "../lib/simulations/architecture";
import { guide, prompts } from "../lib/guide";
import { decisions } from "../data/decisions";
import { getProject } from "../data/projects";
import { measurements } from "../lib/benchmarks";
import { labs } from "../data/labs";
import { existsSync } from "node:fs";

it("routes only up to healthy capacity", () => {
  expect(route({...defaults,serviceDown:true})).toEqual({hits:24,writes:36,rejected:20});
  expect(route({...defaults,traffic:180})).toEqual({hits:48,writes:72,rejected:60});
});

it("preserves queued writes through a trip, cooldown, failed probe and recovery", () => {
  let state = initial;
  const offline = {...defaults,databaseDown:true};
  for(let i=0;i<3;i++) state=advance(state,offline);
  expect(state).toMatchObject({pending:144,cooldown:3,retries:2});
  for(let i=0;i<3;i++) state=advance(state,offline);
  expect(state).toMatchObject({pending:288,cooldown:0,retries:2});
  state=advance(state,offline);
  expect(state).toMatchObject({cooldown:3,retries:3});
  let written=0;
  for(let i=0;i<16;i++) {
    state=advance(state,defaults);
    written+=state.committed;
    expect(written+state.pending).toBe(state.second*48);
  }
  expect(state).toMatchObject({failures:0,pending:0,retries:4});
});

it("offers local answers to guide suggestions", () => {
  for(const question of prompts.filter(q=>q!=="Open résumé")) expect(guide(question)).toBeTruthy();
  expect(guide("Show me Arshad's strongest Java project.")?.links[0].href).toBe("/project/flashtix");
  expect(guide("Tell me something else")).toBeNull();
});

it("credits the research author for both spellings of the paper name", () => {
  for (const name of ["GeoSentinal", "GeoSentinel"]) {
    expect(guide("Who wrote " + name + "?")?.text).toContain("Mohd Arshad wrote the paper");
  }
});

it("connects design decisions to published content", () => {
  for(const topic of decisions) {
    expect(getProject(topic.project)?.caseStudyReady).toBe(true);
    expect(labs.some(lab=>lab.id===topic.project)).toBe(true);
    expect(existsSync("content/logs/"+topic.article+".md")).toBe(true);
  }
});

it("summarizes the published timing samples", () => {
  const {fusion,cache,breaker}=measurements();
  expect(fusion).toMatchObject({n:1000,clients:4,throughput:1551,p95:4.027,p99:4.8});
  expect(cache).toMatchObject({n:1000,hits:750});
  expect(breaker).toMatchObject({n:5,p50:1005.143});
});
