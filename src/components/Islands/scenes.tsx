import { Box, Flat, iso, Stand, Tree } from "@/components/Iso";
import ink from "@/components/Iso/Iso.module.scss";
import { polygon } from "@/lib/iso";
import styles from "./Islands.module.scss";
import { Island } from "./parts";

/** A sword waiting in its stone, in a forest clearing. */
export function Glade() {
  return (
    <Island ground="grass">
      <linearGradient id="sunbeam" x2="0" y2="1">
        <stop stopColor="#fff" stopOpacity="0" />
        <stop offset="1" stopColor="#fff" stopOpacity="0.32" />
      </linearGradient>
      <Tree at={[0.6, 0.6]} scale={1.15} />
      <Tree at={[1.7, 0.45]} />
      <Tree at={[0.45, 1.7]} />
      <Tree at={[3, 0.5]} scale={1.1} />
      <Tree at={[0.5, 3]} scale={1.1} />
      <path d="M-20 -120H20L74 96H-74Z" fill="url(#sunbeam)" />
      <Box at={[1.35, 1.35]} size={[1.5, 1.5, 0.14]} tone="stone" />
      <Box at={[1.65, 1.65, 0.14]} size={[0.9, 0.9, 0.2]} tone="stone" />
      <Stand at={[2.1, 2.1, 0.34]} scale={0.92}>
        <g className={styles.lift}>
          <path d="M-7 -72H0V2H-7Z" fill="#f4f8ff" />
          <path d="M0 -72H7V2H0Z" fill="#aebde2" />
          <path d="M-30 -82Q0 -68 30 -82L26 -70Q0 -60 -26 -70Z" fill="#3b4fd0" />
          <rect x="-5" y="-110" width="10" height="34" rx="3" fill="#2b3aa6" />
          <circle cy="-113" r="8" fill="#ffc94d" />
        </g>
      </Stand>
      <Box at={[1.95, 2.02, 0.34]} size={[0.4, 0.34, 0.1]} tone="stone" />
      <Tree at={[3.5, 1.5]} scale={0.85} />
      <Tree at={[1.4, 3.6]} scale={0.8} />
    </Island>
  );
}

/** A weight plate standing across the bar, which runs along x. */
function Plate({
  x,
  y,
  z,
  r,
  tone,
}: {
  x: number;
  y: number;
  z: number;
  r: number;
  tone: "red" | "blue";
}) {
  const rim = (at: number) =>
    polygon(
      ...Array.from({ length: 28 }, (_, i) => {
        const angle = (i / 28) * Math.PI * 2;
        return iso(at, y + Math.cos(angle) * r, z + Math.sin(angle) * r);
      }),
    );
  return (
    <g className={ink[tone]}>
      <polygon points={rim(x)} className={ink.dark} />
      <polygon points={rim(x + 0.06)} className={ink.dark} />
      <polygon points={rim(x + 0.12)} className={ink.lit} />
    </g>
  );
}

export function Gym() {
  const [y, z] = [1.9, 1.5];
  const bar = (from: number, to: number) => {
    const [[x0, y0], [x1, y1]] = [iso(from, y, z), iso(to, y, z)];
    return <path d={`M${x0} ${y0}L${x1} ${y1}`} className={styles.bar} />;
  };
  return (
    <Island ground="paved">
      <Flat
        className={styles.mat}
        points={[
          [0.35, 0.7],
          [3.65, 0.7],
          [3.65, 3.3],
          [0.35, 3.3],
        ]}
      />
      <Box at={[1.05, 1.2]} size={[0.16, 0.16, 2.3]} tone="navy" />
      <Box at={[2.75, 1.2]} size={[0.16, 0.16, 2.3]} tone="navy" />
      <Box at={[1.05, 1.2, 2.3]} size={[1.86, 0.16, 0.14]} tone="red" />
      <Box at={[1.05, 1.36]} size={[0.16, 0.9, 0.12]} tone="navy" />
      <Box at={[2.75, 1.36]} size={[0.16, 0.9, 0.12]} tone="navy" />
      <Box at={[1.78, 1.5]} size={[0.44, 1.5, 0.5]} tone="blue" />
      <g className={styles.press}>
        <Plate x={0.5} y={y} z={z} r={0.52} tone="red" />
        <Plate x={0.68} y={y} z={z} r={0.4} tone="blue" />
        {bar(0.3, 3.7)}
        <Plate x={3.1} y={y} z={z} r={0.4} tone="blue" />
        <Plate x={3.28} y={y} z={z} r={0.52} tone="red" />
        {bar(3.4, 3.7)}
      </g>
    </Island>
  );
}

