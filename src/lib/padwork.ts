import { strikes, type Strike } from "@/data/strikes";

/**
 * The rules of a round on the pads. Pure: time and chance come in from outside.
 * The first calls are a lesson, one of each strike with the answer lit up.
 */

export const ROUND_MS = 30_000;
/** A slow round is longer too, so it holds about as many strikes. */
export const SLOW_ROUND_MS = 60_000;
export type Outcome = "clean" | "hit" | "wrong" | "late";

export interface Round {
  phase: "idle" | "bell" | "round" | "done";
  /** Strikes in the current call, and which of them is due. */
  combo: Strike[];
  at: number;
  /** Goes up with every strike asked for, so timers and animations can restart. */
  turn: number;
  /** Closed while a strike lands or a mistake is explained. */
  open: boolean;
  /** Strikes still to be taught, and whether the current one lights up its button. */
  lesson: Strike[];
  teaching: boolean;
  landed: number;
  streak: number;
  bestStreak: number;
  last: { id: number; strike: Strike; outcome: Outcome; asked: Strike } | null;
  times: Record<Strike, number[]>;
}

export type Action =
  | { type: "bell"; rolls: number[] }
  | { type: "begin"; rolls: number[] }
  | { type: "strike"; strike: Strike; took: number; clean: boolean }
  | { type: "late" }
  | { type: "next"; rolls: number[] }
  | { type: "end" }
  | { type: "stop" };

const noTimes = (): Round["times"] => ({ mat: [], sok: [], khao: [], te: [], teep: [] });

export const idle: Round = {
  phase: "idle",
  combo: [],
  at: 0,
  turn: 0,
  open: false,
  lesson: [],
  teaching: false,
  landed: 0,
  streak: 0,
  bestStreak: 0,
  last: null,
  times: noTimes(),
};

/** How long a strike stays open. It tightens with every one that lands, except at the slow pace. */
export function windowFor(landed: number, slow = false): number {
  return slow ? 6000 : Math.max(1000, 2600 - landed * 60);
}

export function shuffled(rolls: number[]): Strike[] {
  return strikes
    .map(({ id }, i) => ({ id, roll: rolls[i] }))
    .sort((a, b) => a.roll - b.roll)
    .map(({ id }) => id);
}

/** Single strikes at first, then combinations of two and three. */
export function dealCombo(landed: number, previous: Strike | undefined, rolls: number[]): Strike[] {
  const longest = landed < 8 ? 1 : landed < 16 ? 2 : 3;
  const length = 1 + Math.floor(rolls[0] * longest);
  const combo: Strike[] = [];
  for (let i = 0; i < length; i += 1) {
    const before = combo[i - 1] ?? previous;
    const choices = strikes.filter(({ id }) => id !== before);
    combo.push(choices[Math.floor(rolls[i + 1] * choices.length)].id);
  }
  return combo;
}

export function reduce(state: Round, action: Action): Round {
  switch (action.type) {
    case "bell":
      return { ...idle, phase: "bell", turn: state.turn, lesson: shuffled(action.rolls) };

    case "begin": {
      const [first, ...lesson] = state.lesson;
      return {
        ...state,
        phase: "round",
        combo: [first],
        lesson,
        teaching: true,
        turn: state.turn + 1,
        open: true,
      };
    }

    case "strike": {
      if (state.phase !== "round") {
        const { strike } = action;
        const turn = state.turn + 1;
        return { ...state, turn, last: { id: turn, strike, outcome: "hit", asked: strike } };
      }
      if (!state.open) return state;
      const asked = state.combo[state.at];
      if (action.strike !== asked) {
        return {
          ...state,
          open: false,
          streak: 0,
          last: { id: state.turn, strike: action.strike, outcome: "wrong", asked },
        };
      }
      const streak = state.streak + 1;
      return {
        ...state,
        open: false,
        landed: state.landed + 1,
        streak,
        bestStreak: Math.max(state.bestStreak, streak),
        last: {
          id: state.turn,
          strike: asked,
          outcome: action.clean ? "clean" : "hit",
          asked,
        },
        times: { ...state.times, [asked]: [...state.times[asked], action.took] },
      };
    }

    case "late": {
      const asked = state.combo[state.at];
      return {
        ...state,
        open: false,
        streak: 0,
        last: { id: state.turn, strike: asked, outcome: "late", asked },
      };
    }

    case "next": {
      const landedLast = state.last?.outcome === "clean" || state.last?.outcome === "hit";
      const base = { ...state, turn: state.turn + 1, open: true };
      if (landedLast && state.at < state.combo.length - 1) return { ...base, at: state.at + 1 };
      if (state.lesson.length > 0) {
        const [first, ...lesson] = state.lesson;
        return { ...base, combo: [first], at: 0, lesson, teaching: true };
      }
      const previous = state.combo[state.combo.length - 1];
      return {
        ...base,
        combo: dealCombo(state.landed, previous, action.rolls),
        at: 0,
        teaching: false,
      };
    }

    case "end":
      return { ...state, phase: "done", open: false, combo: [], at: 0, last: null };

    case "stop":
      return { ...idle, turn: state.turn };
  }
}

export interface Summary {
  average: number | null;
  /** The strike to work on. */
  slowest: Strike | null;
  rank: "ajarn" | "kru" | "nakMuay" | "warmUp";
}

const mean = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;

export function summarize({ times, landed }: Round): Summary {
  const used = strikes
    .filter(({ id }) => times[id].length > 0)
    .map(({ id }) => ({ id, average: mean(times[id]) }))
    .sort((a, b) => b.average - a.average);
  const all = Object.values(times).flat();

  return {
    average: all.length > 0 ? mean(all) : null,
    slowest: used.length > 1 ? used[0].id : null,
    rank: landed >= 34 ? "ajarn" : landed >= 24 ? "kru" : landed >= 12 ? "nakMuay" : "warmUp",
  };
}
