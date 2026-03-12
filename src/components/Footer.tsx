import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-luxury-dark border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gold-500 rounded-lg flex items-center justify-center">
                <span className="text-black font-serif text-2xl font-bold">E</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-serif text-xl font-bold tracking-wider leading-none">ELITEESTATES</span>
                <span className="text-gold-500 text-[10px] uppercase tracking-[0.3em] leading-none mt-1">India</span>
              </div>
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Discover India's most exclusive luxury homes. From waterfront villas to sky-high penthouses, we curate the finest properties for the discerning elite.
            </p>
            <div className="flex items-center gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-gold-500 hover:border-gold-500 transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-serif text-lg font-bold mb-6">Quick Links</h4>
            <ul className="flex flex-col gap-4">
              {['Home', 'Luxury Homes', 'Cities', 'Collections', 'About Us'].map((link) => (
                <li key={link}>
                  <Link to="#" className="text-zinc-400 hover:text-gold-500 transition-colors text-sm">{link}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif text-lg font-bold mb-6">Luxury Cities</h4>
            <ul className="flex flex-col gap-4">
              {['Mumbai', 'Delhi', 'Bangalore', 'Goa', 'Hyderabad'].map((city) => (
                <li key={city}>
                  <Link to={`/homes?city=${city}`} className="text-zinc-400 hover:text-gold-500 transition-colors text-sm">{city}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif text-lg font-bold mb-6">Contact Us</h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3 text-zinc-400 text-sm">
                <MapPin size={18} className="text-gold-500 shrink-0" />
                <span>Level 24, One BKC, Bandra Kurla Complex, Mumbai, Maharashtra 400051</span>
              </li>
              <li className="flex items-center gap-3 text-zinc-400 text-sm">
                <Phone size={18} className="text-gold-500 shrink-0" />
                <span>+91 22 6123 4567</span>
              </li>
              <li className="flex items-center gap-3 text-zinc-400 text-sm">
                <Mail size={18} className="text-gold-500 shrink-0" />
                <span>concierge@eliteestates.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-zinc-500 text-xs tracking-widest uppercase">
            © 2026 EliteEstates India. All Rights Reserved.
          </p>
          <div className="flex items-center gap-8">
            <Link to="#" className="text-zinc-500 hover:text-white transition-colors text-xs tracking-widest uppercase">Privacy Policy</Link>
            <Link to="#" className="text-zinc-500 hover:text-white transition-colors text-xs tracking-widest uppercase">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
