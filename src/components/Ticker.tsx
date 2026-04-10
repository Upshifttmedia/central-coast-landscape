"use client";

import { motion } from "framer-motion";

interface TickerProps {
  items: string[];
  speed?: number;
}

export default function Ticker({ items, speed = 30 }: TickerProps) {
  // Duplicate items for seamless loop
  const allItems = [...items, ...items];
  const duration = allItems.length * (60 / speed);

  return (
    <div className="bg-[#2C3E50] py-4 overflow-hidden w-full">
      <motion.div
        className="flex items-center whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {allItems.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center text-white text-sm tracking-wide uppercase"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            <span className="px-6">{item}</span>
            <span className="text-[#D4A843] select-none">·</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
