"use client";

import { useState } from "react";
import { artwork, pokemon } from "@/data/pokemon";
import Likes from "./Likes";
import styles from "./WhosThat.module.scss";

interface Round {
  answer: readonly [number, string];
  options: string[];
}

// The first round is fixed so the server and the browser agree on it.
const FIRST: Round = {
  answer: pokemon[0],
  options: ["Alakazam", "Gengar", "Snorlax", "Machamp"],
};

function newRound(previous: number): Round {
  const deck = pokemon.filter(([id]) => id !== previous);
  const drawn = Array.from(
    { length: 4 },
    () => deck.splice(Math.floor(Math.random() * deck.length), 1)[0],
  );
  const answer = drawn[Math.floor(Math.random() * drawn.length)];
  return { answer, options: drawn.map(([, name]) => name) };
}

export default function WhosThat() {
  const [round, setRound] = useState<Round>(FIRST);
  const [guess, setGuess] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);
  const [failed, setFailed] = useState(false);
  const [id, name] = round.answer;
  const right = guess === name;

  const choose = (option: string) => {
    setGuess(option);
    setStreak((value) => (option === name ? value + 1 : 0));
  };

  const next = () => {
    setRound(newRound(id));
    setGuess(null);
    setFailed(false);
  };

  return (
    <section id="play" className={`band ${styles.play}`} aria-labelledby="play-title">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.stage}>
          {failed ? (
            <p className={styles.missing}>
              The picture didn&rsquo;t load. You&rsquo;ll have to guess blind.
            </p>
          ) : (
            // Remote art shown as it comes, so there is nothing for next/image to resize.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={id}
              src={artwork(id)}
              alt={guess ? name : "Silhouette of a mystery Pokémon"}
              width={475}
              height={475}
              loading="lazy"
              data-shown={guess !== null}
              onError={() => setFailed(true)}
            />
          )}
        </div>

        <div>
          <h2 id="play-title">Who&rsquo;s that Pokémon?</h2>
          <p className={styles.text}>
            Zelda is my favorite from Nintendo, but I like Pokémon enough to have built two
            Pokédexes and an earlier version of this game. League of Legends got a stats app.
          </p>

          <div className={styles.options}>
            {round.options.map((option) => (
              <button
                key={option}
                type="button"
                disabled={guess !== null}
                data-state={
                  guess === null
                    ? undefined
                    : option === name
                      ? "right"
                      : option === guess
                        ? "wrong"
                        : "off"
                }
                onClick={() => choose(option)}
              >
                {option}
              </button>
            ))}
          </div>

          <div className={styles.result}>
            <p aria-live="polite">
              {guess === null
                ? streak > 0
                  ? `Streak: ${streak}`
                  : "Pick a name."
                : right
                  ? `It's ${name}! Streak: ${streak}`
                  : `It's ${name}. Better luck with the next one.`}
            </p>
            {guess !== null && (
              <button type="button" className={styles.next} onClick={next}>
                Next one
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="wrap">
        <Likes />
      </div>
    </section>
  );
}
