import { useEffect, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";

interface AnimatedCounterProps {
  value: number;
  label: string;
  duration?: number;
}

export function AnimatedCounter({ value, label, duration = 2 }: AnimatedCounterProps) {
  const [isInView, setIsInView] = useState(false);
  
  const spring = useSpring(0, {
    duration: duration * 1000,
    bounce: 0.1,
  });
  
  const display = useTransform(spring, (current) => Math.round(current).toString());

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, value, spring]);

  return (
    <motion.div
      onViewportEnter={() => setIsInView(true)}
      className="text-center"
    >
      <div className="font-serif text-4xl md:text-5xl font-bold text-primary mb-2">
        <motion.span>{display}</motion.span>
        <span>+</span>
      </div>
      <div className="text-sm md:text-base font-medium text-muted-foreground uppercase tracking-wider">
        {label}
      </div>
    </motion.div>
  );
}