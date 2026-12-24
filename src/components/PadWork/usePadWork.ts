import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import { strikes, type Strike } from "@/data/strikes";
import { idle, reduce, ROUND_MS, windowFor } from "@/lib/padwork";
import { bell, thwack } from "@/lib/thwack";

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
  const [sound, setSound] = useState(false);
  const [best, setBest] = useState(0);
  const [calm, setCalm] = useState(false);
  const askedAt = useRef(0);
  const { phase, turn, open, landed } = round;
  const limit = windowFor(landed, calm);

  const start = useCallback(() => {
    if (sound) bell();
    setBest(readBest());
    setCalm(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setSeconds(ROUND_MS / 1000);
    dispatch({ type: "bell", rolls: rolls() });
  }, [sound]);

  const stop = useCallback(() => dispatch({ type: "stop" }), []);

  const strike = useCallback(
    (id: Strike) => {
      if (phase === "bell" || (phase === "round" && !open)) return;
      const took = performance.now() - askedAt.current;
      const lands = phase !== "round" || round.combo[round.at] === id;
      if (sound && lands) thwack(phase === "round" && took < limit * 0.4);
      dispatch({ type: "strike", strike: id, took });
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
      const left = ROUND_MS - (performance.now() - began);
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
  }, [phase]);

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

  return { round, seconds, limit, best, sound, setSound, start, stop, strike };
}
