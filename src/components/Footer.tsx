import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="footer" className="bg-cafe-charcoal text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <h2 className="font-serif text-3xl font-bold">
              Netgain <span className="text-cafe-pink">Café</span>
            </h2>
            <p className="text-gray-400 leading-relaxed">
              A sanctuary for coffee lovers and peace seekers. Experience the divine taste of artisanal brewing.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-cafe-pink hover:text-white transition-all duration-300">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-cafe-pink hover:text-white transition-all duration-300">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-cafe-pink hover:text-white transition-all duration-300">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-xl font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><a href="#home" className="text-gray-400 hover:text-cafe-pink transition-colors">Home</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-cafe-pink transition-colors">About Us</a></li>
              <li><a href="#menu" className="text-gray-400 hover:text-cafe-pink transition-colors">Our Menu</a></li>
              <li><a href="#reservation" className="text-gray-400 hover:text-cafe-pink transition-colors">Reservation</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-xl font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="mt-1 text-cafe-pink" size={20} />
                <span>123 Heavenly Avenue,<br/>Cloud District, NY 10012</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="text-cafe-pink" size={20} />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="text-cafe-pink" size={20} />
                <span>hello@netgaincafe.com</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-serif text-xl font-bold mb-6">Opening Hours</h3>
            <ul className="space-y-4 text-gray-400">
              <li className="flex justify-between">
                <span>Mon - Fri</span>
                <span>7:00 AM - 8:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span>8:00 AM - 9:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span>8:00 AM - 6:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© 2024 Netgain Café. All rights reserved.</p>
          <p className="text-gray-500 text-sm flex items-center gap-1">
            Made with <Heart size={14} className="text-cafe-pink fill-cafe-pink" /> by Netgain
          </p>
        </div>
      </div>
    </footer>
  );
}
