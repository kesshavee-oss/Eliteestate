import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { MapPin, BedDouble, Bath, Maximize, Heart, ShieldCheck } from 'lucide-react';
import { Property } from '../types';
import { Button } from './Button';

interface PropertyCardProps {
  property: Property;
  isSaved?: boolean;
  onToggleSave?: (id: string) => void;
}

export const PropertyCard = ({ property, isSaved, onToggleSave }: PropertyCardProps) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-luxury-dark rounded-2xl overflow-hidden border border-white/5 hover:border-gold-500/30 transition-all duration-500"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={property.images[0]} 
          alt={property.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
          onError={handleImageError}
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
        
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-gold-500 text-black text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
            {property.type}
          </span>
          {property.verified && (
            <span className="bg-white/90 backdrop-blur-md text-black text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1">
              <ShieldCheck size={10} className="text-green-600" />
              Verified
            </span>
          )}
        </div>

        <button 
          onClick={(e) => {
            e.preventDefault();
            onToggleSave?.(property.id);
          }}
          className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md border transition-all duration-300 ${
            isSaved ? 'bg-gold-500 border-gold-500 text-black' : 'bg-black/20 border-white/20 text-white hover:bg-white/10'
          }`}
        >
          <Heart size={18} fill={isSaved ? 'currentColor' : 'none'} />
        </button>

        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-gold-500 font-serif text-xl font-bold">{property.priceFormatted}</p>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-white font-serif text-lg font-bold leading-tight group-hover:text-gold-500 transition-colors">
            {property.name}
          </h3>
        </div>
        
        <div className="flex items-center gap-1 text-zinc-400 text-sm mb-4">
          <MapPin size={14} className="text-gold-500" />
          <span>{property.location}, {property.city}</span>
        </div>

        <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/5 mb-6">
          <div className="flex flex-col items-center gap-1">
            <BedDouble size={16} className="text-gold-500" />
            <span className="text-xs text-zinc-400">{property.bedrooms} BHK</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Bath size={16} className="text-gold-500" />
            <span className="text-xs text-zinc-400">{property.bathrooms} Bath</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Maximize size={16} className="text-gold-500" />
            <span className="text-xs text-zinc-400">{property.area} sqft</span>
          </div>
        </div>

        <div className="flex gap-2">
          <Link to={`/property/${property.id}`} className="flex-1">
            <Button variant="outline" size="sm" className="w-full text-xs py-2">
              View Details
            </Button>
          </Link>
          <Link to={`/contact?property=${property.id}`} className="flex-1">
            <Button variant="gold" size="sm" className="w-full text-xs py-2">
              Contact Agent
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
