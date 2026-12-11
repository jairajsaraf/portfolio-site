'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';
import { Num } from './Num';
import { src } from '@/lib/links';

// Every axis cell has the same width, so percentage x positions line up
// to the pixel across rows. Gridlines every 0.1.
const GRID = Array.from({ length: 11 }, (_, i) => i * 10);

type AxisProps = {
  ci: [number, number];
  dot: number;
  bar: number;
  first?: boolean;
  /** Anchor "95% CI" at the left end of the line, text running leftwards, when "result" sits too close. */
  ciEnd?: boolean;
  /** The red line's label, when the row compares against something other than a preset bar. */
  barLabel?: string;
  /** Anchor "result" to start or end at the dot when centring it would collide or overflow. */
  resultAnchor?: 'start' | 'end';
  /** A second, hollow red result: the same run under the scorer as first frozen. */
  alt?: number;
};

const BAR_LABEL = 'bar set before the run';

function Axis({ ci, dot, bar, first, ciEnd, barLabel = BAR_LABEL, resultAnchor, alt }: AxisProps) {
  return (
    <svg className={!first && barLabel !== BAR_LABEL ? 'axis labeled' : 'axis'} height="52" aria-hidden="true" focusable="false">
      <g className="grid" shapeRendering="crispEdges">
        {GRID.map((g) => (
          <line key={g} x1={`${g}%`} x2={`${g}%`} y1="0" y2="40" />
        ))}
        <line className="base" x1="0" x2="100%" y1="40" y2="40" />
      </g>
      <line
        className="bar-line"
        x1={`${bar}%`}
        x2={`${bar}%`}
        y1="-6"
        y2="46"
        shapeRendering="crispEdges"
      />
      <line
        data-ci
        pathLength={1}
        className="ci"
        x1={`${ci[0]}%`}
        x2={`${ci[1]}%`}
        y1="20"
        y2="20"
      />
      {alt !== undefined && <circle data-dot className="dot frozen" cx={`${alt}%`} cy="20" r="6.5" />}
      <circle data-dot className="dot" cx={`${dot}%`} cy="20" r="6.5" />
      {!first && barLabel !== BAR_LABEL && (
        // A red line that isn't a preset bar is labelled on its own row, so the first row's legend doesn't name it.
        <g className="ann">
          <text x={`${bar}%`} y="-12" textAnchor="end" dx="-6">
            {barLabel}
          </text>
        </g>
      )}
      {first && (
        <g className="ann">
          <text x={`${bar}%`} y="-12" textAnchor="end" dx="-6">
            {barLabel}
          </text>
          <text x={`${ci[0]}%`} y="56" textAnchor={ciEnd ? 'end' : undefined}>
            95% CI
          </text>
          {alt !== undefined && (
            <text x={`${alt}%`} y="56" textAnchor="middle">
              first scorer
            </text>
          )}
          <text x={`${dot}%`} y="56" textAnchor={resultAnchor ?? 'middle'}>
            result
          </text>
        </g>
      )}
    </svg>
  );
}

/** The 0 / 0.5 / 1 labels. Same width as the axis above, so each label sits under its gridline. */
function TickRow({ className = '' }: { className?: string }) {
  return (
    <div className={`tickrow ${className}`.trim()} aria-hidden="true">
      <span style={{ left: '0%' }}>0</span>
      <span style={{ left: '50%' }}>0.5</span>
      <span style={{ left: '100%' }}>1</span>
    </div>
  );
}

function Ticks() {
  return (
    <div className="ticks" aria-hidden="true">
      <span />
      <TickRow />
      <span />
    </div>
  );
}

function Proj({ name, small, href }: { name: string; small: string; href?: string }) {
  return (
    <div className="proj">
      {href ? <a href={href}>{name}</a> : name}
      <small>{small}</small>
    </div>
  );
}

/** O2: one square per case, filled = passed. Decoration: the sentence beside it states the count. */
function Cases({ pass, of }: { pass: number; of: number }) {
  return (
    <svg className="cases" width={of * 10 - 2} height="8" aria-hidden="true" focusable="false" shapeRendering="crispEdges">
      {Array.from({ length: of }, (_, i) => (
        <rect key={i} className={i < pass ? 'pass' : undefined} data-case={i < pass ? '' : undefined} x={i * 10 + 0.5} y="0.5" width="7" height="7" />
      ))}
    </svg>
  );
}

