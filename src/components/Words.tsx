import type { CSSProperties } from "react";

interface Props {
  text: string;
  /** How many words of the same heading come before these. */
  after?: number;
}

/**
 * A heading's words, each in a box of its own so they can pop one by one. Some
 * screen readers would stop at every box, so they get the text in one piece.
 * The heading needs `data-words` and a ref from lib/pop.
 */
export default function Words({ text, after = 0 }: Props) {
  return (
    <>
      <span className="srOnly">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, i) => (
          <span key={i}>
            {i > 0 && " "}
            <span className="word" style={{ "--word": after + i } as CSSProperties}>
              {word}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}
