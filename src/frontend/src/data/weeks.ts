import type { WeekDef } from "../types/game";

export const WEEKS: WeekDef[] = [
  {
    id: 0,
    name: "Week 1",
    playerCharacter: "snail",
    opponentCharacter: "robot",
    backgroundTheme: "city",
    accentColor: "#00d4ff",
    songs: [
      { title: "Groove City", bpm: 120, duration: 90 },
      { title: "Synth Rush", bpm: 135, duration: 75 },
      { title: "Neon Bounce", bpm: 150, duration: 60 },
    ],
  },
  {
    id: 1,
    name: "Week 2",
    playerCharacter: "cat",
    opponentCharacter: "dragon",
    backgroundTheme: "forest",
    accentColor: "#ff00cc",
    songs: [
      { title: "Paws & Play", bpm: 130, duration: 80 },
      { title: "Kitty Scratch", bpm: 145, duration: 70 },
      { title: "Purr Frenzy", bpm: 160, duration: 65 },
    ],
  },
  {
    id: 2,
    name: "Week 3",
    playerCharacter: "human",
    opponentCharacter: "ghost",
    backgroundTheme: "space",
    accentColor: "#ffd700",
    songs: [
      { title: "Human Error", bpm: 140, duration: 85 },
      { title: "Digital Soul", bpm: 155, duration: 75 },
      { title: "Apex Beat", bpm: 170, duration: 70 },
    ],
  },
];