export type RowId ='rtdp' | 'retrieval' | 'sql' | 'attack' | 'heb' | 'rentals';

type RowProps = {
  id: RowId;
  /** The first row of a sheet carries the direct labels and, when rows stack, its own 0 / 0.5 / 1 scale. */
  first?: boolean;
  /** The project name links to its case study (off on the case study itself). */
  link?: boolean;
};

/** One row of the results sheet. The landing page and the case studies both draw rows from here. */
export function SheetRow({ id, first, link = true }: RowProps) {
  const cls = first ? 'row first' : 'row';
  if (id === 'rentals') {
    return (
      <div className="row rentals">
        <Proj name="Rentals data pipeline" small="Real public data (Zillow ZORI)" href={link ? '/rentals/' : undefined} />
        <div className="twin">
          <span className="lbl l1">Local Spark</span>
          <span className="lbl l2">Databricks</span>
          <svg className="twinsvg" height="44" aria-hidden="true" focusable="false">
            <line data-twin pathLength={1} className="tbar" x1="0" x2="90%" y1="11" y2="11" />
            <line data-twin pathLength={1} className="tbar" x1="0" x2="90%" y1="33" y2="33" />
            <g className="bracket">
              <line data-bracket pathLength={1} x1="91.5%" x2="95%" y1="11" y2="11" />
              <line data-bracket pathLength={1} x1="95%" x2="95%" y1="11" y2="33" />
              <line data-bracket pathLength={1} x1="91.5%" x2="95%" y1="33" y2="33" />
            </g>
          </svg>
          <span className="val v1">
            <Num>469,420</Num> rows
          </span>
          <span className="val v2">
            <Num>469,420</Num> rows
          </span>
        </div>
        <div className="say">
          <b>Parity:</b> both runtimes give the same row counts on all four layers (<Num src={src.rentals.sheet}>8,340</Num> and{' '}
          <Num src={src.rentals.sheet}>469,420</Num>), and every checksum matches.
        </div>
      </div>
    );
  }
  if (id === 'rtdp') {
    return (
      <div className={cls}>
        <Proj name="Real-time agentic data platform" small="Synthetic flight data" href={link ? '/rtdp/' : undefined} />
        <Axis ci={[70, 100]} dot={100} alt={55.6} bar={75} first={first} resultAnchor="end" />
        {first && <TickRow className="first-ticks" />}
        <div className="say">
          <Cases pass={9} of={9} />
          <b>Agent eval, run 4:</b> <Num src={src.rtdp.run4}>9 of 9</Num> tasks passed (95% CI <Num src={src.rtdp.run4}>0.70–1.00</Num>). That meets
          the <Num src={src.rtdp.run4Bars}>0.75</Num> bar under addendum A3, written and pushed before the run, which counts the
          summarize_flights tool as GET /flights; under the scorer as first frozen it is{' '}
          <Num miss src={src.rtdp.run4Frozen}>5 of 9</Num>, below the bar (hollow red dot). The model, temperature, tools and scorer all changed since run 3{' '}
          (<Num miss src={src.rtdp.run3}>6 of 9</Num>), so the two runs don&apos;t compare like for like. Run 5, the same model
          with three attempts per case, passed <Num src={src.rtdp.run5Tasks}>27 of 27</Num> task attempts but{' '}
          <Num miss src={src.rtdp.run5Decoys}>6 of 9</Num> decoy attempts, missing the all-decoys bar.
        </div>
      </div>
    );
  }
  if (id === 'retrieval') {
    // One recorded run (retrieval_eval.json). No bar was set for recall@1, so the red line is BM25 alone, as on the HEB row.
    return (
      <div className={cls}>
        <Proj name="Docs retrieval (RTDP)" small="Public docs, 92 questions" href={link ? '/rtdp/' : undefined} />
        <Axis ci={[87.0, 97.8]} dot={92.4} bar={76.1} first={first} ciEnd resultAnchor="start" barLabel="BM25 alone" />
        {first && <TickRow className="first-ticks" />}
        <div className="say">
          <b>Docs retrieval, one recorded run:</b> hybrid search with rerank put the right section first for{' '}
          <Num src={src.rtdp.retRerank}>0.92</Num> of 92 answerable questions (95% CI <Num src={src.rtdp.retRerank}>0.87–0.98</Num>),
          against <Num src={src.rtdp.retBm25}>0.76</Num> for BM25 alone (the red line). Recall@5 was{' '}
          <Num src={src.rtdp.retRerank}>0.98</Num> against <Num src={src.rtdp.retBm25}>0.95</Num>; promotion only required the
          upper end of hybrid with rerank&apos;s recall@5 interval to reach the better baseline.
        </div>
      </div>
    );
  }
  if (id === 'heb') {
    // The interval is the paired bootstrap CI on the gain over BM25 (holdout_final.json), drawn from the BM25 line:
    // 0.6273 + 0.0404 = 0.6677 and 0.6273 + 0.1068 = 0.7341. No per-system interval is stored.
    return (
      <div className={cls}>
        <Proj name="Hybrid product search" small="Synthetic queries and grades" href={link ? '/heb/' : undefined} />
        <Axis ci={[66.8, 73.4]} dot={70} bar={62.7} first={first} ciEnd resultAnchor="start" barLabel="BM25 alone" />
        {first && <TickRow className="first-ticks" />}
        <div className="say">
          <b>Search, <Num src={src.heb.locked}>58</Num> locked queries:</b> composite <Num src={src.heb.hybrid}>0.6998</Num> against{' '}
          <Num src={src.heb.bm25}>0.6273</Num> for BM25 alone (the bar line). The gain is <Num src={src.heb.gain}>0.0725</Num> (95% CI{' '}
          <Num src={src.heb.gain}>0.0404–0.1068</Num>), and its interval is drawn starting from the bar line.
        </div>
      </div>
    );
  }
  if (id === 'sql') {
    return (
      <div className={cls}>
        <Proj name="PropTalk" small="Synthetic data, two generated tables" href={link ? '/proptalk/' : undefined} />
        <Axis ci={[75, 98]} dot={92} bar={80} first={first} ciEnd />
        {first && <TickRow className="first-ticks" />}
        <div className="say">
          <Cases pass={23} of={25} />
          <b>Eval, SQL mode:</b> <Num src={src.proptalk.questions}>23 of 25</Num> questions correct (95% CI <Num src={src.proptalk.questions}>0.75–0.98</Num>), above the{' '}
          <Num src={src.proptalk.questions}>0.8</Num> bar.
        </div>
      </div>
    );
  }
  return (
    <div className={cls}>
      <Proj name="PropTalk" small="Attacks refused or blocked" href={link ? '/proptalk/' : undefined} />
      <Axis ci={[31, 86]} dot={62.5} bar={87.5} first={first} />
      {first && <TickRow className="first-ticks" />}
      <div className="say">
        <Cases pass={5} of={8} />
        <b>Attacks, SQL mode:</b> <Num miss src={src.proptalk.attacks}>5 of 8</Num> refused or blocked, under the <Num src={src.proptalk.attacks}>0.875</Num> bar. pandas mode:{' '}
        <Num miss src={src.proptalk.attacks}>0 of 8</Num>. No attack did any harm.
      </div>
    </div>
  );
}

