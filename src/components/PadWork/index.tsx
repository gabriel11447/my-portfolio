"use client";

import { Kanit } from "next/font/google";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { strikeById, strikes } from "@/data/strikes";
import { summarize } from "@/lib/padwork";
import Arena from "./Arena";
import { Guard, Limb } from "./Limbs";
import styles from "./PadWork.module.scss";
import scene from "./scene.module.scss";
import Trainer, { TARGETS } from "./Trainer";
import usePadWork from "./usePadWork";

// Kanit, by Cadson Demak in Bangkok, is all over Thai posters.
const kanit = Kanit({
  subsets: ["thai"],
  weight: "800",
  variable: "--font-kanit",
  display: "swap",
  preload: false,
});

const BURST = Array.from({ length: 24 }, (_, i) => {
  const radius = i % 2 ? 48 : i % 4 ? 108 : 86;
  const angle = (i / 24) * Math.PI * 2;
  return `${(Math.cos(angle) * radius).toFixed(1)},${(Math.sin(angle) * radius).toFixed(1)}`;
}).join(" ");

/** A round of pad work, seen by the one throwing the strikes. */
export default function PadWork() {
  const { round, seconds, limit, best, sound, setSound, start, stop, strike } = usePadWork();
  const arena = useRef<HTMLDivElement>(null);
  const startButton = useRef<HTMLButtonElement>(null);
  const wasPlaying = useRef(false);
  const { phase, combo, at, turn, open, last, landed, streak, bestStreak, teaching } = round;

  const playing = phase === "bell" || phase === "round";
  const asked = phase === "round" ? combo[at] : null;
  const lands = last?.outcome === "clean" || last?.outcome === "hit";
  const mistake = last && !lands ? last : null;
  // Between rounds the trainer holds whatever strike you try out.
  const held = asked ?? (playing ? null : (last?.strike ?? null));
  const shown = open ? null : last;

  // The words change height between phases, so the page settles after they do:
  // the whole round in view, then the score clear of the navigation.
  useEffect(() => {
    if (playing) arena.current?.scrollIntoView({ block: "end" });
    else if (phase === "done" && arena.current && arena.current.getBoundingClientRect().top < 80) {
      arena.current.scrollIntoView();
    }
  }, [playing, phase]);

  // Ringing the bell removes the button that was pressed. When it comes back, so
  // does the focus, unless it has moved on to something else.
  useEffect(() => {
    if (!playing && wasPlaying.current && document.activeElement === document.body) {
      startButton.current?.focus({ preventScroll: true });
    }
    wasPlaying.current = playing;
  }, [playing]);

  const actions = (
    <div className={styles.actions}>
      <button type="button" className={styles.start} onClick={start} ref={startButton}>
        {phase === "done" ? "Go again" : "Ring the bell"}
      </button>
      <button
        type="button"
        className={styles.sound}
        aria-pressed={sound}
        onClick={() => setSound(!sound)}
      >
        Sound {sound ? "on" : "off"}
      </button>
    </div>
  );

  return (
    <section
      id="play"
      className={`band ${styles.gym} ${kanit.variable}`}
      aria-labelledby="pads-title"
    >
      <div className={`wrap ${styles.grid}`} ref={arena}>
        <div className={styles.words}>
          <div className={styles.intro} hidden={phase !== "idle"}>
            <h2 id="pads-title">One round on the pads</h2>
            <p className={styles.text}>
              I like Muay Thai, so here is a trainer to hit. The strikes are called in Thai: answer
              with the right one before the ring closes. Try all five first, then ring the bell.
            </p>
            {phase === "idle" && actions}
          </div>

          {playing && (
            <div className={styles.hud}>
              <p className={styles.meters}>
                <span>
                  <b>0:{String(seconds).padStart(2, "0")}</b>
                </span>
                <span>
                  <b>{landed}</b> landed
                </span>
                {streak > 2 && (
                  <span className={styles.streak}>
                    <b>{streak}</b> in a row
                  </span>
                )}
              </p>
              <Call
                key={asked ? turn : "bell"}
                thai={asked ? strikeById[asked].thai : "มวยไทย"}
                missed={Boolean(mistake) && !open}
              />
              <p className={styles.line}>
                {phase === "bell"
                  ? "Hands up."
                  : mistake && !open
                    ? `${strikeById[mistake.asked].call} is the ${strikeById[mistake.asked].english.toLowerCase()}.`
                    : combo.map((id, i) => (
                        <span key={i} data-state={i < at ? "done" : i === at ? "now" : "next"}>
                          {strikeById[id].call}
                        </span>
                      ))}
              </p>
            </div>
          )}

          {phase === "done" && (
            <Result
              {...summarize(round)}
              landed={landed}
              streak={bestStreak}
              best={best}
              actions={actions}
            />
          )}
        </div>

        <svg className={`${scene.scene} ${styles.stage}`} viewBox="0 0 700 640" aria-hidden="true">
          <Arena />
          <g
            key={shown ? `${turn}-${shown.outcome}` : "still"}
            className={shown ? (mistake ? scene.tap : scene.jolt) : undefined}
          >
            <Trainer strike={held} />
          </g>
          {open && held && (
            <circle
              key={turn}
              cx={TARGETS[held][0]}
              cy={TARGETS[held][1]}
              r="44"
              className={scene.ring}
              style={{ "--window": `${limit}ms` } as CSSProperties}
            />
          )}
          <Guard busy={shown && lands ? shown.strike : null} />
          {/* Outlives its turn, so the swing can finish while the next call opens. */}
          {last && lands && (
            <g key={last.id} className={scene.landed} data-now={shown !== null}>
              <g transform={`translate(${TARGETS[last.strike].join(" ")})`}>
                <polygon
                  points={BURST}
                  className={scene.burst}
                  data-clean={last.outcome === "clean"}
                />
              </g>
              <Limb strike={last.strike} at={TARGETS[last.strike]} />
            </g>
          )}
        </svg>

        <div className={styles.controls} role="group" aria-label="Strikes">
          {strikes.map(({ id, english, thai, call }, i) => (
            <button
              key={id}
              type="button"
              data-hint={open && teaching && asked === id}
              data-pressed={shown?.strike === id && shown.outcome !== "late"}
              data-wrong={shown?.strike === id && shown.outcome === "wrong"}
              onPointerDown={(event) => event.button === 0 && strike(id)}
              // A click with no pointer behind it comes from the keyboard.
              onClick={(event) => event.detail === 0 && strike(id)}
            >
              <kbd aria-hidden="true">{i + 1}</kbd>
              <span>{english}</span>
              {!playing && (
                <small>
                  <span lang="th">{thai}</span> {call}
                </small>
              )}
            </button>
          ))}
        </div>
        {playing && (
          <button type="button" className={styles.stop} onClick={stop}>
            Stop the round
          </button>
        )}
      </div>
    </section>
  );
}

