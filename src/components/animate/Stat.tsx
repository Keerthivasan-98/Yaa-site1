import { CountingNumber } from "@animate-ui/react/primitives/texts/counting-number";

/** "₹1.5 Cr" → { prefix: "₹", number: 1.5, suffix: " Cr", decimalPlaces: 1 }. */
function parseStat(value: string) {
  const m = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  if (!m) return null;
  const frac = m[2].split(".")[1];
  return {
    prefix: m[1],
    number: Number(m[2]),
    suffix: m[3],
    decimalPlaces: frac ? frac.length : 0,
  };
}

/**
 * A stat like "₹1.5 Cr", "7", or "26" that counts up cleanly when scrolled into view.
 */
export function Stat({ value, delay = 0 }: { value: string; delay?: number }) {
  const s = parseStat(value);
  if (!s) return <>{value}</>;
  return (
    <span className="tabular-nums">
      {s.prefix}
      <CountingNumber number={s.number} decimalPlaces={s.decimalPlaces} inView inViewOnce delay={delay} />
      {s.suffix}
    </span>
  );
}
