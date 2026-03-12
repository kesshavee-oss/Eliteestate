import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Mail, Lock, User, ArrowRight, Shield } from 'lucide-react';
import { Button } from '../components/Button';

const Login = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple mock auth
    const userRole = email === 'admin@elite.in' ? 'admin' : 'user';
    const userData = {
      id: Math.random().toString(36).substr(2, 9),
      name: isLogin ? (userRole === 'admin' ? 'Elite Admin' : 'Luxury Client') : name,
      email,
      role: userRole,
      mobile: '+91 98765 43210'
    };

    localStorage.setItem('elite_user', JSON.stringify(userData));
    
    if (userRole === 'admin') {
      navigate('/admin');
    } else {
      navigate('/account');
    }
    window.location.reload(); // Refresh to update navbar
  };

  return (
    <div className="pt-32 pb-24 bg-luxury-black min-h-screen flex items-center justify-center px-6">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold-500/10 blur-[120px] rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-gold-500 rounded-2xl flex items-center justify-center mx-auto mb-6 transform rotate-12">
            <span className="text-black font-serif text-3xl font-bold -rotate-12">E</span>
          </div>
          <h1 className="text-white font-serif text-4xl font-bold mb-2">
            {isLogin ? 'Welcome Back' : 'Join the Elite'}
          </h1>
          <p className="text-zinc-500">
            {isLogin ? 'Access your exclusive luxury portfolio.' : 'Start your journey to India\'s finest homes.'}
          </p>
        </div>

        <div className="glass p-8 rounded-3xl border border-white/10">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {!isLogin && (
              <div className="flex flex-col gap-2">
                <label className="text-zinc-500 text-xs uppercase tracking-widest">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-500" size={18} />
                  <input 
                    required 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white outline-none focus:border-gold-500 transition-colors" 
                    placeholder="John Doe" 
                  />
                </div>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <label className="text-zinc-500 text-xs uppercase tracking-widest">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-500" size={18} />
                <input 
                  required 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white outline-none focus:border-gold-500 transition-colors" 
                  placeholder="client@elite.in" 
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-zinc-500 text-xs uppercase tracking-widest">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-500" size={18} />
                <input 
                  required 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white outline-none focus:border-gold-500 transition-colors" 
                  placeholder="••••••••" 
                />
              </div>
            </div>

            {isLogin && (
              <div className="flex justify-end">
                <button type="button" className="text-gold-500 text-xs hover:underline">Forgot Password?</button>
              </div>
            )}

            <Button type="submit" variant="gold" size="lg" className="mt-2">
              {isLogin ? 'Login to Account' : 'Create Elite Account'} <ArrowRight size={18} />
            </Button>
          </form>

          <div className="mt-8 pt-8 border-t border-white/10 text-center">
            <p className="text-zinc-500 text-sm">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="text-gold-500 font-bold hover:underline"
              >
                {isLogin ? 'Register Now' : 'Login Here'}
              </button>
            </p>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-zinc-600">
          <Shield size={14} />
          <span className="text-[10px] uppercase tracking-[0.2em]">Secure 256-bit Encrypted Access</span>
        </div>

        {/* Admin Hint */}
        <div className="mt-6 p-4 rounded-xl bg-gold-500/5 border border-gold-500/10 text-center">
          <p className="text-gold-500/60 text-[10px] uppercase tracking-widest">
            Admin Demo: admin@elite.in / any password
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
