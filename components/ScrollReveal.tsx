"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface Props {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
  className?: string;
  once?: boolean;
}

export default function ScrollReveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
  once = true,
}: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: "-80px" });

  const initial: Record<string, number | string> = { opacity: 0 };
  if (direction === "up")    { initial.y = 40; initial.filter = "blur(4px)"; }
  if (direction === "left")  { initial.x = -40; }
  if (direction === "right") { initial.x = 40; }

  const animate = inView
    ? { opacity: 1, y: 0, x: 0, filter: "blur(0px)" }
    : initial;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={initial}
      animate={animate}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