// One frame of a tiny invader, as [column, row] pixels.
const PIXELS = ["0010100", "0111110", "1101011", "1111111", "1010101"].flatMap((row, r) =>
  [...row].flatMap((on, c) => (on === "1" ? [[c, r] as const] : [])),
);

function Cabinet({ x, y, tone }: { x: number; y: number; tone: "red" | "blue" }) {
  const front = y + 0.9;
  /** A rectangle on the front face. */
  const face = (x0: number, x1: number, z0: number, z1: number) =>
    polygon(iso(x0, front, z0), iso(x1, front, z0), iso(x1, front, z1), iso(x0, front, z1));
  const px = 0.085;
  return (
    <g>
      <Box at={[x, y]} size={[1.1, 0.9, 2.3]} tone={tone} />
      <polygon points={face(x + 0.1, x + 1, 1.98, 2.2)} className={styles.marquee} />
      <polygon points={face(x + 0.1, x + 1, 1.08, 1.86)} className={styles.screen} />
      <g className={styles.sprite}>
        {PIXELS.map(([c, r]) => (
          <polygon
            key={`${c}-${r}`}
            points={face(
              x + 0.25 + c * px,
              x + 0.25 + (c + 1) * px,
              1.62 - (r + 1) * px,
              1.62 - r * px,
            )}
          />
        ))}
      </g>
      <Box at={[x, front, 0.78]} size={[1.1, 0.4, 0.14]} tone="navy" />
      <Stand at={[x + 0.3, front + 0.2, 0.92]}>
        <path d="M0 0V-11" stroke="#dde3f0" strokeWidth="3" />
        <circle cy="-13" r="5" fill="#ffc94d" />
      </Stand>
      <Stand at={[x + 0.72, front + 0.2, 0.92]}>
        <ellipse rx="4.500" ry="2.600" fill="#32bd50" />
        <ellipse cx="10" cy="6" rx="4.500" ry="2.600" fill="#ff5a78" />
      </Stand>
    </g>
  );
}

export function Arcade() {
  return (
    <Island ground="paved">
      {Array.from({ length: 16 }, (_, i) => [i % 4, Math.floor(i / 4)]).map(
        ([x, y]) =>
          (x + y) % 2 === 0 && (
            <Flat
              key={`${x}-${y}`}
              className={styles.check}
              points={[
                [x, y],
                [x + 1, y],
                [x + 1, y + 1],
                [x, y + 1],
              ]}
            />
          ),
      )}
      <Cabinet x={0.6} y={0.7} tone="blue" />
      <Cabinet x={2.15} y={0.7} tone="red" />
      <Box at={[2.45, 2.75]} size={[0.5, 0.5, 0.55]} tone="gold" />
    </Island>
  );
}

