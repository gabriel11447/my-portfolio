import styles from "./scene.module.scss";

// Heads in the dark, as [x, y, radius]. Spread by a fixed rule, so the server
// and the browser draw the same crowd.
const CROWD = Array.from({ length: 46 }, (_, i) => {
  const row = i % 2;
  return [-190 + i * 40 + row * 9, 262 + row * 34 + ((i * 37) % 17), 17 + ((i * 13) % 6)] as const;
});

const ROPES = [
  { y: 300, tone: "red" },
  { y: 362, tone: "white" },
  { y: 424, tone: "blue" },
] as const;

/** The ring behind the trainer. It runs off both sides of the picture on purpose. */
export default function Arena() {
  return (
    <>
      <defs>
        <linearGradient id="pad-beam" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#a9bbff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#a9bbff" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id="pad-side"
          x1="-60"
          x2="260"
          y1="0"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#000" />
          <stop offset="1" stopColor="#fff" />
        </linearGradient>
        <mask id="pad-fade" maskUnits="userSpaceOnUse" x="-260" y="-200" width="2000" height="1400">
          <rect x="-260" y="-200" width="2000" height="1400" fill="url(#pad-side)" />
        </mask>
      </defs>

      <g mask="url(#pad-fade)">
        <g className={styles.crowd}>
          {CROWD.map(([x, y, r]) => (
            <path
              key={x}
              d={`M${x - r * 1.9} ${y + 90}C${x - r * 1.9} ${y + 20} ${x - r} ${y + r} ${x} ${y + r}S${x + r * 1.9} ${y + 20} ${x + r * 1.9} ${y + 90}ZM${x - r} ${y}a${r} ${r} 0 1 1 ${r * 2} 0a${r} ${r} 0 1 1 ${-r * 2} 0Z`}
            />
          ))}
        </g>
        <path d="M-260 520L600 470L1740 540V1100H-260Z" className={styles.canvas} />
        <path d="M-260 520L600 470L1740 540" className={styles.apron} />
        {ROPES.map(({ y, tone }) => (
          <path key={y} d={`M-260 ${y + 34}L600 ${y}L1740 ${y + 46}`} className={styles[tone]} />
        ))}
        <path d="M584 236H616V500H584Z" className={styles.post} />
        <path
          d="M574 262Q574 250 586 250H614Q626 250 626 262V456Q626 468 614 468H586Q574 468 574 456Z"
          className={styles.cornerPad}
        />
        <path
          d="M604 250H614Q626 250 626 262V456Q626 468 614 468H604Z"
          className={styles.cornerShade}
        />
      </g>

      <path d="M245 -528L560 660H40Z" fill="url(#pad-beam)" className={styles.beam} />
      <path d="M745 -540L470 660H120Z" fill="url(#pad-beam)" className={styles.beam} />
      <ellipse cx="350" cy="640" rx="330" ry="46" className={styles.pool} />
    </>
  );
}
