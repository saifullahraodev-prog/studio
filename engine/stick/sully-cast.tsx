// Short #26 cast (character art v14).
import type { Kit } from "./char";

const V = { soft: true, body: "v14" as const, face: "v12" as const, shoe: "#1E1E22" };
export const WHITE = "#F3F1EA", PNAVY = "#24375A";
export const CAPTAIN: Kit = { ...V, skin: "#E8B996", shirt: WHITE, sleeve: WHITE, cuffs: WHITE, pants: PNAVY, tie: PNAVY, hat: "pilot", hair: "side", hairC: "#D4D2CC", stache: true };
export const COPILOT: Kit = { ...V, skin: "#E2B08C", shirt: WHITE, sleeve: WHITE, cuffs: WHITE, pants: PNAVY, tie: PNAVY, hat: "pilot", hair: "side", hairC: "#7A5A3A" };
export const CONTROLLER: Kit = { ...V, skin: "#C98E62", shirt: "#6A8AAE", sleeve: "#6A8AAE", cuffs: "#6A8AAE", pants: "#3A3A44", hair: "crew", hairC: "#2A2220", glasses: true };
export const FA1: Kit = { ...V, skin: "#D9A47E", dress: PNAVY, shirt: PNAVY, sleeve: PNAVY, cuffs: WHITE, hair: "bun", hairC: "#3A2A20", lips: true, lashes: true };
export const FA2: Kit = { ...V, skin: "#8E5A3E", dress: PNAVY, shirt: PNAVY, sleeve: PNAVY, cuffs: WHITE, hair: "bun", hairC: "#1A1410", lips: true, lashes: true };
export const PAX: Kit[] = [
  { ...V, skin: "#E8B996", shirt: "#4A6A9A", sleeve: "#4A6A9A", cuffs: "#4A6A9A", pants: "#3E3A34", hair: "side", hairC: "#5A3A22" },
  { ...V, skin: "#7A4E34", dress: "#9A3A5A", shirt: "#9A3A5A", sleeve: "#9A3A5A", cuffs: "#9A3A5A", hair: "curls", hairC: "#1A1410", lips: true, lashes: true },
  { ...V, skin: "#D9A47E", shirt: "#3E6A4E", sleeve: "#3E6A4E", cuffs: "#3E6A4E", pants: "#3A3A44", hair: "bald", hairC: "#5A4A3A", glasses: true },
  { ...V, skin: "#C98E62", dress: "#C9A040", shirt: "#C9A040", sleeve: "#C9A040", cuffs: "#C9A040", hair: "bun", hairC: "#2A2220", lips: true, lashes: true },
  { ...V, skin: "#5E3A28", shirt: "#7A6A9A", sleeve: "#7A6A9A", cuffs: "#7A6A9A", pants: "#3E3A34", hair: "crew", hairC: "#1A1410" },
  { ...V, skin: "#F0C8A8", shirt: "#B8603A", sleeve: "#B8603A", cuffs: "#B8603A", pants: "#4A4A54", hair: "side", hairC: "#C9A060", tie: "#2A2A44", coat: "suit" },
];

