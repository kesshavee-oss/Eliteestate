import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, BedDouble, Bath, Maximize, Heart, Share2, 
  ChevronLeft, ChevronRight, CheckCircle2, Calendar, 
  MessageSquare, Phone, Mail, User, Info, X
} from 'lucide-react';
import { Button } from '../components/Button';
import { PROPERTIES } from '../data/mockData';
import { Property } from '../types';

const PropertyDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [property, setProperty] = useState<Property | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [showTourForm, setShowTourForm] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000';
  };

  useEffect(() => {
    const found = PROPERTIES.find(p => p.id === id);
    if (found) setProperty(found);
    window.scrollTo(0, 0);
  }, [id]);

  if (!property) return null;

  const nextImage = () => setActiveImage((prev) => (prev + 1) % property.images.length);
  const prevImage = () => setActiveImage((prev) => (prev - 1 + property.images.length) % property.images.length);

  const handleTourSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setShowTourForm(false);
      setFormSubmitted(false);
    }, 3000);
  };

  return (
    <div className="pt-24 pb-24 bg-luxury-black min-h-screen">
      {/* Image Gallery Slider */}
      <section className="relative h-[60vh] md:h-[80vh] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeImage}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8 }}
            src={property.images[activeImage]}
            alt={property.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            onError={handleImageError}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-black/40" />
        
        <div className="absolute inset-0 flex items-center justify-between px-6">
          <button onClick={prevImage} className="w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:bg-white/20 transition-all">
            <ChevronLeft size={24} />
          </button>
          <button onClick={nextImage} className="w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:bg-white/20 transition-all">
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {property.images.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveImage(i)}
              className={`h-1 rounded-full transition-all ${
                activeImage === i ? 'w-8 bg-gold-500' : 'w-4 bg-white/30'
              }`}
            />
          ))}
        </div>

        <div className="absolute top-8 right-8 flex gap-4">
          <button className="w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:text-gold-500 transition-all">
            <Share2 size={20} />
          </button>
          <button 
            onClick={() => setIsSaved(!isSaved)}
            className={`w-12 h-12 rounded-full glass flex items-center justify-center transition-all ${
              isSaved ? 'text-gold-500' : 'text-white hover:text-gold-500'
            }`}
          >
            <Heart size={20} fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="bg-gold-500/10 text-gold-500 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-gold-500/20">
                {property.type}
              </span>
              <span className="text-zinc-500 flex items-center gap-1 text-sm">
                <MapPin size={14} className="text-gold-500" />
                {property.location}, {property.city}
              </span>
            </div>

            <h1 className="text-white font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
              {property.name}
            </h1>
            
            <p className="text-gold-500 font-serif text-3xl font-bold mb-10">
              {property.priceFormatted}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-white/5 mb-12">
              <div className="flex flex-col gap-1">
                <span className="text-zinc-500 text-xs uppercase tracking-widest">Bedrooms</span>
                <div className="flex items-center gap-2 text-white">
                  <BedDouble size={20} className="text-gold-500" />
                  <span className="text-lg font-bold">{property.bedrooms} BHK</span>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-zinc-500 text-xs uppercase tracking-widest">Bathrooms</span>
                <div className="flex items-center gap-2 text-white">
                  <Bath size={20} className="text-gold-500" />
                  <span className="text-lg font-bold">{property.bathrooms} Bath</span>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-zinc-500 text-xs uppercase tracking-widest">Total Area</span>
                <div className="flex items-center gap-2 text-white">
                  <Maximize size={20} className="text-gold-500" />
                  <span className="text-lg font-bold">{property.area} sqft</span>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-zinc-500 text-xs uppercase tracking-widest">Status</span>
                <div className="flex items-center gap-2 text-white">
                  <CheckCircle2 size={20} className="text-gold-500" />
                  <span className="text-lg font-bold">Ready</span>
                </div>
              </div>
            </div>

            <section className="mb-12">
              <h3 className="text-white font-serif text-2xl font-bold mb-6">Property Description</h3>
              <p className="text-zinc-400 leading-relaxed text-lg">
                {property.description}
              </p>
            </section>

            <section className="mb-12">
              <h3 className="text-white font-serif text-2xl font-bold mb-6">Luxury Amenities</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {property.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/5">
                    <div className="w-2 h-2 rounded-full bg-gold-500" />
                    <span className="text-zinc-300 text-sm">{amenity}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="mb-12">
              <h3 className="text-white font-serif text-2xl font-bold mb-6">Location Map</h3>
              <div className="aspect-video rounded-2xl overflow-hidden bg-zinc-900 border border-white/5 relative">
                <img 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000" 
                  alt="Map Placeholder"
                  className="w-full h-full object-cover opacity-30 grayscale"
                  referrerPolicy="no-referrer"
                  onError={handleImageError}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex flex-col items-center gap-2">
                    <MapPin size={48} className="text-gold-500 animate-bounce" />
                    <span className="bg-black/80 backdrop-blur-md px-4 py-2 rounded-lg text-white text-sm font-bold border border-white/10">
                      {property.location}, {property.city}
                    </span>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar Actions */}
          <aside className="lg:col-span-1">
            <div className="sticky top-32 flex flex-col gap-6">
              {/* Agent Card */}
              <div className="glass p-8 rounded-2xl border border-gold-500/20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-gold-500">
                    <img src="https://i.pravatar.cc/150?img=32" alt="Agent" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Vikram Malhotra</h4>
                    <p className="text-gold-500 text-xs uppercase tracking-widest">Senior Luxury Consultant</p>
                  </div>
                </div>
                
                <div className="flex flex-col gap-3 mb-8">
                  <Button variant="gold" className="w-full" onClick={() => setShowTourForm(true)}>
                    <Calendar size={18} /> Schedule Private Tour
                  </Button>
                  <Link to={`/contact?property=${property.id}`}>
                    <Button variant="outline" className="w-full">
                      <MessageSquare size={18} /> Contact Agent
                    </Button>
                  </Link>
                </div>

                <div className="flex flex-col gap-4 pt-6 border-t border-white/10">
                  <a href="tel:+919876543210" className="flex items-center gap-3 text-zinc-400 hover:text-gold-500 transition-colors text-sm">
                    <Phone size={16} /> +91 98765 43210
                  </a>
                  <a href="mailto:vikram@eliteestates.in" className="flex items-center gap-3 text-zinc-400 hover:text-gold-500 transition-colors text-sm">
                    <Mail size={16} /> vikram@eliteestates.in
                  </a>
                </div>
              </div>

              {/* Quick Info Card */}
              <div className="bg-white/5 p-8 rounded-2xl border border-white/5">
                <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                  <Info size={18} className="text-gold-500" />
                  Luxury Highlights
                </h4>
                <ul className="flex flex-col gap-3">
                  <li className="flex items-center gap-2 text-zinc-400 text-sm">
                    <CheckCircle2 size={14} className="text-gold-500" />
                    Vastu Compliant Design
                  </li>
                  <li className="flex items-center gap-2 text-zinc-400 text-sm">
                    <CheckCircle2 size={14} className="text-gold-500" />
                    Triple-Height Lobby
                  </li>
                  <li className="flex items-center gap-2 text-zinc-400 text-sm">
                    <CheckCircle2 size={14} className="text-gold-500" />
                    24/7 Concierge Service
                  </li>
                  <li className="flex items-center gap-2 text-zinc-400 text-sm">
                    <CheckCircle2 size={14} className="text-gold-500" />
                    LEED Platinum Certified
                  </li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Private Tour Modal */}
      <AnimatePresence>
        {showTourForm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowTourForm(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-luxury-dark rounded-3xl p-8 border border-gold-500/30 overflow-hidden"
            >
              {formSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-gold-500 rounded-full flex items-center justify-center text-black mx-auto mb-6">
                    <CheckCircle2 size={40} />
                  </div>
                  <h2 className="text-white text-3xl font-serif font-bold mb-4">Request Received</h2>
                  <p className="text-zinc-400">Our luxury concierge will contact you shortly to confirm your private tour of {property.name}.</p>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-white text-3xl font-serif font-bold">Schedule Private Tour</h2>
                    <button onClick={() => setShowTourForm(false)} className="text-zinc-500 hover:text-white">
                      <X size={24} />
                    </button>
                  </div>
                  <form onSubmit={handleTourSubmit} className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="text-zinc-500 text-xs uppercase tracking-widest">Full Name</label>
                        <input required type="text" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-gold-500" placeholder="John Doe" />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-zinc-500 text-xs uppercase tracking-widest">Email Address</label>
                        <input required type="email" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-gold-500" placeholder="john@example.com" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="text-zinc-500 text-xs uppercase tracking-widest">Mobile Number</label>
                        <input required type="tel" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-gold-500" placeholder="+91 98765 43210" />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-zinc-500 text-xs uppercase tracking-widest">Preferred Date</label>
                        <input required type="date" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-gold-500" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-zinc-500 text-xs uppercase tracking-widest">Preferred Time</label>
                      <select required className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-gold-500 appearance-none">
                        <option value="" className="bg-luxury-dark">Select Time Slot</option>
                        <option value="morning" className="bg-luxury-dark">Morning (10:00 AM - 12:00 PM)</option>
                        <option value="afternoon" className="bg-luxury-dark">Afternoon (02:00 PM - 04:00 PM)</option>
                        <option value="evening" className="bg-luxury-dark">Evening (05:00 PM - 07:00 PM)</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-zinc-500 text-xs uppercase tracking-widest">Message (Optional)</label>
                      <textarea rows={3} className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-gold-500 resize-none" placeholder="Any specific requirements..."></textarea>
                    </div>
                    <Button type="submit" variant="gold" size="lg" className="mt-4">
                      Request Private Tour
                    </Button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PropertyDetails;
