'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const xFast = useSpring(cursorX, { damping: 25, stiffness: 300, mass: 0.5 });
  const yFast = useSpring(cursorY, { damping: 25, stiffness: 300, mass: 0.5 });
  const xSlow = useSpring(cursorX, { damping: 20, stiffness: 150 });
  const ySlow = useSpring(cursorY, { damping: 20, stiffness: 150 });

  useEffect(() => {
    setMounted(true);
    const touchDevice =
      'ontouchstart' in window || navigator.maxTouchPoints > 0;
    setIsTouch(touchDevice);
  }, []);

  useEffect(() => {
    if (!mounted || isTouch) return;

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX - 8);
      cursorY.set(e.clientY - 8);
      if (!isVisible) setIsVisible(true);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest(
        'a, button, [data-cursor-hover], input, textarea'
      );
      setIsHovering(!!interactive);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onMouseOver);
    };
  }, [mounted, isTouch, cursorX, cursorY, isVisible]);

  if (!mounted || isTouch || !isVisible) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
        style={{ x: xFast, y: yFast }}
      >
        <motion.div
          animate={{
            scale: isHovering ? 2.4 : 1,
            opacity: isHovering ? 0.4 : 1,
          }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="w-4 h-4 rounded-full bg-violet mix-blend-difference"
        />
      </motion.div>
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none hidden md:block"
        style={{ x: xSlow, y: ySlow }}
      >
        <motion.div
          animate={{
            scale: isHovering ? 0.5 : 1,
            opacity: isHovering ? 0 : 0.6,
          }}
          transition={{ duration: 0.3 }}
          className="w-4 h-4 rounded-full border border-violet/60"
        />
      </motion.div>
    </>
  );
}
