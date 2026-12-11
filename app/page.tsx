import { Footer, Top } from '@/components/Chrome';
import { Sheet } from '@/components/Sheet';
import { links } from '@/lib/links';

export default function Home() {
  return (
    <div className="wrap">
      <Top />

      <main>
      <header className="intro">
        <h1>Jairaj Saraf</h1>
        <p className="lede">
          AI engineer. I build LLM features that work on top of data, and I publish the evaluations, including the
          runs that missed the bar.
        </p>
      </header>

      <Sheet />

      <section className="projects" aria-label="Projects">
        <article className="tile">
          <h2>
            <a href="/rtdp/">Real-time agentic data platform</a>
          </h2>
          <p className="src">Synthetic flight data in every committed result, and public docs for the retrieval eval. The one recorded real-flight run, an OpenSky ingest, is kept as counts only.</p>
          <p className="what">
            Flight data lands in an Apache Iceberg table behind a data-quality gate, a read-only FastAPI and DuckDB API
            serves it, and an LLM agent answers questions by calling that API. The agent has no tool that can write.
          </p>
          <p className="lim">Micro-batch ingestion, no Kafka or Flink.</p>
          <div className="links">
            <a className="primary" href="/rtdp/">
              Case study
            </a>
            <a href={links.rtdp.code}>Code</a>
            <a href={links.rtdp.demo} target="_blank" rel="noopener noreferrer">Live demo<span className="sr-only"> (opens in a new tab)</span></a>
          </div>
        </article>

        <article className="tile">
          <h2>
            <a href="/proptalk/">PropTalk</a>
          </h2>
          <p className="src">Synthetic data, two generated tables.</p>
          <p className="what">
            Ask a question about property data in plain English. An LLM writes SQL or pandas code, PropTalk checks it,
            runs it on a locked-down engine, and shows a chart and a table.
          </p>
          <p className="lim">The pandas path is not a sandbox.</p>
          <div className="links">
            <a className="primary" href="/proptalk/">
              Case study
            </a>
            <a href={links.proptalk.code}>Code</a>
            <a href={links.proptalk.demo} target="_blank" rel="noopener noreferrer">Live demo<span className="sr-only"> (opens in a new tab)</span></a>
          </div>
        </article>

        <article className="tile">
          <h2>
            <a href="/rentals/">Rentals data pipeline</a>
          </h2>
          <p className="src">Real public data (Zillow ZORI). The CSV isn&apos;t in the repo.</p>
          <p className="what">
            I wanted the same PySpark transforms to give identical results locally and on Databricks. This ETL runs
            Zillow&apos;s ZIP-level rent index through config-driven data-quality checks on both.
          </p>
          <p className="lim">
            The Databricks side is one manual run saved in the repo, and re-running it needs a Databricks login. The
            download step is a stub.
          </p>
          <div className="links">
            <a className="primary" href="/rentals/">
              Case study
            </a>
            <a href={links.rentals.code}>Code</a>
          </div>
        </article>

        <article className="tile">
          <h2>
            <a href="/heb/">Hybrid product search</a>
          </h2>
          <p className="src">Synthetic queries and grades from the TAMU-25 H-E-B Datathon.</p>
          <p className="what">
            Grocery product search that blends BM25 keyword scores with all-MiniLM-L6-v2 embedding similarity. A
            FastAPI service and a React page run in one container on Cloud Run.
          </p>
          <p className="lim">On graded products alone, the gain over BM25 can&apos;t be told apart from zero.</p>
          <div className="links">
            <a className="primary" href="/heb/">
              Case study
            </a>
            <a href={links.heb.code}>Code</a>
            <a href={links.heb.demo} target="_blank" rel="noopener noreferrer">Live demo<span className="sr-only"> (opens in a new tab)</span></a>
          </div>
        </article>
      </section>
      </main>

      <Footer />
    </div>
  );
}
