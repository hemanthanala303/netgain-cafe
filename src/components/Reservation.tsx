import { Section, FadeIn } from './ui/Animations';
import { Button } from './ui/Button';
import { motion } from 'motion/react';

export default function Reservation() {
  return (
    <Section id="reservation" className="bg-gradient-to-t from-cafe-pink/10 to-white">
      <div className="max-w-5xl mx-auto bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row">
        {/* Image Side */}
        <div className="lg:w-1/2 relative min-h-[300px] lg:min-h-full">
          <img 
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop" 
            alt="Reservation" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 flex items-center justify-center text-center p-8">
            <div>
              <h3 className="font-serif text-4xl font-bold text-white mb-2">Book a Table</h3>
              <p className="text-white/90">Reserve your spot in paradise.</p>
            </div>
          </div>
        </div>

        {/* Form Side */}
        <div className="lg:w-1/2 p-8 md:p-12">
          <FadeIn>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600 uppercase tracking-wide">Date</label>
                  <input 
                    type="date" 
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-cafe-pink focus:ring-2 focus:ring-cafe-pink/20 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600 uppercase tracking-wide">Time</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-cafe-pink focus:ring-2 focus:ring-cafe-pink/20 outline-none transition-all">
                    <option>09:00 AM</option>
                    <option>10:00 AM</option>
                    <option>11:00 AM</option>
                    <option>12:00 PM</option>
                    <option>01:00 PM</option>
                    <option>02:00 PM</option>
                    <option>03:00 PM</option>
                    <option>04:00 PM</option>
                    <option>05:00 PM</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600 uppercase tracking-wide">Guests</label>
                <select className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-cafe-pink focus:ring-2 focus:ring-cafe-pink/20 outline-none transition-all">
                  <option>1 Person</option>
                  <option>2 People</option>
                  <option>3 People</option>
                  <option>4 People</option>
                  <option>5+ People</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600 uppercase tracking-wide">Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-cafe-pink focus:ring-2 focus:ring-cafe-pink/20 outline-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600 uppercase tracking-wide">Email</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-cafe-pink focus:ring-2 focus:ring-cafe-pink/20 outline-none transition-all"
                />
              </div>

              <Button className="w-full mt-4" size="lg">
                Confirm Reservation
              </Button>
            </form>
          </FadeIn>
        </div>
      </div>
    </Section>
  );
}
