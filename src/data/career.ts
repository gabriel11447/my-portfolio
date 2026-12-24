import type { Copy } from "@/i18n/en";

export interface CareerStop {
  id: keyof Copy["career"]["stops"];
  count?: number;
  unit?: "commits" | "pulls";
}

export const careerStops: CareerStop[] = [
  { id: "unesp" },
  { id: "infoJr" },
  { id: "pecege" },
  { id: "codexteam" },
  { id: "websolutions" },
  { id: "driverSystems", count: 725, unit: "commits" },
  { id: "driverApp", count: 1252, unit: "commits" },
  { id: "web", count: 423, unit: "commits" },
  { id: "coopRide", count: 496, unit: "commits" },
  { id: "portal", count: 66, unit: "commits" },
  { id: "backend", count: 25, unit: "pulls" },
];
