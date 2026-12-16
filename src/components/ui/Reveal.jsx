import { motion } from 'motion/react';
import { entranceSpring } from '../../data/motion.js';

/**
 * Fade-and-slide entrance. By default it plays when scrolled into view;
 * pass `onMount` for above-the-fold content.
 */
export default function Reveal({ children, delay = 0, offsetY = 75, onMount = false, className }) {
  const visible = { opacity: 1, y: 0 };
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: offsetY }}
      {...(onMount ? { animate: visible } : { whileInView: visible, viewport: { once: true } })}
      transition={{ ...entranceSpring, delay }}
    >
      {children}
    </motion.div>
  );
}