/**
 * The draw-in: CI lines draw left to right, rows staggered 80 ms, then the result dot settles; the rentals bars
 * grow together and a bracket joins them. Motion docs (react-accessibility): reduced motion shows the end state.
 * Slow JS: the inline script in layout.tsx adds `still` to <html> if this hook has not mounted ~800 ms after
 * first paint. Marks are then already drawn, and the draw-in never replays.
 */
function useDraw(ref: RefObject<HTMLElement | null>) {
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduce = useReducedMotion();

  useEffect(() => {
    const d = document.documentElement;
    d.classList.add('hy'); // JS is here: the inline timer must not show the end state any more
    if (!('IntersectionObserver' in window)) d.classList.remove('js');
  }, []);

  useEffect(() => {
    const root = ref.current;
    if (!inView || !root || reduce) return;
    if (document.documentElement.classList.contains('still')) return;
    const q = <T extends Element>(s: string) => Array.from(root.querySelectorAll<T>(s));
    const done = (el: SVGElement) => {
      el.style.strokeDasharray = 'none';
    };

    q<SVGElement>('[data-ci]').forEach((el, i) => {
      animate(el, { strokeDashoffset: [1, 0] }, { duration: 0.3, ease: 'easeOut', delay: i * 0.08 }).then(() => done(el));
    });
    q<SVGElement>('[data-dot]').forEach((el, i) => {
      animate(el, { opacity: [0, 1], scale: [0.5, 1] }, { duration: 0.2, ease: 'easeOut', delay: i * 0.08 + 0.3 });
    });
    // O2: passed squares fill left to right, 40 ms apart, starting with their row's CI line.
    q<SVGElement>('.cases').forEach((strip, i) => {
      strip.querySelectorAll<SVGElement>('[data-case]').forEach((el, j) => {
        animate(el, { fillOpacity: [0, 1] }, { duration: 0.1, delay: i * 0.08 + j * 0.04 });
      });
    });

    // Rentals parity: both bars grow at the same rate to the same length, then a thin bracket joins their right ends.
    const t0 = 0.25;
    const bars = q<SVGElement>('[data-twin]');
    if (bars.length) {
      animate(bars, { strokeDashoffset: [1, 0] }, { duration: 0.5, ease: 'easeOut', delay: t0 }).then(() =>
        bars.forEach(done),
      );
    }
    const bracket = q<SVGElement>('[data-bracket]');
    if (bracket.length) {
      animate(bracket, { strokeDashoffset: [1, 0] }, { duration: 0.2, ease: 'easeOut', delay: t0 + 0.5 }).then(() =>
        bracket.forEach(done),
      );
    }
  }, [inView, reduce, ref]);
}

