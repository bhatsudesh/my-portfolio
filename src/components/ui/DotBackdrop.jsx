import { motion } from 'motion/react';
import { config } from '../../data/config.js';

/** Dotted background with soft edges that is uncovered by a sliding panel. */
export default function DotBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]" aria-hidden="true">
      <div
        className="absolute inset-0 bg-center bg-repeat [background-size:24px_auto]"
        style={{ backgroundImage: `url("${config.dotPatternUrl}")` }}
      />
      {/* Edges fade top/bottom on phones and left/right on wider screens. */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#111_2%,transparent_12%,transparent_88%,#111_97%)] tablet:bg-[linear-gradient(90deg,#111_1%,transparent_12%,transparent_88%,#111_99%)]" />
      {/* TODO: the original animated this "Transition Frame" from JavaScript; direction and timing are estimates. */}
      <motion.div
        className="absolute inset-0 bg-page"
        initial={{ y: '0%' }}
        whileInView={{ y: '101%' }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.44, 0, 0.56, 1] }}
      />
    </div>
  );
}
