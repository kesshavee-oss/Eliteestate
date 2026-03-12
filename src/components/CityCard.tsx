import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { City } from '../types';

interface CityCardProps {
  city: City;
}

export const CityCard = ({ city }: CityCardProps) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = 'https://images.unsplash.com/photo-1570160897040-30430ef2018a?auto=format&fit=crop&q=80&w=1000';
  };

  return (
    <Link to={`/homes?city=${city.name}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        whileHover={{ y: -10 }}
        viewport={{ once: true }}
        className="group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer"
      >
        <img 
          src={city.image} 
          alt={city.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
          referrerPolicy="no-referrer"
          onError={handleImageError}
        />
        <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
        
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          <h3 className="text-white font-serif text-3xl font-bold mb-1 transform group-hover:-translate-y-2 transition-transform duration-500">
            {city.name}
          </h3>
          <p className="text-gold-500 text-sm uppercase tracking-widest mb-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
            {city.propertyCount} Luxury Homes
          </p>
          <div className="flex items-center gap-2 text-white text-xs uppercase tracking-[0.2em] font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            Explore City <ArrowRight size={14} className="text-gold-500" />
          </div>
        </div>
      </motion.div>
    </Link>
  );
};
