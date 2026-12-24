import { useRef, useState, type PointerEvent } from "react";
import styles from "./Swipe.module.scss";

const KNOB = 52;
const FINISH = 0.72;

/**
 * Slide-to-confirm control. A plain click or the Enter key also works, so it
 * never depends on being able to drag. The same button stays for every step, so
 * the keyboard and screen readers keep their place.
 */
export default function Swipe({ label, onDone }: { label: string; onDone: () => void }) {
  const track = useRef<HTMLButtonElement>(null);
  const startX = useRef<number | null>(null);
  const dragged = useRef(false);
  const [offset, setOffset] = useState(0);
  const [holding, setHolding] = useState(false);

  const range = () => (track.current?.clientWidth ?? 260) - KNOB - 8;

  const onPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0) return;
    startX.current = event.clientX;
    dragged.current = false;
    setHolding(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (startX.current === null) return;
    const moved = event.clientX - startX.current;
    if (Math.abs(moved) > 6) dragged.current = true;
    setOffset(Math.min(Math.max(moved, 0), range()));
  };

  const release = () => {
    if (startX.current === null) return;
    startX.current = null;
    setHolding(false);
    if (offset >= range() * FINISH) onDone();
    setOffset(0);
  };

  return (
    <button
      ref={track}
      type="button"
      className={styles.track}
      data-holding={holding}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={release}
      onPointerCancel={release}
      onClick={() => {
        // The click that ends a drag has already been handled by the release.
        if (!dragged.current) onDone();
        dragged.current = false;
      }}
    >
      <span className={styles.label}>{label}</span>
      <span
        className={styles.knob}
        style={{ transform: `translateX(${offset}px)` }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" width="24" height="24">
          <path d="M5 5l7 7-7 7M12 5l7 7-7 7" />
        </svg>
      </span>
    </button>
  );
}
