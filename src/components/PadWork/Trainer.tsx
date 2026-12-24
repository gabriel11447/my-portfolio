import type { CSSProperties } from "react";
import type { Strike } from "@/data/strikes";
import styles from "./scene.module.scss";

type Vec = readonly [number, number];

const SHOULDERS: readonly [Vec, Vec] = [
  [268, 268],
  [432, 268],
];

/** Where each elbow goes, and how far the forearm turns from straight up. */
interface Pose {
  left: { elbow: Vec; turn: number };
  right: { elbow: Vec; turn: number };
  lean?: string;
}

const POSES: Record<Strike | "guard", Pose> = {
  guard: { left: { elbow: [216, 398], turn: 12 }, right: { elbow: [484, 398], turn: -12 } },
  mat: { left: { elbow: [226, 342], turn: 3 }, right: { elbow: [474, 342], turn: -3 } },
  sok: { left: { elbow: [252, 268], turn: 80 }, right: { elbow: [446, 330], turn: -82 } },
  khao: { left: { elbow: [252, 432], turn: 82 }, right: { elbow: [448, 392], turn: -84 } },
  te: {
    left: { elbow: [408, 402], turn: 4 },
    right: { elbow: [504, 394], turn: 6 },
    lean: "translate(12px, 0) rotate(2deg)",
  },
  teep: { left: { elbow: [176, 366], turn: -20 }, right: { elbow: [524, 366], turn: 20 } },
};

/** The spot on the pads that each strike should land on. */
export const TARGETS: Record<Strike, Vec> = {
  mat: [465, 254],
  sok: [338, 250],
  khao: [339, 415],
  te: [474, 312],
  teep: [350, 414],
};

const UPPER = 100;

function Arm({ side, pose }: { side: 0 | 1; pose: Pose }) {
  const { elbow, turn } = side === 0 ? pose.left : pose.right;
  const [sx, sy] = SHOULDERS[side];
  const [dx, dy] = [elbow[0] - sx, elbow[1] - sy];
  const angle = (Math.atan2(-dx, dy) * 180) / Math.PI;
  const reach = Math.max(0.2, Math.hypot(dx, dy) / UPPER);

  const upper: CSSProperties = {
    transform: `translate(${sx}px, ${sy}px) rotate(${angle.toFixed(1)}deg) scaleY(${reach.toFixed(2)})`,
  };
  const fore: CSSProperties = {
    transform: `translate(${elbow[0]}px, ${elbow[1]}px) rotate(${turn}deg)`,
  };

  return (
    <>
      <circle cx={sx} cy={sy} r="33" className={styles.skin} />
      <g className={styles.limb} style={upper}>
        <rect x="-27" y="-6" width="54" height={UPPER + 12} rx="20" className={styles.skin} />
        <path
          d={`M8 -6H20Q27 -6 27 6V${UPPER - 6}Q27 ${UPPER + 6} 18 ${UPPER + 6}H8Z`}
          className={styles.skinShade}
        />
      </g>
      <g className={styles.limb} style={fore}>
        <circle r="28" className={styles.skin} />
        <circle cy="-166" r="24" className={styles.skin} />
        <path d="M0 -190A24 24 0 0 1 0 -142Z" className={styles.skinShade} />
        <rect x="-46" y="-162" width="92" height="156" rx="26" className={styles.padSide} />
        <rect x="-46" y="-166" width="84" height="156" rx="24" className={styles.pad} />
        <path d="M-46 -138H38M-46 -38H38" className={styles.padSeam} />
        <circle cx="-4" cy="-88" r="30" className={styles.mark} />
        <circle cx="-4" cy="-88" r="17" className={styles.markCore} />
      </g>
    </>
  );
}

interface TrainerProps {
  /** The strike to hold the pads for. */
  strike: Strike | null;
  /** Changes with every call that is shouted, and is null in between. */
  shout: number | null;
}

/** The pad holder, facing you. Limbs are placed by transforms, so poses blend. */
export default function Trainer({ strike, shout }: TrainerProps) {
  const pose = POSES[strike ?? "guard"];

  return (
    <g className={styles.lean} style={{ transform: pose.lean ?? "none" }}>
      <g className={styles.breathe}>
        {/* Shorts */}
        <path d="M280 470H420L468 660H362L350 596L338 660H232Z" className={styles.shorts} />
        <path d="M396 470H420L468 660H404Z" className={styles.shortsShade} />
        <path d="M280 470L232 660M420 470L468 660" className={styles.shortsTrim} />
        <rect x="276" y="458" width="148" height="34" rx="6" className={styles.waistband} />
        <text x="350" y="556" className={styles.shortsText}>
          มวยไทย
        </text>

        {/* Neck and torso */}
        <path d="M322 190H378V250H322Z" className={styles.skinShade} />
        <path
          d="M320 236C300 246 268 238 250 262C246 320 276 380 278 466H422C424 380 454 320 450 262C432 238 400 246 380 236C368 258 332 258 320 236Z"
          className={styles.vest}
        />
        <path
          d="M380 236C400 246 432 238 450 262C454 320 424 380 422 466H380C392 390 404 300 380 236Z"
          className={styles.vestShade}
        />
        <path d="M320 236C332 262 368 262 380 236" className={styles.vestTrim} />

        {/* Head */}
        <g className={styles.head}>
          <ellipse cx="298" cy="152" rx="10" ry="16" className={styles.skin} />
          <ellipse cx="402" cy="152" rx="10" ry="16" className={styles.skinShade} />
          <path
            d="M302 126C302 84 322 70 350 70S398 84 398 126V158C398 196 372 216 350 216S302 196 302 158Z"
            className={styles.skin}
          />
          <path
            d="M350 70C378 70 398 84 398 126V158C398 196 372 216 350 216C366 196 374 170 372 138C370 110 364 92 350 70Z"
            className={styles.skinShade}
          />
          <path
            d="M298 138C290 80 314 52 352 52C392 52 410 82 402 138C398 122 394 112 386 104C362 108 334 106 316 100C306 110 302 122 298 138Z"
            className={styles.hair}
          />
          <path d="M318 136L340 140M360 140L382 136" className={styles.brow} />
          <path
            d="M320 152Q330 143 341 153Q330 159 320 152ZM359 153Q370 143 380 152Q370 159 359 153Z"
            className={styles.eyeWhite}
          />
          <path
            d="M331 146.500a5 5 0 1 0 .1 0ZM369 146.500a5 5 0 1 0 .1 0Z"
            className={styles.eye}
          />
          <path d="M350 146L344 172H354" className={styles.nose} />
          <path d="M334 190Q350 197 367 189" className={styles.mouth} />
          {shout !== null && (
            <g key={shout} className={styles.shout}>
              <ellipse cx="350" cy="190" rx="16" ry="14" className={styles.shoutInside} />
              <path d="M338 182Q350 176 362 182L360 186H340Z" fill="#fff" />
            </g>
          )}
        </g>

        {/* Belly pad */}
        <rect x="262" y="350" width="184" height="138" rx="34" className={styles.bellySide} />
        <rect x="258" y="344" width="184" height="138" rx="34" className={styles.belly} />
        <circle cx="350" cy="414" r="42" className={styles.mark} />
        <circle cx="350" cy="414" r="24" className={styles.markCore} />

        <Arm side={1} pose={pose} />
        <Arm side={0} pose={pose} />
      </g>
    </g>
  );
}
