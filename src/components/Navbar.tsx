import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, User, LogOut, LayoutDashboard } from 'lucide-react';
import { Button } from './Button';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Check for user in localStorage
    const storedUser = localStorage.getItem('elite_user');
    if (storedUser) setUser(JSON.parse(storedUser));

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Luxury Homes', path: '/homes' },
    { name: 'Cities', path: '/cities' },
    { name: 'Collections', path: '/collections' },
    { name: 'About', path: '/about' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('elite_user');
    setUser(null);
    window.location.href = '/';
  };

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-luxury-black/90 backdrop-blur-md py-4 border-b border-white/5' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gold-500 rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-500">
            <span className="text-black font-serif text-2xl font-bold">E</span>
          </div>
          <div className="flex flex-col">
            <span className="text-white font-serif text-xl font-bold tracking-wider leading-none">ELITEESTATES</span>
            <span className="text-gold-500 text-[10px] uppercase tracking-[0.3em] leading-none mt-1">India</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              className={`text-sm uppercase tracking-widest hover:text-gold-500 transition-colors ${
                location.pathname === link.path ? 'text-gold-500' : 'text-zinc-400'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              {user.role === 'admin' && (
                <Link to="/admin">
                  <Button variant="ghost" size="sm" className="text-gold-500">
                    <LayoutDashboard size={18} />
                    Admin
                  </Button>
                </Link>
              )}
              <Link to="/account">
                <Button variant="outline" size="sm">
                  <User size={18} />
                  Account
                </Button>
              </Link>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut size={18} />
              </Button>
            </div>
          ) : (
            <Link to="/login">
              <Button variant="gold" size="sm">
                Login / Register
              </Button>
            </Link>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-luxury-dark border-b border-white/10 p-6 flex flex-col gap-6 md:hidden"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-lg uppercase tracking-widest ${
                  location.pathname === link.path ? 'text-gold-500' : 'text-zinc-400'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <hr className="border-white/10" />
            {user ? (
              <div className="flex flex-col gap-4">
                <Link to="/account" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full">Account</Button>
                </Link>
                <Button variant="ghost" className="w-full" onClick={handleLogout}>Logout</Button>
              </div>
            ) : (
              <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="gold" className="w-full">Login / Register</Button>
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
