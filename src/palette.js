// Every note is paired with a paper color and a pin color that reads well against it.
export const PALETTE = [
  { name: "lemon", paper: "#F3D96B", pin: "#D64545" },
  { name: "blush", paper: "#F1A3B2", pin: "#7A4FA3" },
  { name: "mint", paper: "#94D6B4", pin: "#2F6F8F" },
  { name: "sky", paper: "#87C3E4", pin: "#D6862F" },
  { name: "lilac", paper: "#C6A4E0", pin: "#3E8F6F" },
];

export function randomPaletteEntry() {
  return PALETTE[Math.floor(Math.random() * PALETTE.length)];
}

export function randomRotation() {
  // Between -6 and 6 degrees, never dead straight — real pinned paper never is.
  const deg = Math.random() * 12 - 6;
  return Math.round(deg * 10) / 10;
}
