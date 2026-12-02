import type { Metadata } from 'next';
import { Footer, Top } from '@/components/Chrome';
import { Num } from '@/components/Num';
import { CaseLinks, Sec } from '@/components/Sec';
import { CaseSheet } from '@/components/Sheet';
import { links, src } from '@/lib/links';

// No route-level opengraph-image. Setting openGraph here overwrites the root's, image included
// (nextjs.org/docs/app/api-reference/functions/generate-metadata, "Overwriting fields"), so the root image is named.
const TITLE = 'Hybrid product search · Jairaj Saraf';
const DESCRIPTION =
  'Grocery product search that blends BM25 keyword scores with sentence-embedding similarity, scored once against BM25 on 58 locked queries.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1600,
        height: 840,
        alt: "Results sheet from Jairaj Saraf's portfolio, plotting each eval result against the bar set before the run.",
      },
    ],
  },
};

export default function Heb() {
  const l = links.heb;
  return (
    <div className="wrap">
      <Top home />
      <main className="case">
        <h1>Hybrid product search</h1>
        <p className="problem">
          <b>The problem.</b> I wanted to know whether blending sentence-embedding similarity into BM25 keyword search
          ranks grocery products better than BM25 alone, on queries the tuning never saw.
        </p>

        <CaseSheet rows={['heb']} />

        <div className="panel">
          <h2>What I built.</h2>
          <ol className="stages r4">
            <li>
              <h3>BM25</h3>
              <p>
                BM25 scores each product&apos;s title, brand, category levels, description and ingredients, counting the
                title three times and the brand and categories twice.
              </p>
            </li>
            <li>
              <h3>embeddings</h3>
              <p>
                all-MiniLM-L6-v2 embeds all <Num src={src.heb.products}>3,287</Num> products once, when the container
                image is built, and each query at search time.
              </p>
            </li>
            <li>
              <h3>blend</h3>
              <p>
                BM25 is divided by its maximum and cosine similarity is mapped to 0–1, then the two are summed with
                weights 0.10 and 0.90. Tuning on all 230 dev queries picked 0.10, as did 3 of the 5 cross-validation folds.
              </p>
            </li>
            <li>
              <h3>serve</h3>
              <p>
                A FastAPI search route returns the top 30 with both component scores. A React page shows the keyword-only
                and blended rankings side by side, from the same container on Cloud Run.
              </p>
            </li>
          </ol>
        </div>

        <Sec title="How I measured it.">
          <p>
            I locked <Num src={src.heb.locked}>58</Num> of the 288 graded queries away and tuned on the other 230, by
            5-fold cross-validation. Before scoring the locked set, I committed a preregistration that pinned the config
            the API serves, and the scoring script refuses to run if a result file already exists. The score is the
            datathon&apos;s official composite of nDCG@10, AP@20, R@30 and P@10, which counts an ungraded product as
            irrelevant. The gain over BM25 comes from a paired bootstrap over the 58 queries, with 10,000 resamples.
          </p>
        </Sec>

        <Sec title="Results.">
          <p className="intro-line">
            Model: all-MiniLM-L6-v2, BM25 weight <Num src={src.heb.weight}>0.10</Num>.
          </p>
          <ul>
            <li>
              Locked set, scored once: composite <Num src={src.heb.hybrid}>0.6998</Num> for the hybrid against{' '}
              <Num src={src.heb.bm25}>0.6273</Num> for BM25 alone, a gain of <Num src={src.heb.gain}>0.0725</Num> (95% CI{' '}
              <Num src={src.heb.gain}>0.0404–0.1068</Num>).
            </li>
            <li>
              RRF fusion and cross-encoder reranking, tested on the dev queries, both failed the keep rule, so neither
              ships.
            </li>
          </ul>
        </Sec>

        <Sec title="What it doesn't do.">
          <p>
            The queries and grades are synthetic, not shopper logs, and it isn&apos;t H-E-B&apos;s production search.
            Nothing was trained. On graded products alone, the gain is <Num src={src.heb.judged}>0.0063</Num> (95% CI{' '}
            <Num src={src.heb.judged}>−0.0143 to 0.0271</Num>), which can&apos;t be told apart from zero. BM25&apos;s top
            10 is <Num src={src.heb.unjudged}>0.24</Num> ungraded on average and the hybrid&apos;s{' '}
            <Num src={src.heb.unjudged}>0.07</Num>, and the official composite scores each ungraded product as
            irrelevant. BM25&apos;s locked score could be worked out from earlier committed numbers before the run; the
            hybrid&apos;s could not.
          </p>
        </Sec>

        <Sec title="See it run.">
          <p>
            The live demo shows the served ranking next to BM25 alone. The locked queries&apos; grades never reach the
            page.
          </p>
          <p>
            It&apos;s a project for the TAMU-25 H-E-B Datathon.
          </p>
          <CaseLinks
            items={[
              ['Live demo', l.demo],
              ['Setup', l.setup],
              ['Results', l.results],
              ['Limitations', l.limitations],
              ['Commit history', l.commits],
            ]}
          />
        </Sec>

        <p className="next">
          <a href="/rtdp/">Next: Real-time agentic data platform</a>
        </p>
      </main>
      <Footer />
    </div>
  );
}
