"use client";

import { Kanit } from "next/font/google";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { FaHourglassHalf, FaVolumeMute, FaVolumeUp } from "react-icons/fa";
import Words from "@/components/Words";
import { strikeById, strikes } from "@/data/strikes";
import { useCopy } from "@/i18n";
import { summarize, type Summary } from "@/lib/padwork";
import { pop } from "@/lib/pop";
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
  const { pads: words } = useCopy();
  const game = usePadWork();
  const { round, seconds, limit, best, sound, slow, start, stop, strike } = game;
  const arena = useRef<HTMLDivElement>(null);
  const startButton = useRef<HTMLButtonElement>(null);
  const controls = useRef<HTMLDivElement>(null);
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

  // Ringing the bell removes the button that was pressed, so the focus goes to the
  // strikes, where the number keys work. When the button comes back so does the
  // focus, unless it has moved on to something else.
  useEffect(() => {
    if (playing !== wasPlaying.current) {
      const { activeElement } = document;
      if (playing) controls.current?.focus({ preventScroll: true });
      else if (activeElement === document.body || controls.current?.contains(activeElement)) {
        startButton.current?.focus({ preventScroll: true });
      }
    }
    wasPlaying.current = playing;
  }, [playing]);

  const summary = phase === "done" ? summarize(round) : null;

  // What a screen reader says. With the sound on it leaves the calls to the trainer.
  const news = () => {
    if (phase === "bell") return words.handsUp;
    if (summary) return `${landed} ${words.score(landed)}. ${words.ranks[summary.rank]}`;
    if (!asked) return "";
    const { call } = strikeById[mistake && !open ? mistake.asked : asked];
    if (mistake && !open) return words.correction(call, words.strikes[mistake.asked]);
    if (!open) return "";
    const key = strikes.findIndex(({ id }) => id === asked) + 1;
    if (teaching) return words.lesson(call, words.strikes[asked], key);
    return sound ? "" : call;
  };

  const actions = (
    <div className={styles.actions}>
      <button type="button" className={styles.start} onClick={start} ref={startButton}>
        {phase === "done" ? words.again : words.start}
      </button>
      <button
        type="button"
        className={styles.sound}
        role="switch"
        aria-checked={sound}
        onClick={() => game.setSound(!sound)}
      >
        {sound ? <FaVolumeUp aria-hidden="true" /> : <FaVolumeMute aria-hidden="true" />}
        {sound ? words.sound.on : words.sound.off}
      </button>
      <button
        type="button"
        className={styles.sound}
        role="switch"
        aria-checked={slow}
        onClick={() => game.setSlow(!slow)}
      >
        <FaHourglassHalf aria-hidden="true" />
        {slow ? words.pace.slow : words.pace.normal}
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
            <h2 id="pads-title" ref={pop} data-words>
              <Words text={words.title} />
            </h2>
            <p className={styles.text} ref={pop}>
              {words.text}
            </p>
            <p className="srOnly">{words.byEar}</p>
            {phase === "idle" && actions}
          </div>

          {playing && (
            <div className={styles.hud}>
              <p className={styles.meters}>
                <span>
                  <b>
                    {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
                  </b>
                </span>
                <span>
                  <b>{landed}</b> {words.landed}
                </span>
                {streak > 2 && (
                  <span className={styles.streak}>
                    <b>{streak}</b> {words.inARow}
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
                  ? words.handsUp
                  : mistake && !open
                    ? words.correction(strikeById[mistake.asked].call, words.strikes[mistake.asked])
                    : combo.map((id, i) => (
                        <span key={i} data-state={i < at ? "done" : i === at ? "now" : "next"}>
                          {strikeById[id].call}
                        </span>
                      ))}
              </p>
            </div>
          )}

          <p className="srOnly" aria-live="assertive">
            {news()}
          </p>

          {summary && (
            <Result
              {...summary}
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
            <Trainer strike={held} shout={sound && (open || !playing) && held ? turn : null} />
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

        {/* During a round a screen reader should hand the number keys to the game. */}
        <div
          ref={controls}
          className={styles.controls}
          role={playing ? "application" : "group"}
          aria-label={playing ? words.game : words.controls}
          tabIndex={-1}
        >
          {strikes.map(({ id, thai, call }, i) => (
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
              <span>{words.strikes[id]}</span>
              {playing && <span className="srOnly">, {words.key(i + 1)}</span>}
              {!playing && (
                <small>
                  <span lang="th">{thai}</span> {call}
                </small>
              )}
            </button>
          ))}
        </div>
        <div className={styles.foot}>
          {playing && (
            <button type="button" onClick={stop}>
              {words.stop}
            </button>
          )}
          <p>
            {words.voice}{" "}
            <a href="https://elevenlabs.io" target="_blank" rel="noreferrer">
              elevenlabs.io
            </a>
          </p>
        </div>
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

interface ResultProps extends Summary {
  landed: number;
  streak: number;
  best: number;
  actions: ReactNode;
}

function Result({ landed, streak, best, average, slowest, rank, actions }: ResultProps) {
  const { pads: words, tag } = useCopy();
  const seconds = (ms: number) =>
    `${(ms / 1000).toLocaleString(tag, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} s`;

  return (
    <div className={styles.result}>
      <p className={styles.score}>
        <b>{landed}</b> {words.score(landed)}
      </p>
      <p className={styles.rank}>{words.ranks[rank]}</p>
      <dl>
        <div>
          <dt>{words.bestStreak}</dt>
          <dd>{streak}</dd>
        </div>
        {average !== null && (
          <div>
            <dt>{words.average}</dt>
            <dd>{seconds(average)}</dd>
          </div>
        )}
        {slowest && (
          <div>
            <dt>{words.workOn}</dt>
            <dd>{words.strikes[slowest].toLowerCase()}</dd>
          </div>
        )}
        {best > 0 && (
          <div>
            <dt>{landed > best ? words.oldRecord : words.record}</dt>
            <dd>{best}</dd>
          </div>
        )}
      </dl>
      {actions}
    </div>
  );
}
