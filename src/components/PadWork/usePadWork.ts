import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import { strikes, type Strike } from "@/data/strikes";
import { idle, reduce, ROUND_MS, SLOW_ROUND_MS, windowFor } from "@/lib/padwork";
import { bell, call, hush, loadVoice, thwack } from "@/lib/sound";
import { prefersStill } from "@/lib/transition";

const BEST_KEY = "padwork-best";
const rolls = () => Array.from({ length: strikes.length }, Math.random);

function readBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}

/** Runs a round: the bell, the clock, the time limit on each call and the keyboard. */
export default function usePadWork() {
  const [round, dispatch] = useReducer(reduce, idle);
  const [seconds, setSeconds] = useState(ROUND_MS / 1000);
  const [sound, setSound] = useState(true);
  const [best, setBest] = useState(0);
  // Off until someone presses the button. Until then less motion means a slow round.
  const [slow, setSlow] = useState<boolean | null>(null);
  const askedAt = useRef(0);
  const { phase, turn, open, landed } = round;
  const limit = windowFor(landed, slow ?? false);
  const length = slow ? SLOW_ROUND_MS : ROUND_MS;

  const start = useCallback(() => {
    if (sound) {
      loadVoice();
      bell();
    }
    const pace = slow ?? prefersStill();
    setBest(readBest());
    setSlow(pace);
    setSeconds((pace ? SLOW_ROUND_MS : ROUND_MS) / 1000);
    dispatch({ type: "bell", rolls: rolls() });
  }, [sound, slow]);

  const stop = useCallback(() => dispatch({ type: "stop" }), []);

  const strike = useCallback(
    (id: Strike) => {
      if (phase === "bell" || (phase === "round" && !open)) return;
      const took = performance.now() - askedAt.current;
      const lands = phase !== "round" || round.combo[round.at] === id;
      const clean = phase === "round" && took < limit * 0.4;
      if (sound && lands) thwack(clean);
      // Outside a round a button says its own word, which is how you learn them.
      if (sound && phase !== "round") {
        loadVoice();
        call(id);
      }
      dispatch({ type: "strike", strike: id, took, clean });
    },
    [phase, open, limit, round.combo, round.at, sound],
  );

  useEffect(() => {
    if (phase !== "bell") return;
    const timer = setTimeout(() => dispatch({ type: "begin", rolls: rolls() }), 1100);
    return () => clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "round") return;
    const began = performance.now();
    const clock = setInterval(() => {
      const left = length - (performance.now() - began);
      setSeconds(Math.max(0, Math.ceil(left / 1000)));
      if (left <= 0) dispatch({ type: "end" });
    }, 200);
    // A round nobody is looking at is over.
    const onHide = () => document.hidden && dispatch({ type: "stop" });
    document.addEventListener("visibilitychange", onHide);
    return () => {
      clearInterval(clock);
      document.removeEventListener("visibilitychange", onHide);
    };
  }, [phase, length]);

  // The trainer shouts every strike as it opens.
  const asked = phase === "round" && open ? round.combo[round.at] : null;
  useEffect(() => {
    if (asked && sound) call(asked);
    // `turn` is here so that the same strike twice in a row is shouted twice.
  }, [asked, turn, sound]);

  // An open call runs out. A closed one shows what happened, then the next opens.
  const outcome = round.last?.outcome;
  useEffect(() => {
    if (phase !== "round") return;
    if (open) askedAt.current = performance.now();
    const mistake = outcome === "wrong" || outcome === "late";
    const wait = open ? limit : mistake ? 1100 : 230;
    const timer = setTimeout(
      () => dispatch(open ? { type: "late" } : { type: "next", rolls: rolls() }),
      wait,
    );
    return () => clearTimeout(timer);
  }, [phase, turn, open, limit, outcome]);

  useEffect(() => {
    if (phase !== "done") return;
    hush();
    if (sound) bell();
    try {
      localStorage.setItem(BEST_KEY, String(Math.max(readBest(), landed)));
    } catch {
      // Private browsing: the score just isn't kept.
    }
  }, [phase, landed, sound]);

  useEffect(() => {
    if (phase !== "round") return;
    const onKey = (event: KeyboardEvent) => {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "Escape") return stop();
      const hit = strikes[Number(event.key) - 1];
      if (hit) strike(hit.id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, strike, stop]);

  return {
    round,
    seconds,
    limit,
    best,
    sound,
    setSound,
    slow: slow ?? false,
    setSlow,
    start,
    stop,
    strike,
  };
}