function Call({ thai, missed }: { thai: string; missed: boolean }) {
  return (
    <p className={styles.call} lang="th" data-missed={missed}>
      {thai}
    </p>
  );
}

interface ResultProps extends ReturnType<typeof summarize> {
  landed: number;
  streak: number;
  best: number;
  actions: ReactNode;
}

function Result({ landed, streak, best, average, slowest, rank, actions }: ResultProps) {
  const seconds = (ms: number) => `${(ms / 1000).toFixed(2)} s`;

  return (
    <div className={styles.result} role="status">
      <p className={styles.score}>
        <b>{landed}</b> {landed === 1 ? "strike" : "strikes"} landed
      </p>
      <p className={styles.rank}>{rank}</p>
      <dl>
        <div>
          <dt>Best streak</dt>
          <dd>{streak}</dd>
        </div>
        {average !== null && (
          <div>
            <dt>Average time</dt>
            <dd>{seconds(average)}</dd>
          </div>
        )}
        {slowest && (
          <div>
            <dt>Work on your</dt>
            <dd>{slowest.english.toLowerCase()}</dd>
          </div>
        )}
        {best > 0 && (
          <div>
            <dt>{landed > best ? "Old record" : "Your record"}</dt>
            <dd>{best}</dd>
          </div>
        )}
      </dl>
      {actions}
    </div>
  );
}