export function DogPark() {
  return (
    <Island ground="grass">
      {[0.25, 0.95, 1.65, 2.35, 3.05, 3.65].map((x) => (
        <Box key={x} at={[x, 0.2]} size={[0.12, 0.12, 0.6]} />
      ))}
      <Box at={[0.2, 0.2, 0.32]} size={[3.6, 0.08, 0.12]} />
      <Tree at={[0.6, 2.9]} scale={1.1} />

      {/* The kennel: walls, then a gable roof that runs back along y. */}
      <Box at={[0.8, 0.8]} size={[1.3, 1.3, 0.8]} tone="wood" />
      <polygon
        points={polygon(iso(0.8, 2.1, 0.8), iso(2.1, 2.1, 0.8), iso(1.45, 2.1, 1.45))}
        className={styles.kennel}
      />
      <polygon
        points={polygon(
          iso(1.45, 2.2, 1.52),
          iso(2.25, 2.2, 0.72),
          iso(2.25, 0.7, 0.72),
          iso(1.45, 0.7, 1.52),
        )}
        className={styles.roofDark}
      />
      <polygon
        points={polygon(
          iso(1.45, 2.2, 1.52),
          iso(0.65, 2.2, 0.72),
          iso(0.65, 2.1, 0.72),
          iso(1.45, 2.1, 1.44),
        )}
        className={styles.roofLit}
      />
      <polygon
        points={polygon(
          iso(1.15, 2.1, 0),
          iso(1.75, 2.1, 0),
          iso(1.75, 2.1, 0.55),
          iso(1.45, 2.1, 0.78),
          iso(1.15, 2.1, 0.55),
        )}
        className={styles.hole}
      />

      <Stand at={[2.95, 2.75]} scale={0.62}>
        <ellipse cx="6" cy="0" rx="62" ry="17" className={ink.shade} />
        <path d="M-50 2C-52 -34 -30 -52 0 -52S52 -34 50 2C30 12 -30 12 -50 2Z" fill="#e8a254" />
        <path d="M-20 7C-20 -20 -12 -34 0 -34S20 -20 20 7Z" fill="#fff4e2" />
        <path d="M-28 -52Q0 -36 28 -52L30 -42Q0 -26 -30 -42Z" fill="#e51c44" />
        <circle cy="-31" r="7" fill="#ffc94d" />
        <g className={styles.nod}>
          <path d="M-42 -132C-62 -134 -70 -108 -64 -84C-60 -70 -46 -72 -40 -88Z" fill="#a9652b" />
          <path d="M42 -132C62 -134 70 -108 64 -84C60 -70 46 -72 40 -88Z" fill="#a9652b" />
          <path
            d="M0 -150C32 -150 47 -127 47 -99C47 -68 27 -50 0 -50S-47 -68 -47 -99C-47 -127 -32 -150 0 -150Z"
            fill="#e8a254"
          />
          <path
            d="M0 -150C8 -150 10 -126 12 -110C32 -100 33 -50 0 -50S-32 -100 -12 -110C-10 -126 -8 -150 0 -150Z"
            fill="#fff4e2"
          />
          <circle cx="-23" cy="-104" r="6.500" fill="#0e1647" />
          <circle cx="23" cy="-104" r="6.500" fill="#0e1647" />
          <path d="M-9 -75Q0 -54 9 -75Z" fill="#ff7f98" />
          <path
            d="M-19 -81Q-9 -69 0 -79Q9 -69 19 -81"
            stroke="#0e1647"
            strokeWidth="3.500"
            fill="none"
            strokeLinecap="round"
          />
          <path d="M-11 -93H11Q10 -80 0 -80T-11 -93Z" fill="#0e1647" />
        </g>
      </Stand>
      <Stand at={[1.75, 3.45]}>
        <ellipse cx="2" cy="1" rx="10" ry="4" className={ink.shade} />
        <circle cy="-7" r="8" fill="#e51c44" />
        <path d="M-6 -12Q0 -5 7 -9" stroke="#fff" strokeWidth="2" fill="none" />
      </Stand>
    </Island>
  );
}

function CapybaraHead() {
  return (
    <>
      <path d="M-34 -44C-36 -58 -30 -66 -22 -66C-14 -66 -10 -58 -12 -50Z" fill="#74482a" />
      <path
        d="M-44 6C-50 -36 -26 -60 4 -60C20 -60 30 -56 38 -50C50 -46 55 -36 54 -22C53 -6 44 0 30 0Q0 12 -44 6Z"
        fill="#b98050"
      />
      <path d="M38 -50C50 -46 55 -36 54 -22C53 -6 44 0 30 0C26 -16 28 -38 38 -50Z" fill="#8d5b38" />
      <path
        d="M4 -37Q11 -32 18 -37"
        stroke="#2c1a10"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cx="47" cy="-36" rx="3" ry="4.500" fill="#2c1a10" />
      <path
        d="M32 -14Q40 -9 49 -14"
        stroke="#2c1a10"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
    </>
  );
}

/** Capybaras in a hot spring, one with a yuzu on its head, as they do. */
export function HotSpring() {
  return (
    <Island ground="grass">
      <Tree at={[0.5, 0.5]} />
      <Flat
        className={styles.bank}
        points={[
          [1.2, 0.5],
          [3, 0.5],
          [3.6, 1.2],
          [3.6, 2.9],
          [2.9, 3.6],
          [1.2, 3.6],
          [0.5, 2.9],
          [0.5, 1.2],
        ]}
      />
      <Flat
        className={styles.spring}
        points={[
          [1.35, 0.8],
          [2.85, 0.8],
          [3.3, 1.3],
          [3.3, 2.75],
          [2.75, 3.3],
          [1.35, 3.3],
          [0.8, 2.75],
          [0.8, 1.35],
        ]}
      />
      <Box at={[0.35, 0.95]} size={[0.6, 0.5, 0.34]} tone="stone" />
      <Box at={[1.2, 0.3]} size={[0.7, 0.45, 0.42]} tone="stone" />
      <Box at={[2.7, 0.35]} size={[0.5, 0.55, 0.28]} tone="stone" />

      <Stand at={[1.75, 1.35]} scale={0.72}>
        <CapybaraHead />
        <path d="M-60 6Q0 24 60 2" className={styles.ripple} />
      </Stand>
      <Stand at={[2.15, 2.55]} scale={0.95}>
        <CapybaraHead />
        <g className={styles.bob}>
          <circle cx="2" cy="-71" r="12" fill="#ffb02e" />
          <path
            d="M14 -71A12 12 0 0 1 -6 -62A14 14 0 0 0 10 -79A12 12 0 0 1 14 -71Z"
            fill="#e88f12"
          />
          <path d="M2 -82Q7 -91 16 -88Q12 -80 2 -82Z" fill="#2f9450" />
        </g>
        <path d="M-62 8Q0 28 64 4" className={styles.ripple} />
      </Stand>
      <Stand at={[3, 2.2]}>
        <ellipse cy="3" rx="9" ry="3" className={styles.ripple} />
        <circle cy="-2" r="6" fill="#ffb02e" />
      </Stand>
      <Stand at={[1.1, 2.3]}>
        <path d="M0 -20C-10 -34 10 -44 0 -60S8 -84 0 -98" className={styles.steam} />
      </Stand>
      <Stand at={[2.6, 1.3]}>
        <path d="M0 -20C10 -34 -10 -44 0 -60S-8 -84 0 -98" className={styles.steam} />
      </Stand>
      <Box at={[3.2, 3.1]} size={[0.5, 0.5, 0.3]} tone="stone" />
      <Box at={[0.6, 3.1]} size={[0.6, 0.5, 0.36]} tone="stone" />
    </Island>
  );
}

