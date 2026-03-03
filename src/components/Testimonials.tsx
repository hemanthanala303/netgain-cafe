import { Section, FadeIn } from './ui/Animations';
import { Star } from 'lucide-react';
import { motion } from 'motion/react';

const TESTIMONIALS = [
  {
    name: "Sarah Jenkins",
    role: "Food Blogger",
    text: "The most instagrammable café I've ever visited. The Rose Latte is simply divine!",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
  },
  {
    name: "Michael Chen",
    role: "Digital Nomad",
    text: "Perfect ambiance for work. Fast wifi, great coffee, and the staff is incredibly friendly.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
  },
  {
    name: "Emma Watson",
    role: "Designer",
    text: "The interior design is breathtaking. It feels like a little slice of heaven in the city.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop"
  }
];

export default function Testimonials() {
  return (
    <Section className="bg-cafe-pink/10">
      <div className="text-center mb-16">
        <FadeIn>
          <h3 className="text-cafe-gold font-medium tracking-widest uppercase mb-4">Testimonials</h3>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-cafe-charcoal">Loved by Many</h2>
        </FadeIn>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {TESTIMONIALS.map((testimonial, index) => (
          <FadeIn key={index} delay={index * 0.2} className="h-full">
            <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col items-center text-center group">
              <div className="w-20 h-20 rounded-full overflow-hidden mb-6 border-4 border-cafe-pink/20 group-hover:border-cafe-pink transition-colors">
                <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex gap-1 text-cafe-gold mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-600 italic mb-6 flex-grow">"{testimonial.text}"</p>
              <div>
                <h4 className="font-serif text-lg font-bold text-cafe-charcoal">{testimonial.name}</h4>
                <p className="text-sm text-gray-400 uppercase tracking-wide">{testimonial.role}</p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
