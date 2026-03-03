import { Section, FadeIn } from './ui/Animations';
import { motion } from 'motion/react';

const IMAGES = [
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1000&auto=format&fit=crop"
];

export default function Gallery() {
  return (
    <Section id="gallery" className="bg-white">
      <div className="text-center mb-16">
        <FadeIn>
          <h3 className="text-cafe-gold font-medium tracking-widest uppercase mb-4">Gallery</h3>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-cafe-charcoal">Moments Captured</h2>
        </FadeIn>
      </div>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {IMAGES.map((src, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative group overflow-hidden rounded-2xl break-inside-avoid"
          >
            <img 
              src={src} 
              alt={`Gallery ${index}`} 
              className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-white font-serif text-xl italic">View</span>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
