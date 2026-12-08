import type { ReactNode } from "react";
import "./matrix-hero.css";

const matrixStreams = [
  "0101100110001011010010", "1100101001011000101011", "0010110111001010100100",
  "1010100010110011001010", "0111001010100100101101", "1001011000101001110010",
  "0101001100111000100101", "1011010001110010101001", "0011010101001101100100",
  "1100010110100110001011", "0110101100110100100011", "1001101001010110100101",
];

type MatrixHeroProps = { children: ReactNode } & (
  { href: string; labelledBy?: never } | { href?: never; labelledBy: string }
);

export function MatrixHero({ children, href, labelledBy }: MatrixHeroProps) {
  const Container = href ? "a" : "section";
  return (
    <Container className={`matrix-hero-visual ${href ? "home-matrix-link" : "matrix-hero"}`} href={href} aria-labelledby={labelledBy}>
      <span className="matrix-hero-rain" aria-hidden="true">
        {[...matrixStreams, ...matrixStreams].map((digits, index) => (
          <span className="matrix-hero-stream" key={index}>
            <span>{digits}</span>
            <span>{digits}</span>
          </span>
        ))}
      </span>
      <span className="matrix-hero-door" aria-hidden="true">
        <span className="matrix-hero-doorway" />
        <span className="matrix-hero-panel" />
      </span>
      {children}
    </Container>
  );
}
