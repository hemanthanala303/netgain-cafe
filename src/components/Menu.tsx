import { Section, FadeIn } from './ui/Animations';
import { motion } from 'motion/react';
import { useState } from 'react';

const MENU_ITEMS = [
  {
    category: 'Coffee',
    items: [
      { name: 'Rose Latte', description: 'Espresso infused with rose water and steamed milk', price: '$6.50', image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1000&auto=format&fit=crop' },
      { name: 'Honey Lavender Brew', description: 'Cold brew with a hint of lavender and honey foam', price: '$7.00', image: 'https://images.unsplash.com/photo-1512568400610-62da28bc8a13?q=80&w=1000&auto=format&fit=crop' },
      { name: 'Golden Turmeric Latte', description: 'Healing turmeric blend with almond milk', price: '$6.00', image: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?q=80&w=1000&auto=format&fit=crop' },
      { name: 'Classic Cappuccino', description: 'Rich espresso with perfectly textured foam', price: '$5.50', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=1000&auto=format&fit=crop' },
    ]
  },
  {
    category: 'Desserts',
    items: [
      { name: 'Strawberry Chiffon', description: 'Light and airy cake with fresh strawberries', price: '$8.50', image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=1000&auto=format&fit=crop' },
      { name: 'Matcha Tiramisu', description: 'Japanese twist on the Italian classic', price: '$9.00', image: 'https://images.unsplash.com/photo-1563729768-6af7c46d66c1?q=80&w=1000&auto=format&fit=crop' },
      { name: 'Macaron Assortment', description: 'Box of 5 seasonal flavors', price: '$12.00', image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?q=80&w=1000&auto=format&fit=crop' },
      { name: 'Lemon Tart', description: 'Zesty lemon curd in a buttery crust', price: '$7.50', image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?q=80&w=1000&auto=format&fit=crop' },
    ]
  },
  {
    category: 'Beverages',
    items: [
      { name: 'Sakura Tea', description: 'Flowering cherry blossom tea', price: '$5.00', image: 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?q=80&w=1000&auto=format&fit=crop' },
      { name: 'Peach Sparkling', description: 'Fresh peach soda with mint', price: '$6.00', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1000&auto=format&fit=crop' },
      { name: 'Iced Matcha', description: 'Ceremonial grade matcha with oat milk', price: '$6.50', image: 'https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?q=80&w=1000&auto=format&fit=crop' },
      { name: 'Berry Smoothie', description: 'Mixed berries, yogurt, and honey', price: '$7.50', image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?q=80&w=1000&auto=format&fit=crop' },
    ]
  }
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('Coffee');

  return (
    <Section id="menu" className="bg-gradient-to-b from-white to-cafe-pink/5">
      <div className="text-center mb-16">
        <FadeIn>
          <h3 className="text-cafe-gold font-medium tracking-widest uppercase mb-4">Discover</h3>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-cafe-charcoal mb-6">Signature Menu</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Curated with love and precision. Each item is a masterpiece of flavor and aesthetics.
          </p>
        </FadeIn>
      </div>

      {/* Category Tabs */}
      <div className="flex justify-center gap-4 mb-12 flex-wrap">
        {MENU_ITEMS.map((cat) => (
          <button
            key={cat.category}
            onClick={() => setActiveCategory(cat.category)}
            className={`px-8 py-3 rounded-full text-lg font-medium transition-all duration-300 ${
              activeCategory === cat.category
                ? 'bg-cafe-charcoal text-white shadow-lg scale-105'
                : 'bg-white text-gray-500 hover:bg-cafe-pink/20 hover:text-cafe-charcoal'
            }`}
          >
            {cat.category}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <motion.div 
        key={activeCategory}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {MENU_ITEMS.find(c => c.category === activeCategory)?.items.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group bg-white rounded-3xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
          >
            <div className="relative overflow-hidden rounded-2xl mb-4 h-48">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="px-2 pb-2">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-serif text-xl font-bold text-cafe-charcoal group-hover:text-cafe-pink transition-colors">{item.name}</h4>
                <span className="font-medium text-cafe-gold">{item.price}</span>
              </div>
              <p className="text-sm text-gray-500 line-clamp-2">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
