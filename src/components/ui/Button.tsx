import { ReactNode } from 'react';
import { motion, HTMLMotionProps } from 'motion/react';

interface ButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode;
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = ({ children, variant = 'primary', size = 'md', className = '', ...props }: ButtonProps) => {
  const baseStyles = "rounded-full font-medium transition-all duration-300 ease-out flex items-center justify-center gap-2 cursor-pointer";
  
  const variants = {
    primary: "bg-cafe-charcoal text-white hover:bg-cafe-gold hover:text-white shadow-lg hover:shadow-xl hover:-translate-y-1",
    outline: "border-2 border-cafe-charcoal text-cafe-charcoal hover:bg-cafe-charcoal hover:text-white hover:-translate-y-1",
    ghost: "text-cafe-charcoal hover:text-cafe-gold hover:bg-cafe-pink/10",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-8 py-3 text-base",
    lg: "px-10 py-4 text-lg",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};
