import { Section, FadeIn } from './ui/Animations';
import { motion } from 'motion/react';

export default function About() {
  return (
    <Section id="about" className="bg-white relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Image Grid */}
        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            <motion.div 
              className="space-y-4 mt-12"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1000&auto=format&fit=crop" 
                alt="Coffee Art" 
                className="rounded-2xl shadow-lg w-full h-64 object-cover hover:scale-[1.02] transition-transform duration-500"
              />
              <img 
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop" 
                alt="Cozy Corner" 
                className="rounded-2xl shadow-lg w-full h-48 object-cover hover:scale-[1.02] transition-transform duration-500"
              />
            </motion.div>
            <motion.div 
              className="space-y-4"
              initial={{ y: -50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1000&auto=format&fit=crop" 
                alt="Barista" 
                className="rounded-2xl shadow-lg w-full h-48 object-cover hover:scale-[1.02] transition-transform duration-500"
              />
              <img 
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1000&auto=format&fit=crop" 
                alt="Pastries" 
                className="rounded-2xl shadow-lg w-full h-64 object-cover hover:scale-[1.02] transition-transform duration-500"
              />
            </motion.div>
          </div>
          
          {/* Decorative Circle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-cafe-pink/10 rounded-full blur-3xl -z-10" />
        </div>

        {/* Text Content */}
        <div className="lg:pl-10">
          <FadeIn>
            <h3 className="text-cafe-gold font-medium tracking-widest uppercase mb-4">Our Story</h3>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-cafe-charcoal mb-6 leading-tight">
              Brewing Moments of <br/>
              <span className="text-cafe-pink italic">Pure Bliss</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Founded in 2024, Netgain Café was born from a simple desire: to create a sanctuary where time slows down. We believe that coffee isn't just a beverage—it's a ritual, a comfort, and a connector.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Our beans are ethically sourced from the finest growers, roasted to perfection, and brewed with passion. Paired with our artisanal pastries and a heavenly atmosphere, every visit becomes a cherished memory.
            </p>
            
            <div className="flex gap-8 border-t border-gray-100 pt-8">
              <div>
                <h4 className="font-serif text-3xl font-bold text-cafe-charcoal">15+</h4>
                <p className="text-sm text-gray-500 uppercase tracking-wide mt-1">Coffee Blends</p>
              </div>
              <div>
                <h4 className="font-serif text-3xl font-bold text-cafe-charcoal">20+</h4>
                <p className="text-sm text-gray-500 uppercase tracking-wide mt-1">Pastry Varieties</p>
              </div>
              <div>
                <h4 className="font-serif text-3xl font-bold text-cafe-charcoal">1k+</h4>
                <p className="text-sm text-gray-500 uppercase tracking-wide mt-1">Happy Customers</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </Section>
  );
}
