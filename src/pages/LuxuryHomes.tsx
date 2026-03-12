import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, X, Search, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { Button } from '../components/Button';
import { PropertyCard } from '../components/PropertyCard';
import { PROPERTIES, CITIES } from '../data/mockData';
import { PropertyType } from '../types';

const LuxuryHomes = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [openSections, setOpenSections] = useState<string[]>(['city']);
  
  // Filter States
  const [selectedCity, setSelectedCity] = useState(searchParams.get('city') || '');
  const [selectedType, setSelectedType] = useState(searchParams.get('type') || '');
  const [selectedBudget, setSelectedBudget] = useState(searchParams.get('budget') || '');
  const [selectedBeds, setSelectedBeds] = useState('');
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  useEffect(() => {
    setSelectedCity(searchParams.get('city') || '');
    setSelectedType(searchParams.get('type') || '');
    setSelectedBudget(searchParams.get('budget') || '');
  }, [searchParams]);

  const propertyTypes: PropertyType[] = [
    'Luxury Apartment', 'Penthouse', 'Luxury Villa', 'Beach House', 'Farmhouse', 'Luxury Bungalow'
  ];

  const amenities = [
    'Private Pool', 'Home Theatre', 'Smart Home System', 'Private Garden', 'Sea View', 'Terrace Lounge'
  ];

  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter(p => {
      const cityMatch = !selectedCity || p.city === selectedCity;
      const typeMatch = !selectedType || p.type === selectedType;
      
      let budgetMatch = true;
      if (selectedBudget === '2-5') budgetMatch = p.price >= 20000000 && p.price <= 50000000;
      else if (selectedBudget === '5-10') budgetMatch = p.price > 50000000 && p.price <= 100000000;
      else if (selectedBudget === '10-25') budgetMatch = p.price > 100000000 && p.price <= 250000000;
      else if (selectedBudget === '25+') budgetMatch = p.price > 250000000;

      const bedsMatch = !selectedBeds || (selectedBeds === '6+' ? p.bedrooms >= 6 : p.bedrooms === parseInt(selectedBeds));
      const amenitiesMatch = selectedAmenities.length === 0 || selectedAmenities.every(a => p.amenities.includes(a));

      return cityMatch && typeMatch && budgetMatch && bedsMatch && amenitiesMatch;
    });
  }, [selectedCity, selectedType, selectedBudget, selectedBeds, selectedAmenities]);

  const handleReset = () => {
    setSelectedCity('');
    setSelectedType('');
    setSelectedBudget('');
    setSelectedBeds('');
    setSelectedAmenities([]);
    setSearchParams({});
  };

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities(prev => 
      prev.includes(amenity) ? prev.filter(a => a !== amenity) : [...prev, amenity]
    );
  };

  const toggleSection = (section: string) => {
    setOpenSections(prev => 
      prev.includes(section) ? prev.filter(s => s !== section) : [...prev, section]
    );
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-luxury-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-white font-serif text-4xl md:text-5xl font-bold mb-4">Luxury Homes in India</h1>
            <p className="text-zinc-400">Showing {filteredProperties.length} exclusive properties</p>
          </div>
          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setIsFilterOpen(true)}
              className="md:hidden"
            >
              <Filter size={18} /> Filters
            </Button>
            <div className="hidden md:flex items-center gap-4">
              <select 
                className="bg-luxury-dark border border-white/10 text-white text-sm rounded-full px-6 py-2 outline-none focus:border-gold-500 transition-colors appearance-none cursor-pointer"
                onChange={(e) => {
                  // Sorting logic could go here
                }}
              >
                <option>Sort By: Newest</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Area: Largest</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex gap-10">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-32 flex flex-col gap-8">
              <div>
                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                  <SlidersHorizontal size={18} className="text-gold-500" />
                  Filters
                </h3>
                <Button variant="ghost" size="sm" onClick={handleReset} className="text-zinc-500 text-xs p-0 h-auto hover:text-gold-500">
                  Reset All
                </Button>
              </div>

              {/* City Filter */}
              <div>
                <label className="text-zinc-500 text-xs uppercase tracking-widest mb-3 block">City</label>
                <select 
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full bg-luxury-dark border border-white/10 text-white rounded-xl px-4 py-3 outline-none focus:border-gold-500 transition-colors"
                >
                  <option value="">All Cities</option>
                  {CITIES.map(city => (
                    <option key={city.id} value={city.name}>{city.name}</option>
                  ))}
                </select>
              </div>

              {/* Property Type Filter */}
              <div>
                <label className="text-zinc-500 text-xs uppercase tracking-widest mb-3 block">Property Type</label>
                <div className="flex flex-col gap-2">
                  {propertyTypes.map(type => (
                    <label key={type} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="radio" 
                        name="type"
                        checked={selectedType === type}
                        onChange={() => setSelectedType(type)}
                        className="hidden"
                      />
                      <div className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${
                        selectedType === type ? 'bg-gold-500 border-gold-500' : 'border-white/20 group-hover:border-gold-500/50'
                      }`}>
                        {selectedType === type && <div className="w-2 h-2 bg-black rounded-full" />}
                      </div>
                      <span className={`text-sm transition-colors ${selectedType === type ? 'text-gold-500' : 'text-zinc-400 group-hover:text-white'}`}>
                        {type}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div>
                <label className="text-zinc-500 text-xs uppercase tracking-widest mb-3 block">Price Range</label>
                <select 
                  value={selectedBudget}
                  onChange={(e) => setSelectedBudget(e.target.value)}
                  className="w-full bg-luxury-dark border border-white/10 text-white rounded-xl px-4 py-3 outline-none focus:border-gold-500 transition-colors"
                >
                  <option value="">Any Budget</option>
                  <option value="2-5">₹2Cr – ₹5Cr</option>
                  <option value="5-10">₹5Cr – ₹10Cr</option>
                  <option value="10-25">₹10Cr – ₹25Cr</option>
                  <option value="25+">₹25Cr+</option>
                </select>
              </div>

              {/* Bedrooms Filter */}
              <div>
                <label className="text-zinc-500 text-xs uppercase tracking-widest mb-3 block">Bedrooms</label>
                <div className="grid grid-cols-4 gap-2">
                  {['3', '4', '5', '6+'].map(bed => (
                    <button
                      key={bed}
                      onClick={() => setSelectedBeds(bed === selectedBeds ? '' : bed)}
                      className={`h-10 rounded-lg border text-xs font-bold transition-all ${
                        selectedBeds === bed 
                          ? 'bg-gold-500 border-gold-500 text-black' 
                          : 'border-white/10 text-zinc-400 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {bed}
                    </button>
                  ))}
                </div>
              </div>

              {/* Amenities Filter */}
              <div>
                <label className="text-zinc-500 text-xs uppercase tracking-widest mb-3 block">Luxury Amenities</label>
                <div className="flex flex-wrap gap-2">
                  {amenities.map(amenity => (
                    <button
                      key={amenity}
                      onClick={() => toggleAmenity(amenity)}
                      className={`px-3 py-1.5 rounded-full border text-[10px] uppercase tracking-wider transition-all ${
                        selectedAmenities.includes(amenity)
                          ? 'bg-gold-500/10 border-gold-500 text-gold-500'
                          : 'border-white/10 text-zinc-500 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {amenity}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Property Grid */}
          <div className="flex-1">
            {filteredProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center text-zinc-600 mb-6">
                  <Search size={40} />
                </div>
                <h3 className="text-white text-2xl font-serif font-bold mb-2">No Properties Found</h3>
                <p className="text-zinc-500 mb-8">Try adjusting your filters to find more exclusive homes.</p>
                <Button variant="gold" onClick={handleReset}>Reset All Filters</Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Modal */}
      <AnimatePresence>
        {isFilterOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterOpen(false)}
              className="fixed inset-0 bg-black/80 z-[60] backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed top-0 right-0 h-full w-full max-w-sm bg-luxury-dark z-[70] p-8 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-white text-2xl font-serif font-bold">Filters</h2>
                <button onClick={() => setIsFilterOpen(false)} className="text-white">
                  <X size={24} />
                </button>
              </div>
              
              <div className="flex flex-col gap-4">
                {/* City Section */}
                <div className="border-b border-white/5 pb-4">
                  <button 
                    onClick={() => toggleSection('city')}
                    className="w-full flex items-center justify-between text-zinc-500 text-xs uppercase tracking-widest mb-2"
                  >
                    City
                    <ChevronDown size={14} className={`transition-transform duration-300 ${openSections.includes('city') ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {openSections.includes('city') && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <select 
                          value={selectedCity}
                          onChange={(e) => setSelectedCity(e.target.value)}
                          className="w-full bg-luxury-black border border-white/10 text-white rounded-xl px-4 py-3 outline-none mt-2"
                        >
                          <option value="">All Cities</option>
                          {CITIES.map(city => (
                            <option key={city.id} value={city.name}>{city.name}</option>
                          ))}
                        </select>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Property Type Section */}
                <div className="border-b border-white/5 pb-4">
                  <button 
                    onClick={() => toggleSection('type')}
                    className="w-full flex items-center justify-between text-zinc-500 text-xs uppercase tracking-widest mb-2"
                  >
                    Property Type
                    <ChevronDown size={14} className={`transition-transform duration-300 ${openSections.includes('type') ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {openSections.includes('type') && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-2 gap-2 mt-2">
                          {propertyTypes.map(type => (
                            <button
                              key={type}
                              onClick={() => setSelectedType(type === selectedType ? '' : type)}
                              className={`px-4 py-2 rounded-lg border text-[10px] transition-all ${
                                selectedType === type 
                                  ? 'bg-gold-500 border-gold-500 text-black' 
                                  : 'border-white/10 text-zinc-400'
                              }`}
                            >
                              {type}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Price Range Section */}
                <div className="border-b border-white/5 pb-4">
                  <button 
                    onClick={() => toggleSection('price')}
                    className="w-full flex items-center justify-between text-zinc-500 text-xs uppercase tracking-widest mb-2"
                  >
                    Price Range
                    <ChevronDown size={14} className={`transition-transform duration-300 ${openSections.includes('price') ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {openSections.includes('price') && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <select 
                          value={selectedBudget}
                          onChange={(e) => setSelectedBudget(e.target.value)}
                          className="w-full bg-luxury-black border border-white/10 text-white rounded-xl px-4 py-3 outline-none mt-2"
                        >
                          <option value="">Any Budget</option>
                          <option value="2-5">₹2Cr – ₹5Cr</option>
                          <option value="5-10">₹5Cr – ₹10Cr</option>
                          <option value="10-25">₹10Cr – ₹25Cr</option>
                          <option value="25+">₹25Cr+</option>
                        </select>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Bedrooms Section */}
                <div className="border-b border-white/5 pb-4">
                  <button 
                    onClick={() => toggleSection('beds')}
                    className="w-full flex items-center justify-between text-zinc-500 text-xs uppercase tracking-widest mb-2"
                  >
                    Bedrooms
                    <ChevronDown size={14} className={`transition-transform duration-300 ${openSections.includes('beds') ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {openSections.includes('beds') && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-4 gap-2 mt-2">
                          {['3', '4', '5', '6+'].map(bed => (
                            <button
                              key={bed}
                              onClick={() => setSelectedBeds(bed === selectedBeds ? '' : bed)}
                              className={`h-10 rounded-lg border text-xs font-bold transition-all ${
                                selectedBeds === bed 
                                  ? 'bg-gold-500 border-gold-500 text-black' 
                                  : 'border-white/10 text-zinc-400'
                              }`}
                            >
                              {bed}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Amenities Section */}
                <div className="border-b border-white/5 pb-4">
                  <button 
                    onClick={() => toggleSection('amenities')}
                    className="w-full flex items-center justify-between text-zinc-500 text-xs uppercase tracking-widest mb-2"
                  >
                    Amenities
                    <ChevronDown size={14} className={`transition-transform duration-300 ${openSections.includes('amenities') ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {openSections.includes('amenities') && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-wrap gap-2 mt-2">
                          {amenities.map(amenity => (
                            <button
                              key={amenity}
                              onClick={() => toggleAmenity(amenity)}
                              className={`px-3 py-1.5 rounded-full border text-[10px] uppercase tracking-wider transition-all ${
                                selectedAmenities.includes(amenity)
                                  ? 'bg-gold-500/10 border-gold-500 text-gold-500'
                                  : 'border-white/10 text-zinc-500'
                              }`}
                            >
                              {amenity}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="pt-8 mt-auto flex gap-4">
                  <Button variant="outline" className="flex-1" onClick={handleReset}>Reset</Button>
                  <Button variant="gold" className="flex-1" onClick={() => setIsFilterOpen(false)}>Apply</Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LuxuryHomes;
