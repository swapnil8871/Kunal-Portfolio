import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoverLabel, setHoverLabel] = useState('');
  const [isInteractive, setIsInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { stiffness: 380, damping: 32, mass: 0.5 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!media.matches) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-ready');

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target;
      if (!target || typeof target.closest !== 'function') return;

      const labeledEl = target.closest('[data-cursor]');
      const label = labeledEl ? labeledEl.getAttribute('data-cursor') || '' : '';
      const largeMediaLabels = ['PLAY', 'PAUSE', 'VIEW', 'CRAFT'];
      const interactiveEl = target.closest('a, button, input, textarea, select, [role="button"]');

      setHoverLabel(largeMediaLabels.includes(label) ? label : '');
      setIsInteractive(Boolean(interactiveEl || labeledEl));
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.body.classList.remove('custom-cursor-ready');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled) return null;

  const hasLabel = Boolean(hoverLabel);

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      {/* Precision inner dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{
          opacity: visible && !hasLabel ? 1 : 0,
          scale: isInteractive ? 0.6 : 1,
        }}
        transition={{ duration: 0.18 }}
        className="fixed -left-1 -top-1 h-2 w-2 rounded-full bg-gold shadow-[0_0_12px_rgba(198,167,107,0.9)]"
      />

      {/* Smooth trailing aperture ring / magnetic label pill */}
      <motion.div
        style={{ x, y }}
        animate={{
          opacity: visible ? 1 : 0,
          width: hasLabel ? 76 : isInteractive ? 46 : 30,
          height: hasLabel ? 76 : isInteractive ? 46 : 30,
          backgroundColor: hasLabel
            ? 'rgba(198, 167, 107, 0.96)'
            : isInteractive
              ? 'rgba(198, 167, 107, 0.12)'
              : 'rgba(198, 167, 107, 0)',
          borderColor: hasLabel
            ? 'rgba(198, 167, 107, 1)'
            : isInteractive
              ? 'rgba(198, 167, 107, 0.85)'
              : 'rgba(255, 255, 255, 0.35)',
        }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="fixed flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur-[2px]"
      >
        {hasLabel && (
          <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-obsidian">
            {hoverLabel}
          </span>
        )}
      </motion.div>
    </div>
  );
}
