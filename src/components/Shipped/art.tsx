import type { ComponentType } from "react";
import type { Art } from "@/data/shipped";
import { useCopy } from "@/i18n";
import { roundedPath } from "@/lib/polyline";
import styles from "./art.module.scss";

// Pictures of the three featured features, all 320 by 190. They play as the card
// scrolls up the screen. The phone number is one of those reserved for fiction.

function Person({ x, hair, shirt }: { x: number; hair: string; shirt: string }) {
  return (
    <g transform={`translate(${x} 118)`}>
      <circle r="33" fill="#fff" />
      <path d="M-24 22.500A33 33 0 0 0 24 22.500C20 9 10 6 0 6S-20 9 -24 22.500Z" fill={shirt} />
      <circle cy="-8" r="13" fill="#d58b78" />
      <path d="M-14 -7C-16 -26 16 -26 14 -7C8 -15 -4 -16 -14 -7Z" fill={hair} />
    </g>
  );
}

const CALL = "M74 90C92 58 118 47 160 47S228 58 246 90";

function PrivateNumber() {
  return (
    <>
      <rect width="320" height="190" rx="18" className={styles.panel} />
      <path d={CALL} className={styles.wire} />
      <g className={styles.message} style={{ offsetPath: `path("${CALL}")` }}>
        <path d="M-13 -10H13Q17 -10 17 -6V5Q17 9 13 9H-3L-10 15V9H-13Q-17 9 -17 5V-6Q-17 -10 -13 -10Z" />
      </g>
      <rect x="99" y="26" width="122" height="42" rx="21" fill="#fff" />
      <text x="160" y="54" className={styles.number}>
        555-0142
      </text>
      <Person x={56} hair="#74482a" shirt="#2b44d8" />
      <Person x={264} hair="#0e1647" shirt="#32bd50" />
      <text x="56" y="173" className={styles.hidden}>
        •••-••••
      </text>
      <text x="264" y="173" className={styles.hidden}>
        •••-••••
      </text>
    </>
  );
}

const TRIP = roundedPath(
  [
    [34, 156],
    [34, 104],
    [138, 104],
    [138, 140],
    [226, 140],
    [226, 70],
    [286, 70],
  ],
  14,
);

function SharedTrip() {
  const { art } = useCopy().shipped;
  return (
    <>
      <clipPath id="trip-map">
        <rect width="320" height="190" rx="18" />
      </clipPath>
      <g clipPath="url(#trip-map)">
        <rect width="320" height="190" fill="#dfe6f6" />
        <path d="M250 190V152Q290 130 320 140V190Z" fill="#8fd4ec" />
        <rect x="48" y="118" width="76" height="60" rx="8" fill="#a6dd9d" />
        <path
          d="M34 0V190M138 0V190M226 0V190M0 104H320M0 140H320M0 70H320M82 0V104M286 0V140"
          stroke="#fff"
          strokeWidth="11"
        />
        <path d={TRIP} className={styles.ahead} />
        <path d={TRIP} pathLength="1" className={styles.behind} />
        <Stop x={138} y={104} time="2:14" />
        <Stop x={286} y={70} time="2:31" />
        <g className={styles.car} style={{ offsetPath: `path("${TRIP}")` }}>
          <circle r="14" fill="#fff" />
          <circle r="11" fill="#e51c44" />
          <path d="M7 0L-5 -5.500L-2 0L-5 5.500Z" fill="#fff" />
        </g>
        <rect x="14" y="14" width="124" height="32" rx="16" fill="#0e1647" />
        <circle cx="31" cy="30" r="4.500" fill="#32bd50" />
        <text x="43" y="35.500" className={styles.live}>
          {art.trip}
        </text>
      </g>
    </>
  );
}

function Stop({ x, y, time }: { x: number; y: number; time: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="8" fill="#fff" stroke="#0e1647" strokeWidth="4" />
      <rect x="-25" y="-42" width="50" height="27" rx="9" fill="#0e1647" />
      <text y="-23" className={styles.eta}>
        {time}
      </text>
    </g>
  );
}

function LockScreen() {
  const { art } = useCopy().shipped;
  return (
    <>
      <rect width="320" height="190" rx="18" fill="#1d2766" />
      <path
        d="M0 122Q90 70 190 104T320 78V172A18 18 0 0 1 302 190H18A18 18 0 0 1 0 172Z"
        fill="#2b44d8"
      />
      <rect x="98" y="10" width="124" height="28" rx="14" fill="#000" />
      <circle cx="113" cy="24" r="5" fill="#e51c44" />
      <text x="208" y="29.500" className={styles.island}>
        4 min
      </text>
      <text x="160" y="88" className={styles.clock}>
        2:06
      </text>
      <rect x="12" y="102" width="296" height="76" rx="18" fill="#fff" />
      <text x="28" y="127" className={styles.who}>
        {art.onTheWay}
      </text>
      <text x="292" y="127" className={styles.plate}>
        {art.car}
      </text>
      <path d="M32 154H288" className={styles.track} />
      <path d="M32 154H288" pathLength="1" className={styles.done} />
      <circle cx="288" cy="154" r="7" fill="#fff" stroke="#0e1647" strokeWidth="4" />
      <g className={styles.car} style={{ offsetPath: 'path("M32 154H288")' }}>
        <circle r="14" fill="#fff" />
        <circle r="11" fill="#e51c44" />
        <path d="M7 0L-5 -5.500L-2 0L-5 5.500Z" fill="#fff" />
      </g>
    </>
  );
}

const pictures: Record<Art, ComponentType> = {
  "private-number": PrivateNumber,
  "shared-trip": SharedTrip,
  "lock-screen": LockScreen,
};

export default function Picture({ of }: { of: Art }) {
  const Drawing = pictures[of];
  return (
    <svg className={styles.art} viewBox="0 0 320 190" aria-hidden="true">
      <Drawing />
    </svg>
  );
}
