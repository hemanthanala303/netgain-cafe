import { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { Menu, X, Coffee } from 'lucide-react';
import { Button } from './ui/Button';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#footer' },
  ];

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' 
          : 'bg-transparent py-6'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <div className="bg-cafe-pink/20 p-2 rounded-full group-hover:bg-cafe-pink/40 transition-colors">
            <Coffee className="w-6 h-6 text-cafe-charcoal" />
          </div>
          <span className="font-serif text-2xl font-bold tracking-tight text-cafe-charcoal">
            Netgain <span className="text-cafe-gold">Café</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-cafe-charcoal/80 hover:text-cafe-gold transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cafe-gold transition-all group-hover:w-full" />
            </a>
          ))}
          <Button variant="primary" size="sm" onClick={() => document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' })}>
            Book a Table
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 text-cafe-charcoal"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ 
          height: isMobileMenuOpen ? 'auto' : 0,
          opacity: isMobileMenuOpen ? 1 : 0
        }}
        className="md:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-t border-gray-100"
      >
        <div className="flex flex-col p-6 gap-4 items-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-medium text-cafe-charcoal hover:text-cafe-gold"
            >
              {link.name}
            </a>
          ))}
          <Button className="w-full mt-4" onClick={() => {
            setIsMobileMenuOpen(false);
            document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' });
          }}>
            Book a Table
          </Button>
        </div>
      </motion.div>
    </motion.nav>
  );
}
