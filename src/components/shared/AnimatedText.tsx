import React from "react";
import { motion } from "framer-motion";
interface AnimatedTextProps {
  text: string;
  className?: string;
  stagger?: number;
  delay?: number; // delay before starting
}

const AnimatedText: React.FC<AnimatedTextProps> = ({ text, className, stagger = 0.15, delay = 0 }) => (
  <motion.div
    className="overflow-hidden"
    initial="hidden"
    animate="visible"
    variants={{
      visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
    }}
  >
    {text.split(" ").map((word, idx) => (
      <motion.span
        key={idx}
        className={`inline-block mr-2 ${className}`}
        variants={{ hidden: { y: "100%", opacity: 0 }, visible: { y: "0%", opacity: 1 } }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {word}
      </motion.span>
    ))}
  </motion.div>
);


export default AnimatedText
