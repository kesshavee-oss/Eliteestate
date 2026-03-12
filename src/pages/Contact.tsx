import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, CheckCircle2, Send } from 'lucide-react';
import { Button } from '../components/Button';
import { PROPERTIES } from '../data/mockData';

const Contact = () => {
  const [searchParams] = useSearchParams();
  const propertyId = searchParams.get('property');
  const [property, setProperty] = useState<any>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (propertyId) {
      const found = PROPERTIES.find(p => p.id === propertyId);
      if (found) setProperty(found);
    }
  }, [propertyId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-24 bg-luxury-black min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span className="text-gold-500 text-sm uppercase tracking-[0.3em] font-medium mb-4 block">Get In Touch</span>
            <h1 className="text-white font-serif text-5xl md:text-6xl font-bold mb-8">Contact Our Luxury Experts</h1>
            <p className="text-zinc-400 text-lg mb-12 leading-relaxed">
              Whether you're looking to acquire a new estate or have questions about our exclusive listings, our dedicated team of luxury consultants is here to assist you with unparalleled expertise.
            </p>

            <div className="flex flex-col gap-8">
              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-2xl bg-gold-500/10 flex items-center justify-center text-gold-500 shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Call Us Directly</h4>
                  <p className="text-zinc-500 text-sm mb-2">Available 24/7 for our elite clients.</p>
                  <p className="text-gold-500 font-bold">+91 22 6123 4567</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-2xl bg-gold-500/10 flex items-center justify-center text-gold-500 shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Email Inquiry</h4>
                  <p className="text-zinc-500 text-sm mb-2">We respond to all inquiries within 2 hours.</p>
                  <p className="text-gold-500 font-bold">concierge@eliteestates.in</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-2xl bg-gold-500/10 flex items-center justify-center text-gold-500 shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Headquarters</h4>
                  <p className="text-zinc-500 text-sm mb-2">Visit us for a private consultation.</p>
                  <p className="text-gold-500 font-bold">One BKC, Bandra Kurla Complex, Mumbai</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gold-500/5 blur-[100px] rounded-full" />
            <div className="relative glass p-8 md:p-12 rounded-3xl border border-white/10">
              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-gold-500 rounded-full flex items-center justify-center text-black mx-auto mb-6">
                    <CheckCircle2 size={40} />
                  </div>
                  <h2 className="text-white text-3xl font-serif font-bold mb-4">Inquiry Sent</h2>
                  <p className="text-zinc-400 mb-8">Thank you for your interest. One of our senior luxury consultants will contact you shortly.</p>
                  <Button variant="outline" onClick={() => setSubmitted(false)}>Send Another Message</Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <h3 className="text-white font-serif text-2xl font-bold mb-2">Send an Inquiry</h3>
                  
                  {property && (
                    <div className="p-4 rounded-xl bg-gold-500/5 border border-gold-500/20 flex items-center gap-4 mb-2">
                      <img src={property.images[0]} className="w-16 h-16 rounded-lg object-cover" alt="" referrerPolicy="no-referrer" />
                      <div>
                        <p className="text-zinc-500 text-[10px] uppercase tracking-widest">Inquiring about</p>
                        <p className="text-white font-bold text-sm">{property.name}</p>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-zinc-500 text-xs uppercase tracking-widest">Full Name</label>
                      <input required type="text" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-gold-500" placeholder="John Doe" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-zinc-500 text-xs uppercase tracking-widest">Email Address</label>
                      <input required type="email" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-gold-500" placeholder="john@example.com" />
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <label className="text-zinc-500 text-xs uppercase tracking-widest">Mobile Number</label>
                    <input required type="tel" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-gold-500" placeholder="+91 98765 43210" />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-zinc-500 text-xs uppercase tracking-widest">Message</label>
                    <textarea required rows={5} className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-gold-500 resize-none" placeholder="How can we help you find your dream home?"></textarea>
                  </div>

                  <Button type="submit" variant="gold" size="lg" className="mt-4">
                    <Send size={18} /> Send Inquiry
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
