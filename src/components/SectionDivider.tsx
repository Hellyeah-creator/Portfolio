import { motion } from 'framer-motion';

export function SectionDivider({ className = '' }: { className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.4 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: '0% 50%' }}
      className={`h-px w-full bg-hairline ${className}`}
    />
  );
}
