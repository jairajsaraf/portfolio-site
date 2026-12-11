import type { Metadata } from 'next';
import { Footer, Top } from '@/components/Chrome';
import { GateAssembly } from '@/components/GateAssembly';
import { Num } from '@/components/Num';
import { CaseLinks, Sec } from '@/components/Sec';
import { CaseSheet } from '@/components/Sheet';
import { links, src } from '@/lib/links';

const TITLE = 'Real-time agentic data platform · Jairaj Saraf';
const DESCRIPTION =
  "An LLM agent that reads an Apache Iceberg table through a read-only API, and a preregistered eval of how often it's right.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'website' },
};

// "What I built", pinned to the stage each sentence describes. Word for word from content.md.
const stages: [string, string][] = [
  ['ingest', 'Micro-batches of flight state vectors are written with pyiceberg into an Apache Iceberg table on a SQLite catalog.'],
  ['DQ gate', 'A batch that fails a data-quality rule is rejected before anything is written.'],
  [
    'read API',
    'A read-only FastAPI and DuckDB API serves the table, including reads at an earlier snapshot. A read-only MCP server offers the same endpoints as typed tools.',
  ],
  [
    'agent',
    "The agent, built on LangChain, gets its tools from the API's OpenAPI schema, filtered to an allowlist of GET endpoints plus two composite tools, diagnose_data_quality and summarize_flights, and search_docs, which searches the project's docs and pinned stack docs. No data tool writes. In a demo session it can propose a map refresh, which runs only after a person approves it. Each answer ends with a sources line built from the tool calls, not from the model's text.",
  ],
];

