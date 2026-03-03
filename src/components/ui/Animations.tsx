import { motion, HTMLMotionProps } from 'motion/react';
import { ReactNode, FC } from 'react';

interface SectionProps extends HTMLMotionProps<"section"> {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export const Section = ({ children, className = "", delay = 0, ...props }: SectionProps) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className={`py-20 px-6 md:px-12 lg:px-24 ${className}`}
      {...props}
    >
      {children}
    </motion.section>
  );
};

export const FadeIn: FC<{ children: ReactNode, delay?: number, className?: string }> = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);
