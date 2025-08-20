import { motion } from 'framer-motion';
import { useState } from 'react';

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  element?: keyof JSX.IntrinsicElements;
}

export default function AnimatedText({ 
  text, 
  className = "", 
  delay = 0,
  element: Element = 'span'
}: AnimatedTextProps) {
  return (
    <Element className={`inline-block ${className}`}>
      {text.split("").map((char, index) => (
        <AnimatedLetter key={index} char={char} delay={delay + index * 0.05} />
      ))}
    </Element>
  );
}

function AnimatedLetter({ char, delay }: { char: string; delay: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.span
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative inline-block cursor-default"
    >
      <motion.span
        animate={{
          scale: isHovered ? 1.5 : 1,
          color: isHovered ? '#ef4444' : '#ffffff',
          textShadow: isHovered ? '0 0 8px rgba(239, 68, 68, 0.8)' : 'none',
        }}
        transition={{ type: "spring", stiffness: 300, damping: 10 }}
        className="relative z-10 inline-block"
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>
      {isHovered && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute inset-0 bg-red-500/20 blur-xl rounded-full z-0"
        />
      )}
    </motion.span>
  );
}