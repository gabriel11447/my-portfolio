import type { ReactNode } from "react";
import styles from "./Seam.module.scss";

/**
 * The seams between sections. Each one belongs to the section it opens, takes no
 * room of its own and is drawn over the end of the section before, in step with
 * the scroll. Where the browser can't do that, or less motion was asked for, they
 * hold still as a finished picture.
 */
type Kind =
  | "skyline"
  | "delivery"
  | "globe"
  | "folds"
  | "foldaway"
  | "turnoff"
  | "ropes"
  | "waves"
  | "ferry";

/** Drawings are this wide, with the middle of the page in the middle. */
const WIDTH = 2880;
const MIDDLE = WIDTH / 2;

export default function Seam({ kind }: { kind: Kind }) {
  const Drawing = drawings[kind];
  return (
    <div className={styles.seam} data-kind={kind} aria-hidden="true">
      <div className={styles.window}>
        <Drawing />
      </div>
    </div>
  );
}

function Wide({
  height,
  className,
  children,
}: {
  height: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg
      className={`${styles.wide} ${className ?? ""}`}
      viewBox={`0 0 ${WIDTH} ${height}`}
      style={{ height }}
    >
      {children}
    </svg>
  );
}

// Into the ride: night falls on the city --------------------------------------------

/** The same rooftops on the server and in the browser. */
function rooftops(seed: number, from: number, to: number, low: number, high: number) {
  const roofs: { x: number; width: number; height: number }[] = [];
  let state = seed;
  const next = () => (state = (state * 16807) % 2147483647) / 2147483647;
  for (let x = from; x < to; ) {
    const width = 34 + Math.round(next() * 44);
    roofs.push({ x, width, height: Math.round(low + next() * (high - low)) });
    x += width + (next() < 0.2 ? 10 : 0);
  }
  return roofs;
}

const outline = (roofs: ReturnType<typeof rooftops>, base: number) =>
  roofs
    .map(({ x, width, height }) => `M${x} ${base}V${base - height}H${x + width}V${base}Z`)
    .join("");

const FAR = rooftops(11, 0, WIDTH, 44, 112);
const NEAR = rooftops(29, 0, WIDTH, 22, 74);
const LIT = NEAR.filter(({ height }) => height > 40).flatMap(({ x, width, height }, i) => [
  `M${x + 10} ${126 - height + 12}h7`,
  ...(i % 2 ? [`M${x + width - 17} ${126 - height + 24}h7`] : []),
]);

function Skyline() {
  return (
    <>
      <Wide height={126} className={styles.far}>
        <path d={outline(FAR, 126)} />
      </Wide>
      <Wide height={126} className={styles.near}>
        <path d={outline(NEAR, 126)} />
        <path d={LIT.join("")} className={styles.lit} />
      </Wide>
    </>
  );
}

// Into what shipped: a truck with the goods -------------------------------------------

const HILLS = `M0 78C240 78 420 44 700 44S1140 74 ${MIDDLE} 74S1860 36 2180 36S2640 78 ${WIDTH} 78`;

function Delivery() {
  return (
    <Wide height={110}>
      <path d={`${HILLS}V110H0Z`} className={styles.paper} transform="translate(0 6)" />
      <g className={styles.truck} style={{ offsetPath: `path("${HILLS}")` }}>
        <path d="M-74 -16H50V-8H-74Z" fill="#a9b8da" />
        <path d="M-72 -46H-16V-16H-72Z" fill="#2b44d8" />
        <path d="M-14 -46H20V-16H-14Z" fill="#ffc94d" />
        <path d="M-60 -74H-10V-48H-60Z" fill="#32bd50" />
        <path
          d="M-60 -41V-21M-48 -41V-21M-36 -41V-21M-5 -41V-21M7 -41V-21M-48 -69V-53M-36 -69V-53M-24 -69V-53"
          stroke="#0e1647"
          strokeOpacity="0.25"
          strokeWidth="3"
        />
        <path d="M26 -50H46Q51 -50 53 -45L60 -28Q62 -25 62 -20V-8H26Z" fill="#e51c44" />
        <path d="M36 -44H45Q47 -44 48 -42L52 -31H36Z" fill="#dde3f0" />
        <circle cx="62" cy="-15" r="3" fill="#ffc94d" />
        {[-58, -40, 42].map((x) => (
          <g key={x} transform={`translate(${x} -6)`}>
            <circle r="9" fill="#0e1647" stroke="#a9b8da" strokeWidth="2.500" />
            <path d="M-5 0H5M0 -5V5" className={styles.spokes} />
          </g>
        ))}
      </g>
    </Wide>
  );
}