/** Two pins on their way to a house. */
export function House() {
  const step = (x: number, y: number) => {
    const [cx, cy] = iso(x, y);
    return <ellipse key={`${x}-${y}`} cx={cx} cy={cy} rx="6" ry="3.500" className={styles.step} />;
  };
  return (
    <Island ground="grass">
      <Tree at={[0.4, 0.5]} scale={0.95} />
      <Tree at={[3.5, 0.45]} scale={1.05} />
      <Box at={[1, 0.7]} size={[1.9, 1.5, 1.1]} />
      <polygon
        points={polygon(iso(1, 2.2, 1.1), iso(2.9, 2.2, 1.1), iso(1.95, 2.2, 1.95))}
        className={styles.gable}
      />
      <polygon
        points={polygon(
          iso(1.95, 2.34, 2.04),
          iso(3.08, 2.34, 1),
          iso(3.08, 0.56, 1),
          iso(1.95, 0.56, 2.04),
        )}
        className={styles.roofDark}
      />
      <polygon
        points={polygon(
          iso(1.95, 2.34, 2.04),
          iso(0.82, 2.34, 1),
          iso(0.82, 2.2, 1),
          iso(1.95, 2.2, 1.92),
        )}
        className={styles.roofLit}
      />
      <polygon
        points={polygon(iso(1.7, 2.2), iso(2.2, 2.2), iso(2.2, 2.2, 0.78), iso(1.7, 2.2, 0.78))}
        className={styles.door}
      />
      {[1.2, 2.4].map((x) => (
        <polygon
          key={x}
          points={polygon(
            iso(x, 2.2, 0.38),
            iso(x + 0.32, 2.2, 0.38),
            iso(x + 0.32, 2.2, 0.74),
            iso(x, 2.2, 0.74),
          )}
          className={styles.window}
        />
      ))}
      <polygon
        points={polygon(
          iso(2.9, 1.7, 0.38),
          iso(2.9, 1.25, 0.38),
          iso(2.9, 1.25, 0.74),
          iso(2.9, 1.7, 0.74),
        )}
        className={styles.window}
      />
      {[step(1.95, 2.5), step(1.97, 2.75), step(2.05, 3)]}
      <Tree at={[0.45, 3.1]} scale={0.8} />

      <Stand at={[1.9, 3.5]} scale={0.74}>
        <ellipse rx="14" ry="6" className={ink.shade} />
        <g className={styles.lean}>
          <path
            d="M0 0C-4 -16 -28 -32 -28 -60A28 28 0 1 1 28 -60C28 -32 4 -16 0 0Z"
            fill="#2b44d8"
          />
          <circle cy="-60" r="12" fill="#fff" />
        </g>
      </Stand>
      <Stand at={[2.6, 3.3]} scale={0.7}>
        <ellipse rx="14" ry="6" className={ink.shade} />
        <g className={styles.leanBack}>
          <path
            d="M0 0C-4 -16 -28 -32 -28 -60A28 28 0 1 1 28 -60C28 -32 4 -16 0 0Z"
            fill="#e51c44"
          />
          <circle cy="-60" r="12" fill="#fff" />
        </g>
      </Stand>
      <Stand at={[2.25, 3.4]}>
        <path
          d="M0 -68C-6 -77 -18 -74 -16 -64C-15 -57 -6 -52 0 -47C6 -52 15 -57 16 -64C18 -74 6 -77 0 -68Z"
          className={styles.heart}
        />
      </Stand>
    </Island>
  );
}
