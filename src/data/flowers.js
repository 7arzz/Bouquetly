import BlueOrchid from "../assets/ClearFlower/BlueOrchid.png";
import BlueRose from "../assets/ClearFlower/blueRose.png";
import Hydrangea from "../assets/ClearFlower/Hydrangea.png";
import Rose from "../assets/ClearFlower/rose.png";
import PinkWrapper from "../assets/ClearFlower/pinkWrapper.png";
import BlueWrapper from "../assets/ClearFlower/blueWrapper.png";

// Placeholder for other flowers until images are provided

export const flowers = [
  {
    id: "rose",
    name: "Rose",
    emoji: "🌹",
    image: Rose,
    color: "#ff4d4d",
    meaning: "Love & Passion",
    category: "Red",
  },
  {
    id: "blue_rose",
    name: "Blue Rose",
    emoji: "💙",
    image: BlueRose,
    color: "#3a9de8",
    meaning: "Mystery & Unique",
    category: "Blue",
  },
  {
    id: "hydrangea",
    name: "Hydrangea",
    emoji: "💠",
    image: Hydrangea,
    color: "#9ab5e0",
    meaning: "Grace & Beauty",
    category: "Blue",
  },
  {
    id: "blue_orchid",
    name: "Blue Orchid",
    emoji: "🦋",
    image: BlueOrchid,
    color: "#00bfff",
    meaning: "Rare Beauty",
    category: "Blue",
  },
];

export const wrappers = [
  {
    id: "pink",
    name: "Soft Pink",
    color: "#f5d0c8",
    dark: "#d4a8a0",
    light: "#fce8e4",
    ribbon: "#e83a6b",
    image: PinkWrapper,
  },
  {
    id: "blue",
    name: "Sky Blue",
    color: "#c8d8f5",
    dark: "#9ab5e0",
    light: "#dde9fc",
    ribbon: "#3a9de8",
    image: BlueWrapper,
  },
];
