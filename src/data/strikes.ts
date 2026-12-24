export type Strike = "mat" | "sok" | "khao" | "te" | "teep";

export interface StrikeInfo {
  id: Strike;
  /** What the trainer shouts, in Thai script and as it is usually romanized. */
  thai: string;
  call: string;
  english: string;
}

/** In the order of the buttons, which is also keys 1 to 5. */
export const strikes: StrikeInfo[] = [
  { id: "mat", thai: "หมัด", call: "Mat", english: "Punch" },
  { id: "sok", thai: "ศอก", call: "Sok", english: "Elbow" },
  { id: "khao", thai: "เข่า", call: "Khao", english: "Knee" },
  { id: "te", thai: "เตะ", call: "Te", english: "Kick" },
  { id: "teep", thai: "ถีบ", call: "Teep", english: "Push kick" },
];

export const strikeById = Object.fromEntries(
  strikes.map((strike) => [strike.id, strike]),
) as Record<Strike, StrikeInfo>;
