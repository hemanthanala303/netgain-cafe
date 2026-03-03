import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="relative h-[80vh] overflow-hidden flex items-center justify-center">
      {/* Parallax Background */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1507133750069-69d3cdad863a?q=80&w=2070&auto=format&fit=crop" 
          alt="Atmosphere" 
          className="w-full h-[120%] object-cover"
        />
      </motion.div>

      {/* Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-20 text-center px-6 max-w-4xl"
      >
        <span className="block text-white/80 text-lg tracking-[0.3em] uppercase mb-6">The Experience</span>
        <h2 className="font-serif text-5xl md:text-7xl text-white font-bold leading-tight mb-8">
          "A symphony of taste <br /> in every sip."
        </h2>
        <p className="text-white/90 text-xl font-light max-w-2xl mx-auto">
          Immerse yourself in an ambiance designed to inspire, relax, and rejuvenate your senses.
        </p>
      </motion.div>
    </section>
  );
}
