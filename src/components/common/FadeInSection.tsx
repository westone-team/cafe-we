import { ReactNode, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface FadeInSectionProps {
  children: ReactNode;
  className?: string;
}

const FadeInSection = ({ children, className = '' }: FadeInSectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className={`transform-gpu will-change-transform ${className}`}
      style={{ backfaceVisibility: 'hidden' }}
    >
      {children}
    </motion.div>
  );
};

export default FadeInSection;