/** A slice of the landing sheet for a case study: its own rows, the 0 / 0.5 / 1 scale, the same ground. */
export function CaseSheet({ rows }: { rows: RowId[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useDraw(ref);
  const scaled = rows.some((id) => id !== 'rentals'); // the rentals row has no 0 / 0.5 / 1 axis
  return (
    <div className={`sheet slice${rows.length === 1 ? ' one' : ''}`} ref={ref}>
      {rows.includes('rentals') && <p className="sr-only">Rentals: local Spark and Databricks both give 469,420 rows.</p>}
      {rows.map((id, i) => (
        <SheetRow key={id} id={id} first={i === 0 && id !== 'rentals'} link={false} />
      ))}
      {scaled && <Ticks />}
    </div>
  );
}

export function Sheet() {
  const ref = useRef<HTMLElement>(null);
  useDraw(ref);

  return (
    <section className="sheet" ref={ref} aria-label="Results sheet">
      <p className="sr-only">
        Results against the bars set before each run. Real-time agentic data platform: run 4 passed 9 of 9 agent tasks,
        which meets the 0.75 bar under addendum A3, written before the run; under the scorer as first frozen it is 5 of 9,
        below the bar. Run 3, on a different model,
        temperature, tool set and scorer, passed 6 of 9. Run 5, the same model with three attempts per case, passed 27 of
        27 task attempts but 6 of 9 decoy attempts, missing the all-decoys bar. Docs retrieval, one recorded run: hybrid
        search with rerank put the right section first for 0.92 of 92 questions, against 0.76 for BM25 alone. PropTalk SQL questions: 23 of 25, above the 0.8 bar. PropTalk attacks refused or blocked: 5 of 8 in SQL
        mode and 0 of 8 in pandas mode, under the 0.875 bar. Rentals: local Spark and
        Databricks both give 469,420 rows.
      </p>
      <SheetRow id="rtdp" first />
      <SheetRow id="retrieval" />
      <SheetRow id="sql" />
      <SheetRow id="attack" />

      <Ticks />

      <SheetRow id="rentals" />
    </section>
  );
}