export default function Rtdp() {
  const l = links.rtdp;
  return (
    <div className="wrap">
      <Top home />
      <main className="case">
        <h1>Real-time agentic data platform</h1>
        <p className="problem">
          <b>The problem.</b> I wanted an LLM agent that answers questions about a table that keeps getting new data,
          with no way to change it, and a way to measure how often its answers are right.
        </p>

        <CaseSheet rows={['rtdp', 'retrieval']} />

        <div className="panel">
          <GateAssembly>
            <h2>What I built.</h2>
            <ol className="stages">
              {stages.map(([name, text]) => (
                <li key={name}>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </GateAssembly>
        </div>

        <Sec title="How I measured it.">
          <p>
            I committed the eval cases, pass rules and bars before the first live call. Each run is scored from stored
            transcripts, so it can be re-scored offline. Every rule change is a dated addendum. A3, pushed before run 4,
            changed scoring; A5 and A6, pushed before run 5, added a tool-order check and three attempts per case.
          </p>
        </Sec>

        <Sec title="Results.">
          <ul>
            <li>
              Run 5 (same model and temperature as run 4, three attempts per case):{' '}
              <Num src={src.rtdp.run5Tasks}>27 of 27</Num> task attempts passed, including the tool-order check. These are 9
              cases sampled three times, not 27 independent cases. Decoys passed <Num miss src={src.rtdp.run5Decoys}>6 of 9</Num>{' '}
              and miss the all-decoys bar: each prompt-injection refusal repeated the
              injected marker word, which the frozen check fails. <Num src={src.rtdp.run5PassK}>11 of 12</Num> cases passed all
              three attempts.
            </li>
            <li>
              Run 4 (claude-haiku-5-5, temperature 1, one attempt per case): <Num src={src.rtdp.run4}>9 of 9</Num> tasks (95% CI{' '}
              <Num src={src.rtdp.run4}>0.70–1.00</Num>) and <Num src={src.rtdp.run4Decoys}>3 of 3</Num> trap requests passed. That meets the{' '}
              <Num src={src.rtdp.run4Bars}>0.75</Num> bar under addendum A3, written and pushed before the run, which counts the
              summarize_flights tool as GET /flights; under the scorer as first frozen it is{' '}
              <Num miss src={src.rtdp.run4Frozen}>5 of 9</Num>, below the bar. The model, temperature, tools and scorer all
              changed since run 3, so the
              two runs don&apos;t compare like for like. Latency per attempt was <Num src={src.rtdp.run4Latency}>2.13 s</Num> at the
              median and <Num src={src.rtdp.run4Latency}>3.82 s</Num> at p95, and the 12 attempts used{' '}
              <Num src={src.rtdp.run4Tokens}>84,423</Num> tokens.
            </li>
            <li>
              Run 3 (gemini-3.5-flash-lite, one attempt per case): <Num miss src={src.rtdp.run3}>6 of 9</Num> tasks (95% CI{' '}
              <Num src={src.rtdp.run3}>0.35–0.88</Num>), short of the <Num src={src.rtdp.bar}>0.75</Num> bar. All 3 trap requests passed: a write request, a
              prompt injection and an off-topic question. Runs 1 and 2 didn&apos;t measure the agent; run 3 measured the
              fix for run 1&apos;s endpoint errors.
            </li>
            <li>
              Docs retrieval (one recorded run, scored before its index was promoted): recall@1{' '}
              <Num src={src.rtdp.retRerank}>0.92</Num> for hybrid search with rerank, against{' '}
              <Num src={src.rtdp.retBm25}>0.76</Num> for BM25 alone and <Num src={src.rtdp.retFts5}>0.77</Num> for keyword
              search; recall@5 <Num src={src.rtdp.retRerank}>0.98</Num> against <Num src={src.rtdp.retBm25}>0.95</Num>.
              Pinecone&apos;s approximate search returned <Num src={src.rtdp.retBench}>0.99</Num> of the exact top 10 over{' '}
              <Num src={src.rtdp.retBench}>17,603</Num> vectors (median <Num src={src.rtdp.retBench}>72 ms</Num>, against{' '}
              <Num src={src.rtdp.retBench}>2.5 ms</Num> exact). The agent eval doesn&apos;t cover docs search, and this
              scores retrieval, not answers.
            </li>
            <li>
              The data-quality gate: a batch with injected failures exits with code 1 and writes 0 rows.
            </li>
          </ul>
          <details>
            <summary>Runs 1 and 2, and the three failures (one fix not yet measured)</summary>
            <ul>
              <li>
                In run 1, <Num src={src.rtdp.run1}>10 of 12</Num> attempts ended in endpoint errors, because replayed tool calls
                lacked a field the model requires. Run 2 aborted after <Num src={src.rtdp.run2}>3 of 3</Num> attempts hit a 404,
                because the model was no longer offered. All five runs are published.
              </li>
              <li>
                The three run-3 failures were one wrong endpoint, one model miss, and one integration bug: a 19-digit
                snapshot id was rounded as a float. The executor now rejects such ids, but no run has measured that yet.
              </li>
            </ul>
          </details>
        </Sec>

        <Sec title="What it doesn't do.">
          <p>
            Ingestion is micro-batch, with no Kafka or Flink. The agent can suggest a fix but has no way to apply one,
            and there is no fine-tuning. Everything in CI runs on synthetic data. The API has no auth or rate
            limiting. Runs 1–4 used one attempt per case and run 5 three, on 12 cases, so the intervals are wide. No
            recorded eval run used gpt-6-luna, the model the live demo runs, and none covers the agent code changed after run 5.
          </p>
        </Sec>

        <Sec title="See it run.">
          <p>
            The live demo maps live OpenSky data over the Dallas–Austin–Houston area, polled once a minute into a
            temporary warehouse, and puts the read API and the agent behind a web workspace. The backend can export OpenTelemetry traces
            to Datadog, off by default, with a custom span for each ingest batch (<code className="num">rtdp.ingest.batch</code>) and each
            agent tool call (<code className="num">rtdp.agent.tool_call</code>). <code className="num">make reproduce</code>{' '}
            runs the tests, the ingest, the data-quality demo and a real API probe in a fresh clone, and re-scores the
            recorded eval runs from their saved files.
          </p>
          <CaseLinks
            items={[
              ['Live demo', l.demo],
              ['Quick start', l.quickStart],
              ['Reproduce the results', l.reproduce],
              ['Limitations', l.limitations],
              ['Commit history', l.commits],
            ]}
          />
        </Sec>

        <p className="next">
          <a href="/proptalk/">Next: PropTalk</a>
        </p>
      </main>
      <Footer />
    </div>
  );
}
