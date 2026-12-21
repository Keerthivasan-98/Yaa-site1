"use client";

import { motion, useReducedMotion } from "motion/react";
import { Fragment } from "react";

/**
 * Kinetic heading reveal (Framer Motion): each word rises out of a mask as the heading scrolls into view.
 * The text stays one normal sentence in the HTML (real spaces between words) for crawlers and screen readers.
 */
export function Kinetic({
  as: Tag = "h2",
  text,
  className,
  id,
}: {
  as?: "h1" | "h2" | "h3" | "p";
  text: string;
  className?: string;
  id?: string;
}) {
  const reduced = useReducedMotion();
  const words = text.split(" ");
  return (
    <Tag id={id} className={className}>
      {words.map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <motion.span
              className="inline-block"
              initial={reduced ? false : { y: "110%", rotate: 4 }}
              whileInView={{ y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "0px 0px -12% 0px" }}
              transition={{ duration: 0.7, delay: Math.min(i, 12) * 0.045, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
            </motion.span>
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}
