import type { StaticImageData } from "next/image";
import type { Copy } from "@/i18n/en";
import devquiz from "../../public/images/devquiz.png";
import oraculo from "../../public/images/oraculo.svg";
import pokedex from "../../public/images/pokedex.png";
import rentx from "../../public/images/rentx.png";

export interface Project {
  id: keyof Copy["projects"]["items"];
  name: string;
  stack: string;
  image: StaticImageData;
  tone: "gold" | "red" | "green" | "ink";
  links: { to: keyof Copy["projects"]["links"]; href: string }[];
}

export const projects: Project[] = [
  {
    id: "oraculo",
    name: "Oráculo",
    stack: "React Native",
    image: oraculo,
    tone: "gold",
    links: [{ to: "code", href: "https://github.com/gabriel11447/oraculo" }],
  },
  {
    id: "pokedex",
    name: "Pokédex",
    stack: "React",
    image: pokedex,
    tone: "red",
    links: [
      { to: "open", href: "https://pcg-pokedex.netlify.app/" },
      { to: "code", href: "https://github.com/gabriel11447/pokedex" },
      { to: "mobile", href: "https://github.com/gabriel11447/pokedex-mobile" },
    ],
  },
  {
    id: "devquiz",
    name: "dev.quiz",
    stack: "Flutter",
    image: devquiz,
    tone: "green",
    links: [{ to: "code", href: "https://github.com/gabriel11447/dev_quiz" }],
  },
  {
    id: "rentx",
    name: "RentX",
    stack: "React Native",
    image: rentx,
    tone: "ink",
    links: [{ to: "code", href: "https://github.com/gabriel11447/rentx" }],
  },
];
