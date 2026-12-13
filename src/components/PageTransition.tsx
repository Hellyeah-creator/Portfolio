import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

const STUDIO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: STUDIO_EASE }}
    >
      {children}
    </motion.div>
  );
}
