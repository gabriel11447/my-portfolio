import type { CSSProperties } from "react";
import type { Strike } from "@/data/strikes";
import styles from "./scene.module.scss";

function Glove() {
  return (
    <>
      <path d="M-46 40H46L52 128H-52Z" className={styles.cuff} />
      <path d="M12 40H46L52 128H16Z" className={styles.cuffShade} />
      <path d="M-49 76H49" className={styles.cuffBand} />
      <path
        d="M-66 6C-74 -66 -42 -104 4 -104C56 -104 78 -64 72 -8C70 26 54 50 28 52H-30C-52 50 -64 34 -66 6Z"
        className={styles.glove}
      />
      <path
        d="M4 -104C56 -104 78 -64 72 -8C70 26 54 50 28 52H4C34 30 48 -40 4 -104Z"
        className={styles.gloveShade}
      />
      <path d="M-34 -72C-22 -86 -6 -90 10 -86" className={styles.gloveShine} />
      <path
        d="M-60 -14C-86 -26 -98 0 -86 28C-74 54 -46 56 -34 38C-26 22 -36 4 -46 6Z"
        className={styles.gloveThumb}
      />
    </>
  );
}

const Forearm = () => <path d="M-36 110H36L70 620H-40Z" className={styles.flesh} />;

/** Your own arms, waiting at the bottom edge of the picture. */
export function Guard({ busy }: { busy: Strike | null }) {
  return (
    <>
      <g transform="translate(118 604) rotate(16) scale(-1 1)">
        <g className={styles.ready}>
          <Forearm />
          <Glove />
        </g>
      </g>
      <g
        transform="translate(588 604) rotate(-16)"
        className={busy === "mat" || busy === "sok" ? styles.away : undefined}
      >
        <g className={styles.ready}>
          <Forearm />
          <Glove />
        </g>
      </g>
    </>
  );
}

/** Where each limb comes in from, as an offset from where it lands. */
const FROM: Record<Strike, [string, string]> = {
  mat: ["130px", "330px"],
  sok: ["300px", "260px"],
  khao: ["60px", "340px"],
  te: ["420px", "240px"],
  teep: ["30px", "360px"],
};

/** The strike itself, drawn where it lands. It swings in and drops away once. */
export function Limb({ strike, at }: { strike: Strike; at: readonly [number, number] }) {
  const [x, y] = FROM[strike];

  return (
    <g transform={`translate(${at[0]} ${at[1]})`}>
      <g className={styles.swing} style={{ "--x": x, "--y": y } as CSSProperties}>
        {strike === "mat" && (
          <g transform="translate(26 62) rotate(-14) scale(0.78)">
            <path d="M-36 110H42L110 620H-10Z" className={styles.flesh} />
            <Glove />
          </g>
        )}
        {strike === "sok" && (
          <>
            <path d="M140 470L18 26L206 92" className={styles.arm} />
            <path d="M54 157L18 26L112 59" className={styles.guard} />
            <path d="M6 172L104 146M96 100L126 15" className={styles.trim} />
            <path d="M-8 34Q-6 2 26 -8" className={styles.shine} />
            <g transform="translate(232 101) rotate(106) scale(0.62)">
              <Glove />
            </g>
          </>
        )}
        {strike === "khao" && (
          <>
            <path d="M20 70L250 470" className={styles.leg} />
            <path d="M-150 150C-96 96 60 92 118 150L150 520H-250Z" className={styles.trunks} />
            <path
              d="M-84 74C-92 14 -52 -24 4 -24S98 14 92 74L84 142C46 170 -40 170 -76 142Z"
              className={styles.gear}
            />
            <path
              d="M4 -24C60 -24 98 14 92 74L84 142C68 154 46 161 24 163C60 110 62 26 4 -24Z"
              className={styles.gearShade}
            />
            <path
              d="M-42 38C-40 10 -20 2 4 2S50 10 50 38L44 82C28 98 -20 98 -36 82Z"
              className={styles.panel}
            />
            <path d="M-80 116Q4 150 88 116" className={styles.trim} />
            <path
              d="M-150 150C-96 96 -90 104 -76 142M84 142C92 112 96 124 118 150"
              className={styles.trunksTrim}
            />
          </>
        )}
        {strike === "te" && (
          <>
            <path d="M40 40L400 300" className={styles.leg} />
            {[
              [-138, -52, 13],
              [-146, -32, 11],
              [-147, -14, 10],
              [-143, 3, 9],
            ].map(([x0, y0, r]) => (
              <circle key={y0} cx={x0} cy={y0} r={r} className={styles.flesh} />
            ))}
            <path
              d="M-136 -62C-104 -74 -72 -62 -46 -48L36 -30L226 104L164 194L4 82L-74 34C-104 34 -134 24 -140 6Z"
              className={styles.gear}
            />
            <path
              d="M-136 6L-74 34L4 82L164 194L190 156L18 42L-60 10Z"
              className={styles.gearShade}
            />
            <path d="M-30 -20L26 -4L158 90L136 122L6 34L-44 8Z" className={styles.panel} />
            <path d="M-56 -52L-86 30M160 58L98 148" className={styles.trim} />
          </>
        )}
        {strike === "teep" && (
          <>
            <path d="M18 120L84 520" className={styles.leg} />
            {[
              [-34, -62, 19],
              [-6, -74, 14],
              [16, -72, 13],
              [35, -64, 12],
              [51, -52, 11],
            ].map(([x0, y0, r]) => (
              <circle key={x0} cx={x0} cy={y0} r={r} className={styles.flesh} />
            ))}
            <path d="M-54 -54C-30 -66 40 -66 62 -46L52 40H-38Z" className={styles.flesh} />
            <path
              d="M-46 -8C-20 -24 34 -24 58 -4L54 60L98 330L-14 348L-46 70Z"
              className={styles.gear}
            />
            <path
              d="M22 -20C36 -18 48 -12 58 -4L54 60L98 330L56 337L22 70Z"
              className={styles.gearShade}
            />
            <path d="M-22 60L30 56L62 250L8 260Z" className={styles.panel} />
            <path d="M-44 38L56 30" className={styles.trim} />
          </>
        )}
      </g>
    </g>
  );
}
