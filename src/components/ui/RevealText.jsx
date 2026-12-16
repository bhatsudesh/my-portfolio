import { motion } from 'motion/react';

// TODO: the per-letter stagger and duration were in Framer's JavaScript; these are estimates.
const STAGGER_SECONDS = 0.004;

const paragraphVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: STAGGER_SECONDS } },
};
const letterVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

/** Paragraph that reveals letter by letter. Screen readers get the plain sentence. */
export default function RevealText({ text, className }) {
  const words = text.split(' ');
  return (
    <motion.p
      className={className}
      variants={paragraphVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => (
          <span key={wordIndex}>
            <span className="whitespace-nowrap">
              {[...word].map((letter, letterIndex) => (
                <motion.span key={letterIndex} className="inline-block" variants={letterVariants}>
                  {letter}
                </motion.span>
              ))}
            </span>{' '}
          </span>
        ))}
      </span>
    </motion.p>
  );
}
