import { motion } from 'framer-motion';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface KineticHeadingProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2';
  delay?: number;
}

export function KineticHeading({
  text,
  className = '',
  as = 'h1',
  delay = 0.05,
}: KineticHeadingProps) {
  const words = text.split(' ');
  const Tag = as;

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom pb-[0.06em] pr-[0.26em] last:pr-0"
          aria-hidden="true"
        >
          <motion.span
            className="inline-block"
            initial={{ y: '108%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              duration: 0.65,
              delay: delay + index * 0.045,
              ease: EDITORIAL_EASE,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