// Into the languages: around the world --------------------------------------------------

function Globe() {
  return (
    <>
      <div className={styles.globe} />
      <div className={styles.flight}>
        <svg viewBox="-34 -26 68 52" width="68" height="52">
          <path
            d="M-26 3L-32 -14H-25L-17 -3H-3L-13 -23H-5L10 -3H22Q31 -3 32 2Q31 7 22 7H9L-6 24H-13L-4 7H-18Q-24 7 -26 3Z"
            className={styles.plane}
          />
        </svg>
      </div>
    </>
  );
}

// Into the dispatcher: a paper map opens ---------------------------------------------------

function Folds() {
  return (
    <div className={styles.folds}>
      {Array.from({ length: 16 }, (_, i) => (
        <i key={i} />
      ))}
    </div>
  );
}

// Out of it: the map folds up again, and the paper is what's left -------------------------------

function Foldaway() {
  return (
    <div className={styles.foldaway}>
      {Array.from({ length: 16 }, (_, i) => (
        <i key={i} />
      ))}
    </div>
  );
}

// Into the side projects: the road turns off --------------------------------------------------

const TURNOFF = `M-20 20H${MIDDLE - 260}C${MIDDLE - 60} 20 ${MIDDLE + 40} 84 ${MIDDLE + 240} 84H${WIDTH + 20}`;

function Turnoff() {
  return (
    <Wide height={104}>
      <path d={TURNOFF} className={styles.road} />
      <path d={TURNOFF} pathLength={1} className={styles.driven} />
      <g className={styles.car} style={{ offsetPath: `path("${TURNOFF}")` }}>
        <circle r="18" className={styles.paper} />
        <circle r="14" fill="#e51c44" />
        <path d="M8 0L-6 -6.500L-2.500 0L-6 6.500Z" fill="#fff" />
      </g>
    </Wide>
  );
}

// Into the ring: through the ropes ---------------------------------------------------------------

function Ropes() {
  return (
    <>
      {["red", "white", "blue"].map((tone) => (
        <svg
          key={tone}
          className={styles.rope}
          data-tone={tone}
          viewBox="0 0 100 60"
          preserveAspectRatio="none"
        >
          <path d="M-2 0Q50 100 102 0" />
        </svg>
      ))}
    </>
  );
}

// Back to the sea ------------------------------------------------------------------------------------

const wave = (y: number, swing: number, length: number) =>
  `M0 ${y}${Array.from({ length: Math.ceil(WIDTH / length) }, () => `q${length / 4} ${-swing} ${length / 2} 0t${length / 2} 0`).join("")}`;

function Waves() {
  return (
    <>
      <Wide height={80} className={styles.back}>
        <path d={`${wave(26, 26, 320)}V80H0Z`} />
      </Wide>
      <Wide height={80} className={styles.front}>
        <path d={`${wave(50, 22, 240)}V80H0Z`} />
      </Wide>
    </>
  );
}

// To the last stop: a ferry across ---------------------------------------------------------------------

function Ferry() {
  return (
    <Wide height={120}>
      <path d={wave(92, 10, 120)} className={styles.crest} />
      <g className={styles.ferry}>
        <g className={styles.roll}>
          <path d="M0 -22V-74" stroke="#0e1647" strokeWidth="4" className={styles.mast} />
          <path d="M4 -74L34 -62L4 -50Z" fill="#e51c44" />
          <path d="M-46 -24H34V-42H-46Z" fill="#fff" />
          <path d="M-38 -37H-28V-29H-38ZM-20 -37H-10V-29H-20ZM14 -37H24V-29H14Z" fill="#2b44d8" />
          <path d="M-64 -24H70L54 6H-52Z" fill="#e51c44" />
          <path d="M-64 -24H70L66 -16H-60Z" fill="#fff" />
        </g>
      </g>
      <path d={`${wave(100, 10, 120)}V120H0Z`} className={styles.water} />
    </Wide>
  );
}

const drawings: Record<Kind, () => ReactNode> = {
  skyline: Skyline,
  delivery: Delivery,
  globe: Globe,
  folds: Folds,
  foldaway: Foldaway,
  turnoff: Turnoff,
  ropes: Ropes,
  waves: Waves,
  ferry: Ferry,
};
