import type { StaticImageData } from "next/image";
import devquiz from "../../public/images/devquiz.png";
import oraculo from "../../public/images/oraculo.svg";
import pokedex from "../../public/images/pokedex.png";
import rentx from "../../public/images/rentx.png";

export interface Project {
  name: string;
  body: string;
  stack: string;
  image: StaticImageData;
  tone: "gold" | "red" | "green" | "ink";
  links: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    name: "Oráculo",
    body: "Look up any League of Legends player: matches, win rate and rank in every queue. I published it on Google Play.",
    stack: "React Native",
    image: oraculo,
    tone: "gold",
    links: [{ label: "Code", href: "https://github.com/gabriel11447/oraculo" }],
  },
  {
    name: "Pokédex",
    body: "A Pokédex for the web. It grew into a mobile version with GraphQL and a guessing game.",
    stack: "React",
    image: pokedex,
    tone: "red",
    links: [
      { label: "Open", href: "https://pcg-pokedex.netlify.app/" },
      { label: "Code", href: "https://github.com/gabriel11447/pokedex" },
      { label: "Mobile code", href: "https://github.com/gabriel11447/pokedex-mobile" },
    ],
  },
  {
    name: "dev.quiz",
    body: "Short quizzes for developers, in four levels from easy to expert.",
    stack: "Flutter",
    image: devquiz,
    tone: "green",
    links: [{ label: "Code", href: "https://github.com/gabriel11447/dev_quiz" }],
  },
  {
    name: "RentX",
    body: "Car rental on your phone: pick the dates, pick the car, book it.",
    stack: "React Native",
    image: rentx,
    tone: "ink",
    links: [{ label: "Code", href: "https://github.com/gabriel11447/rentx" }],
  },
];
