import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Collection } from '../types';

interface CollectionCardProps {
  collection: Collection;
}

export const CollectionCard = ({ collection }: CollectionCardProps) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1000';
  };

  return (
    <Link to={`/collections/${collection.id}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        whileHover={{ y: -5 }}
        viewport={{ once: true }}
        className="group relative h-80 rounded-2xl overflow-hidden"
      >
        <img 
          src={collection.image} 
          alt={collection.name}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
          onError={handleImageError}
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
        <div className="absolute inset-0 p-8 flex flex-col justify-end">
          <h3 className="text-white font-serif text-2xl font-bold mb-2">{collection.name}</h3>
          <p className="text-zinc-300 text-sm max-w-xs opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
            {collection.description}
          </p>
        </div>
      </motion.div>
    </Link>
  );
};
