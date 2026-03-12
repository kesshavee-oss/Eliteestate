import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CollectionCard } from '../components/CollectionCard';
import { PropertyCard } from '../components/PropertyCard';
import { COLLECTIONS, PROPERTIES } from '../data/mockData';
import { Button } from '../components/Button';

const Collections = () => {
  const { id } = useParams<{ id: string }>();

  const activeCollection = useMemo(() => {
    return COLLECTIONS.find(c => c.id === id);
  }, [id]);

  const collectionProperties = useMemo(() => {
    if (!activeCollection) return [];
    return PROPERTIES.filter(activeCollection.filter).slice(0, 12);
  }, [activeCollection]);

  if (id && activeCollection) {
    return (
      <div className="pt-32 pb-24 bg-luxury-black min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <Link to="/collections" className="text-gold-500 text-sm uppercase tracking-widest hover:text-white transition-colors mb-4 inline-block">
              ← Back to Collections
            </Link>
            <h1 className="text-white font-serif text-5xl md:text-6xl font-bold mb-4">{activeCollection.name}</h1>
            <p className="text-zinc-400 text-lg max-w-2xl">{activeCollection.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collectionProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          {collectionProperties.length === 0 && (
            <div className="text-center py-20">
              <p className="text-zinc-500">No properties found in this collection currently.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-luxury-black min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold-500 text-sm uppercase tracking-[0.3em] font-medium mb-4 block">Curated Excellence</span>
          <h1 className="text-white font-serif text-5xl md:text-6xl font-bold mb-6">Luxury Collections</h1>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
            Hand-picked selections of India's most unique and prestigious architectural masterpieces.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {COLLECTIONS.map((collection) => (
            <CollectionCard key={collection.id} collection={collection} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Collections;
