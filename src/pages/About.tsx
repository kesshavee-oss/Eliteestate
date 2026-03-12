import React from 'react';
import { motion } from 'motion/react';
import { Award, ShieldCheck, Users, Globe, Star, Zap } from 'lucide-react';
import { Button } from '../components/Button';

const About = () => {
  return (
    <div className="pt-32 pb-24 bg-luxury-black min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        {/* Hero */}
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold-500 text-sm uppercase tracking-[0.4em] font-medium mb-6 block"
          >
            Our Legacy
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white font-serif text-5xl md:text-7xl font-bold mb-8"
          >
            Redefining Luxury <br />
            <span className="text-gradient-gold italic">Real Estate</span> in India
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 text-lg max-w-3xl mx-auto leading-relaxed"
          >
            EliteEstates India is the subcontinent's premier luxury real estate platform, dedicated to connecting the world's most discerning individuals with India's most exceptional properties.
          </motion.p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-32">
          {[
            { label: 'Properties Curated', value: '5,000+' },
            { label: 'Luxury Cities', value: '20' },
            { label: 'Elite Clients', value: '1,200+' },
            { label: 'Years of Excellence', value: '15' },
          ].map((stat, i) => (
            <div key={i} className="text-center p-8 rounded-3xl bg-white/5 border border-white/5">
              <p className="text-gold-500 text-4xl font-serif font-bold mb-2">{stat.value}</p>
              <p className="text-zinc-500 text-xs uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-gold-500/20">
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000" 
                className="w-full h-full object-cover" 
                alt="Luxury Office" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 glass p-10 rounded-3xl hidden md:block border border-gold-500/30">
              <Star className="text-gold-500 mb-4" size={32} fill="currentColor" />
              <p className="text-white font-serif text-xl italic mb-2">"The gold standard of <br /> Indian real estate."</p>
              <p className="text-zinc-500 text-xs uppercase tracking-widest">— Forbes India</p>
            </div>
          </div>
          <div>
            <h2 className="text-white font-serif text-4xl font-bold mb-8">Our Vision for the Future</h2>
            <p className="text-zinc-400 text-lg mb-6 leading-relaxed">
              Founded in 2011, EliteEstates began with a simple mission: to bring transparency, exclusivity, and world-class service to the Indian luxury property market.
            </p>
            <p className="text-zinc-400 text-lg mb-10 leading-relaxed">
              Today, we are more than just a platform. We are a lifestyle concierge, helping our clients navigate the complex landscape of high-value real estate with ease and confidence. Our portfolio includes some of the most iconic addresses in Mumbai, Delhi, Bangalore, and beyond.
            </p>
            <div className="flex flex-col gap-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center text-gold-500 shrink-0">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Unrivaled Expertise</h4>
                  <p className="text-zinc-500 text-sm">Our consultants have an average of 12 years in the luxury segment.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center text-gold-500 shrink-0">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Absolute Discretion</h4>
                  <p className="text-zinc-500 text-sm">We maintain the highest levels of privacy for our high-profile clients.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Global Network */}
        <div className="glass p-12 md:p-20 rounded-[3rem] border border-white/10 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gold-500/5 blur-[120px] rounded-full -translate-y-1/2" />
          <div className="relative z-10">
            <Globe className="text-gold-500 mx-auto mb-8" size={64} />
            <h2 className="text-white font-serif text-4xl md:text-5xl font-bold mb-8">A Global Network of Excellence</h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto mb-12">
              With partners in London, Dubai, New York, and Singapore, we provide our Indian clients with access to global luxury real estate opportunities.
            </p>
            <Button variant="gold" size="lg">Partner With Us</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
