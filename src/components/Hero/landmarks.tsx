import type { ReactNode } from "react";
import { Box, Flat, iso, Stand } from "@/components/Iso";
import type { Destination } from "@/data/destinations";
import { polygon } from "@/lib/iso";
import styles from "./City.module.scss";

// One landmark per section, each standing on a block that runs from 0 to 1 both ways.

/** A rectangle on a wall that faces the water, `y` blocks back. */
const wall = (y: number, x0: number, x1: number, z0: number, z1: number) =>
  polygon(iso(x0, y, z0), iso(x1, y, z0), iso(x1, y, z1), iso(x0, y, z1));

/** A phone as tall as an office block, with a trip on its screen. */
function Phone() {
  const y = 0.62;
  const at = (x: number, z: number) => iso(x, y, z).join(" ");
  const [cx, cy] = iso(0.62, y, 1.72);
  return (
    <>
      <Box at={[0, 0]} size={[1, 1, 0.08]} />
      <Box at={[0.02, 0.4, 0.08]} size={[0.96, 0.22, 2.3]} tone="navy" />
      <polygon points={wall(y, 0.1, 0.9, 0.2, 2.26)} className={styles.water} />
      <polygon points={wall(y, 0.1, 0.42, 0.95, 1.4)} className={styles.green} />
      <polygon points={wall(y, 0.62, 0.9, 1.75, 2.26)} className={styles.green} />
      <path
        d={`M${at(0.26, 0.8)}L${at(0.26, 1.22)}L${at(0.62, 1.22)}L${at(0.62, 1.72)}`}
        className={styles.trip}
      />
      <circle cx={cx} cy={cy} r="6" className={styles.stop} />
      <polygon points={wall(y, 0.1, 0.9, 0.2, 0.66)} className={styles.white} />
      <polygon points={wall(y, 0.18, 0.82, 0.3, 0.5)} className={styles.redInk} />
      <polygon points={wall(y, 0.36, 0.64, 2.12, 2.2)} className={styles.navyInk} />
    </>
  );
}

/** Fresh cargo. */
function Containers() {
  const ribs = (x: number, y: number, z: number) =>
    [0.2, 0.4, 0.6, 0.8].map((at) => (
      <polygon
        key={at}
        points={wall(y, x + at - 0.02, x + at + 0.02, z + 0.04, z + 0.26)}
        className={styles.rib}
      />
    ));
  return (
    <>
      <Box at={[0, 0]} size={[1, 1, 0.06]} />
      <Box at={[0.02, 0.04, 0.06]} size={[0.96, 0.28, 0.3]} tone="gold" />
      <Box at={[0.02, 0.04, 0.36]} size={[0.96, 0.28, 0.3]} tone="red" />
      <Box at={[0.02, 0.04, 0.66]} size={[0.96, 0.28, 0.3]} tone="blue" />
      {ribs(0.02, 0.32, 0.66)}
      <Box at={[0.02, 0.36, 0.06]} size={[0.96, 0.28, 0.3]} tone="blue" />
      <Box at={[0.02, 0.36, 0.36]} size={[0.96, 0.28, 0.3]} tone="gold" />
      {ribs(0.02, 0.64, 0.36)}
      <Box at={[0.02, 0.68, 0.06]} size={[0.96, 0.28, 0.3]} tone="red" />
      {ribs(0.02, 0.96, 0.06)}
    </>
  );
}

/** A control tower, for whoever keeps the cars moving. */
function Tower() {
  return (
    <>
      <Box at={[0, 0]} size={[1, 1, 0.3]} />
      <Box at={[0.34, 0.34, 0.3]} size={[0.32, 0.32, 1.6]} />
      <polygon points={wall(0.66, 0.44, 0.56, 0.5, 1.75)} className={styles.blueInk} />
      <Box at={[0.2, 0.2, 1.9]} size={[0.6, 0.6, 0.1]} tone="navy" />
      <Box at={[0.12, 0.12, 2]} size={[0.76, 0.76, 0.34]} tone="blue" />
      {[0.18, 0.42, 0.66].map((x) => (
        <polygon key={x} points={wall(0.88, x, x + 0.17, 2.08, 2.27)} className={styles.window} />
      ))}
      <Box at={[0.08, 0.08, 2.34]} size={[0.84, 0.84, 0.08]} />
      <Stand at={[0.5, 0.5, 2.42]}>
        <path d="M0 0V-26" className={styles.mast} />
        <circle cy="-28" r="4.500" className={styles.beacon} />
      </Stand>
    </>
  );
}

/** Steps up to a flag. */
function Steps() {
  return (
    <>
      <Box at={[0, 0]} size={[1, 1, 0.45]} tone="gold" />
      <Box at={[0.14, 0.14, 0.45]} size={[0.72, 0.72, 0.45]} tone="gold" />
      <Box at={[0.28, 0.28, 0.9]} size={[0.44, 0.44, 0.45]} tone="gold" />
      <Stand at={[0.5, 0.5, 1.35]}>
        <path d="M0 0V-44" className={styles.mast} />
        <path d="M1 -44L30 -36L1 -24Z" className={styles.redInk} />
      </Stand>
    </>
  );
}

function Ring() {
  const corner = (x: number, y: number, z: number) => iso(x, y, z).join(" ");
  const [near, far] = [0.08, 0.92];
  const post = (x: number, y: number) => (
    <Box at={[x - 0.03, y - 0.03, 0.26]} size={[0.06, 0.06, 0.62]} tone="red" />
  );
  const ropes = (corners: [number, number][]) =>
    [0.44, 0.6, 0.76].map((z, i) => (
      <path
        key={z}
        d={`M${corners.map(([x, y]) => corner(x, y, z)).join("L")}`}
        className={styles.rope}
        data-rope={i}
      />
    ));
  return (
    <>
      <Box at={[0, 0]} size={[1, 1, 0.26]} tone="navy" />
      <Flat
        z={0.26}
        className={styles.canvas}
        points={[
          [near, near],
          [far, near],
          [far, far],
          [near, far],
        ]}
      />
      {post(near, near)}
      {ropes([
        [near, far],
        [near, near],
        [far, near],
      ])}
      {post(near, far)}
      {post(far, near)}
      {ropes([
        [near, far],
        [far, far],
        [far, near],
      ])}
      {post(far, far)}
    </>
  );
}

/** Where to find Gabriel. */
function Photo() {
  return (
    <>
      <Box at={[0, 0]} size={[1, 1, 0.06]} />
      <Stand at={[0.5, 0.5, 0.06]} scale={0.74}>
        <clipPath id="pin-photo">
          <circle cy="-112" r="50" />
        </clipPath>
        <ellipse rx="26" ry="11" className={styles.shadow} />
        <g className={styles.pin}>
          <path
            className={styles.redInk}
            d="M0 0C-9 -26 -62 -58 -62 -112A62 62 0 1 1 62 -112C62 -58 9 -26 0 0Z"
          />
          <circle cy="-112" r="53" fill="#fff" />
          <image
            href="/images/photo.jpg"
            x="-50"
            y="-162"
            width="100"
            height="100"
            clipPath="url(#pin-photo)"
            preserveAspectRatio="xMidYMid slice"
          />
        </g>
      </Stand>
    </>
  );
}

export const landmarks: Record<Destination, () => ReactNode> = {
  ride: Phone,
  shipped: Containers,
  dispatch: Tower,
  career: Steps,
  play: Ring,
  contact: Photo,
};
