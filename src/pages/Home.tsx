import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, ArrowRight, Star, ShieldCheck, Award } from 'lucide-react';
import { Button } from '../components/Button';
import { PropertyCard } from '../components/PropertyCard';
import { CityCard } from '../components/CityCard';
import { CollectionCard } from '../components/CollectionCard';
import { PROPERTIES, CITIES, COLLECTIONS } from '../data/mockData';

const Home = () => {
  const navigate = useNavigate();
  const [searchCity, setSearchCity] = useState('');
  const [searchType, setSearchType] = useState('');
  const [searchBudget, setSearchBudget] = useState('');

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000';
  };

  const featuredProperties = PROPERTIES.filter(p => p.isFeatured).slice(0, 6);
  const topCities = CITIES.slice(0, 8);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchCity) params.append('city', searchCity);
    if (searchType) params.append('type', searchType);
    if (searchBudget) params.append('budget', searchBudget);
    navigate(`/homes?${params.toString()}`);
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600607687960-50ad99068775?auto=format&fit=crop&q=80&w=2000" 
            alt="Luxury Home"
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
            referrerPolicy="no-referrer"
            onError={handleImageError}
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/80" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-white font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
              Discover India's Most <br />
              <span className="text-gradient-gold italic">Exclusive</span> Luxury Homes
            </h1>
            <p className="text-zinc-300 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light tracking-wide">
              EliteEstates India brings you a curated collection of the most prestigious properties across the subcontinent.
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.form 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            onSubmit={handleSearch}
            className="glass p-2 rounded-full flex flex-col md:flex-row items-center gap-2 max-w-4xl mx-auto"
          >
            <div className="flex-1 w-full flex items-center gap-3 px-6 py-3 border-r border-white/10 md:border-r">
              <Search size={20} className="text-gold-500" />
              <select 
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                className="bg-transparent text-white w-full outline-none text-sm appearance-none cursor-pointer"
              >
                <option value="" className="bg-luxury-dark">Select City</option>
                {CITIES.map(city => (
                  <option key={city.id} value={city.name} className="bg-luxury-dark">{city.name}</option>
                ))}
              </select>
            </div>
            <div className="flex-1 w-full flex items-center gap-3 px-6 py-3 border-r border-white/10 md:border-r">
              <select 
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
                className="bg-transparent text-white w-full outline-none text-sm appearance-none cursor-pointer"
              >
                <option value="" className="bg-luxury-dark">Property Type</option>
                <option value="Luxury Apartment" className="bg-luxury-dark">Luxury Apartment</option>
                <option value="Penthouse" className="bg-luxury-dark">Penthouse</option>
                <option value="Luxury Villa" className="bg-luxury-dark">Luxury Villa</option>
                <option value="Beach House" className="bg-luxury-dark">Beach House</option>
                <option value="Farmhouse" className="bg-luxury-dark">Farmhouse</option>
                <option value="Luxury Bungalow" className="bg-luxury-dark">Luxury Bungalow</option>
              </select>
            </div>
            <div className="flex-1 w-full flex items-center gap-3 px-6 py-3">
              <select 
                value={searchBudget}
                onChange={(e) => setSearchBudget(e.target.value)}
                className="bg-transparent text-white w-full outline-none text-sm appearance-none cursor-pointer"
              >
                <option value="" className="bg-luxury-dark">Budget Range</option>
                <option value="2-5" className="bg-luxury-dark">₹2Cr – ₹5Cr</option>
                <option value="5-10" className="bg-luxury-dark">₹5Cr – ₹10Cr</option>
                <option value="10-25" className="bg-luxury-dark">₹10Cr – ₹25Cr</option>
                <option value="25+" className="bg-luxury-dark">₹25Cr+</option>
              </select>
            </div>
            <Button type="submit" variant="gold" className="w-full md:w-auto">
              Explore Luxury Homes
            </Button>
          </motion.form>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-zinc-500 text-[10px] uppercase tracking-[0.5em]">Scroll to Explore</span>
          <div className="w-[1px] h-12 bg-linear-to-b from-gold-500 to-transparent" />
        </div>
      </section>

      {/* Luxury Collections */}
      <section className="py-24 bg-luxury-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-gold-500 text-sm uppercase tracking-[0.3em] font-medium mb-4 block">Curated Excellence</span>
              <h2 className="text-white text-4xl md:text-5xl font-bold">Luxury Collections</h2>
            </div>
            <Link to="/collections">
              <Button variant="outline" size="sm">View All Collections</Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COLLECTIONS.slice(0, 3).map((collection) => (
              <CollectionCard key={collection.id} collection={collection} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cities */}
      <section className="py-24 bg-luxury-dark">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-gold-500 text-sm uppercase tracking-[0.3em] font-medium mb-4 block">Prime Locations</span>
            <h2 className="text-white text-4xl md:text-5xl font-bold mb-6">Featured Cities</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">Explore luxury real estate in India's most prestigious urban centers and serene retreats.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {topCities.map((city) => (
              <CityCard key={city.id} city={city} />
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link to="/cities">
              <Button variant="outline" size="lg">View All 20 Cities</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-luxury-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-gold-500 text-sm uppercase tracking-[0.3em] font-medium mb-4 block">Exclusive Listings</span>
              <h2 className="text-white text-4xl md:text-5xl font-bold">Featured Luxury Properties</h2>
            </div>
            <Link to="/homes">
              <Button variant="outline" size="sm">Explore All Homes</Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-luxury-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gold-500/5 blur-[120px] rounded-full" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <span className="text-gold-500 text-sm uppercase tracking-[0.3em] font-medium mb-4 block">The Elite Standard</span>
              <h2 className="text-white text-4xl md:text-5xl font-bold mb-8 leading-tight">Why Discerning Clients Choose EliteEstates</h2>
              <p className="text-zinc-400 text-lg mb-12 leading-relaxed">
                We don't just list properties; we curate lifestyles. Our team of luxury specialists provides end-to-end concierge services for India's most prestigious real estate transactions.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center text-gold-500 shrink-0">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-2">Verified Listings</h4>
                    <p className="text-zinc-500 text-sm">Every property undergoes a rigorous 50-point verification process.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center text-gold-500 shrink-0">
                    <Award size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-2">Expert Concierge</h4>
                    <p className="text-zinc-500 text-sm">Dedicated relationship managers for seamless property tours.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center text-gold-500 shrink-0">
                    <Star size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-2">Exclusive Access</h4>
                    <p className="text-zinc-500 text-sm">Access to off-market luxury listings not available elsewhere.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center text-gold-500 shrink-0">
                    <Award size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-2">Legal Assistance</h4>
                    <p className="text-zinc-500 text-sm">Comprehensive legal and financial advisory for high-value deals.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden border border-gold-500/20">
                <img 
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000" 
                  alt="Luxury Interior"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={handleImageError}
                />
              </div>
              <div className="absolute -bottom-10 -left-10 glass p-8 rounded-2xl hidden md:block">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex -space-x-4">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-luxury-dark bg-zinc-800 overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" referrerPolicy="no-referrer" />
                      </div>
                    ))}
                  </div>
                  <p className="text-white text-sm font-bold">500+ Elite Clients</p>
                </div>
                <p className="text-zinc-400 text-xs uppercase tracking-widest">Trusted by India's top industrialists</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-luxury-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative rounded-3xl overflow-hidden bg-gold-500 p-12 md:p-20 text-center">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-black font-serif text-4xl md:text-6xl font-bold mb-8">Ready to Find Your Dream Luxury Home?</h2>
              <p className="text-black/70 text-lg mb-12">Join our exclusive network and get personalized property recommendations from our luxury experts.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/homes">
                  <Button variant="primary" size="lg" className="bg-black text-white hover:bg-zinc-900 w-full sm:w-auto">
                    Explore Luxury Homes
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" size="lg" className="border-black text-black hover:bg-black/10 w-full sm:w-auto">
                    Contact an Agent
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
