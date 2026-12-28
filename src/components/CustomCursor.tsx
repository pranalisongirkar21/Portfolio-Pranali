import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const springX = useSpring(mouseX, { stiffness: 320, damping: 30, mass: 0.45 });
  const springY = useSpring(mouseY, { stiffness: 320, damping: 30, mass: 0.45 });

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest('a, button, [role="button"], input, textarea, [data-cursor="hover"]');
      setHovering(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY, prefersReduced]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden md:block" aria-hidden="true">
      {/* Subtle outer tracking ring */}
      <motion.div
        style={{ x: springX, y: springY }}
        animate={{
          scale: hovering ? 1.85 : 1,
          opacity: visible ? (hovering ? 0.85 : 0.48) : 0,
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="fixed left-0 top-0 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-electric/80 bg-electric/5 mix-blend-difference"
      />
      {/* Precision center dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{
          scale: hovering ? 0.4 : 1,
          opacity: visible ? 0.9 : 0,
        }}
        transition={{ duration: 0.15 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-silver mix-blend-difference"
      />
    </div>
  );
};
