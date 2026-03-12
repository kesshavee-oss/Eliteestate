import React from 'react';
import { motion } from 'motion/react';
import { CityCard } from '../components/CityCard';
import { CITIES } from '../data/mockData';

const Cities = () => {
  return (
    <div className="pt-32 pb-24 bg-luxury-black min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold-500 text-sm uppercase tracking-[0.3em] font-medium mb-4 block">Prime Locations</span>
          <h1 className="text-white font-serif text-5xl md:text-6xl font-bold mb-6">Explore Luxury Cities</h1>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
            From the bustling financial hubs to serene coastal retreats, discover India's most prestigious real estate destinations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {CITIES.map((city, index) => (
            <motion.div
              key={city.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <CityCard city={city} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Cities;
