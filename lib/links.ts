const RTDP = 'https://github.com/jairajsaraf/realtime-agentic-data-platform';
const PROPTALK = 'https://github.com/jairajsaraf/PropTalk';
const RENTALS = 'https://github.com/jairajsaraf/rentals-data-pipeline';
const HEB = 'https://github.com/jairajsaraf/heb-product-search';

export const links = {
  linkedin: 'https://www.linkedin.com/in/jairajsaraf',
  github: 'https://github.com/jairajsaraf',
  rtdp: {
    code: RTDP,
    demo: 'https://rtdp-aviation.vercel.app',
    quickStart: `${RTDP}#quick-start`,
    reproduce: `${RTDP}#reproducing-the-results`,
    limitations: `${RTDP}#limitations`,
    commits: `${RTDP}/commits/main/`,
  },
  proptalk: {
    code: PROPTALK,
    demo: 'https://proptalk.streamlit.app/',
    quickStart: `${PROPTALK}#quick-start`,
    reproduce: `${PROPTALK}#reproduce`,
    limitations: `${PROPTALK}#limitations`,
    commits: `${PROPTALK}/commits/master/`,
  },
  rentals: {
    code: RENTALS,
    quickStart: `${RENTALS}#quick-start`,
    results: `${RENTALS}#results`,
    limitations: `${RENTALS}#limitations`,
    commits: `${RENTALS}/commits/master/`,
  },
  heb: {
    code: HEB,
    demo: 'https://heb-search-246501698420.us-central1.run.app/',
    setup: `${HEB}#setup`,
    results: `${HEB}#results`,
    limitations: `${HEB}#known-limits`,
    commits: `${HEB}/commits/main/`,
  },
};

/**
 * O1: each printed figure links to the line that states it, at the commit content.md §5 pins.
 * GitHub docs ("Creating a permanent link to a code snippet"): Markdown lines need `?plain=1`, then `#L<n>`.
 */
function at(repo: string, sha: string) {
  return (file: string, from: number, to?: number) => ({
    href: `${repo}/blob/${sha}/${file}${file.endsWith('.md') ? '?plain=1' : ''}#L${from}${to ? `-L${to}` : ''}`,
    path: `${file}:${from}${to ? `–${to}` : ''}`,
  });
}
const rtdp = at(RTDP, '43e1649946e6f3e423b99fba04a495978b89c071');
const pt = at(PROPTALK, '0e0a846984f3a6e83ca7b3078308f56a1c3abdb4');
const rn = at(RENTALS, '0dfa663e545cb598002597db3d95565e8dc45b03');
const heb = at(HEB, '8be5acc263322fad9001fc917707a8a4e2977617');

export type Src = { href: string; path: string };

export const src = {
  rtdp: {
    run1: rtdp('README.md', 43),
    run2: rtdp('README.md', 44),
    run3: rtdp('README.md', 45),
    bar: rtdp('README.md', 374),
    run4: rtdp('results/agent_eval_run4.json', 911, 919),
    run4Frozen: rtdp('README.md', 75),
    run4Decoys: rtdp('results/agent_eval_run4.json', 920, 927),
    run4Bars: rtdp('results/agent_eval_run4.json', 975, 977),
    run4Latency: rtdp('results/agent_eval_run4.json', 956, 959),
    run4Tokens: rtdp('results/agent_eval_run4.json', 961, 965),
    run5Tasks: rtdp('results/agent_eval_run5.json', 2055, 2063),
    run5Decoys: rtdp('results/agent_eval_run5.json', 2064, 2072),
    run5PassK: rtdp('results/agent_eval_run5.json', 2110, 2118),
    retRerank: rtdp('results/retrieval_eval.json', 675, 689),
    retBm25: rtdp('results/retrieval_eval.json', 175, 189),
    retFts5: rtdp('results/retrieval_eval.json', 11, 25),
    retBench: rtdp('results/retrieval_bench.json', 5, 23),
  },
  proptalk: {
    setup: pt('README.md', 61),
    questions: pt('README.md', 68),
    attacks: pt('README.md', 73),
    harm: pt('README.md', 74),
  },
  rentals: {
    sheet: rn('README.md', 99, 104),
    rows: rn('README.md', 97, 104),
    runtimes: rn('README.md', 95),
    dropped: rn('README.md', 105),
    dq: rn('README.md', 106),
    checksumTest: rn('tests/test_parity.py', 22),
  },
  heb: {
    products: heb('frontend/src/evidence.json', 4),
    locked: heb('reports/holdout_prereg.md', 7),
    bm25: heb('reports/holdout_final.json', 85),
    hybrid: heb('reports/holdout_final.json', 95),
    gain: heb('reports/holdout_final.json', 107, 111),
    judged: heb('reports/holdout_final.json', 118, 122),
    unjudged: heb('reports/holdout_final.json', 87, 97),
    weight: heb('tamu25/api/search.py', 14),
  },
};
