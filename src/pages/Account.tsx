import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, Heart, Calendar, MessageSquare, Settings, 
  LogOut, ChevronRight, MapPin, ExternalLink 
} from 'lucide-react';
import { Button } from '../components/Button';
import { PROPERTIES } from '../data/mockData';

const Account = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('saved');

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000';
  };

  useEffect(() => {
    const storedUser = localStorage.getItem('elite_user');
    if (!storedUser) {
      navigate('/login');
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [navigate]);

  if (!user) return null;

  const savedHomes = PROPERTIES.slice(0, 3); // Mock saved homes
  const tourRequests = [
    { id: '1', property: PROPERTIES[0], date: '2026-03-15', time: '10:00 AM', status: 'Confirmed' },
    { id: '2', property: PROPERTIES[5], date: '2026-03-20', time: '02:00 PM', status: 'Pending' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('elite_user');
    navigate('/');
    window.location.reload();
  };

  return (
    <div className="pt-32 pb-24 bg-luxury-black min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="glass p-8 rounded-3xl border border-white/10 sticky top-32">
              <div className="flex flex-col items-center text-center mb-8">
                <div className="w-24 h-24 rounded-full border-2 border-gold-500 p-1 mb-4">
                  <img 
                    src={user.profilePic || `https://i.pravatar.cc/150?u=${user.id}`} 
                    className="w-full h-full rounded-full object-cover" 
                    alt="Profile" 
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                  />
                </div>
                <h2 className="text-white font-serif text-xl font-bold">{user.name}</h2>
                <p className="text-zinc-500 text-sm">{user.email}</p>
                <span className="mt-2 px-3 py-1 bg-gold-500/10 text-gold-500 text-[10px] uppercase tracking-widest rounded-full border border-gold-500/20">
                  Elite Member
                </span>
              </div>

              <nav className="flex flex-col gap-2">
                {[
                  { id: 'saved', name: 'Saved Homes', icon: Heart },
                  { id: 'tours', name: 'Tour Requests', icon: Calendar },
                  { id: 'messages', name: 'Inquiries', icon: MessageSquare },
                  { id: 'settings', name: 'Settings', icon: Settings },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center justify-between p-4 rounded-xl transition-all ${
                      activeTab === item.id 
                        ? 'bg-gold-500 text-black shadow-lg shadow-gold-500/20' 
                        : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon size={18} />
                      <span className="text-sm font-medium">{item.name}</span>
                    </div>
                    <ChevronRight size={14} />
                  </button>
                ))}
                <hr className="my-4 border-white/5" />
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-3 p-4 rounded-xl text-red-400 hover:bg-red-400/10 transition-all text-sm font-medium"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {activeTab === 'saved' && (
                <motion.div
                  key="saved"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-white font-serif text-3xl font-bold">Saved Luxury Homes</h2>
                    <Link to="/homes">
                      <Button variant="outline" size="sm">Explore More</Button>
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {savedHomes.map(property => (
                      <div key={property.id} className="group glass rounded-2xl overflow-hidden border border-white/5">
                        <div className="relative aspect-video">
                          <img 
                            src={property.images[0]} 
                            className="w-full h-full object-cover" 
                            alt="" 
                            referrerPolicy="no-referrer"
                            onError={handleImageError}
                          />
                          <div className="absolute top-4 right-4">
                            <button className="w-8 h-8 rounded-full bg-gold-500 text-black flex items-center justify-center">
                              <Heart size={14} fill="currentColor" />
                            </button>
                          </div>
                        </div>
                        <div className="p-6">
                          <h3 className="text-white font-bold mb-1">{property.name}</h3>
                          <p className="text-zinc-500 text-xs mb-4 flex items-center gap-1">
                            <MapPin size={12} className="text-gold-500" /> {property.city}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-gold-500 font-bold">{property.priceFormatted}</span>
                            <Link to={`/property/${property.id}`}>
                              <Button variant="ghost" size="sm" className="text-xs">View <ExternalLink size={12} /></Button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'tours' && (
                <motion.div
                  key="tours"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h2 className="text-white font-serif text-3xl font-bold mb-8">Private Tour Requests</h2>
                  <div className="flex flex-col gap-4">
                    {tourRequests.map(request => (
                      <div key={request.id} className="glass p-6 rounded-2xl border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex items-center gap-4">
                          <img 
                            src={request.property.images[0]} 
                            className="w-20 h-20 rounded-xl object-cover" 
                            alt="" 
                            referrerPolicy="no-referrer" 
                            onError={handleImageError}
                          />
                          <div>
                            <h3 className="text-white font-bold">{request.property.name}</h3>
                            <div className="flex items-center gap-4 mt-1">
                              <span className="text-zinc-500 text-xs flex items-center gap-1">
                                <Calendar size={12} /> {request.date}
                              </span>
                              <span className="text-zinc-500 text-xs flex items-center gap-1">
                                <Settings size={12} /> {request.time}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <span className={`px-4 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-bold border ${
                            request.status === 'Confirmed' 
                              ? 'bg-green-500/10 border-green-500/20 text-green-500' 
                              : 'bg-gold-500/10 border-gold-500/20 text-gold-500'
                          }`}>
                            {request.status}
                          </span>
                          <Link to={`/property/${request.property.id}`}>
                            <Button variant="outline" size="sm">Details</Button>
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'messages' && (
                <motion.div
                  key="messages"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="text-center py-20"
                >
                  <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center text-zinc-600 mx-auto mb-6">
                    <MessageSquare size={40} />
                  </div>
                  <h3 className="text-white text-2xl font-serif font-bold mb-2">No Active Inquiries</h3>
                  <p className="text-zinc-500">Your property inquiries will appear here once you contact an agent.</p>
                </motion.div>
              )}

              {activeTab === 'settings' && (
                <motion.div
                  key="settings"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h2 className="text-white font-serif text-3xl font-bold mb-8">Account Settings</h2>
                  <div className="glass p-8 rounded-3xl border border-white/10 max-w-2xl">
                    <form className="flex flex-col gap-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex flex-col gap-2">
                          <label className="text-zinc-500 text-xs uppercase tracking-widest">Full Name</label>
                          <input type="text" defaultValue={user.name} className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-gold-500" />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-zinc-500 text-xs uppercase tracking-widest">Email Address</label>
                          <input type="email" defaultValue={user.email} className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-gold-500" />
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-zinc-500 text-xs uppercase tracking-widest">Mobile Number</label>
                        <input type="tel" defaultValue={user.mobile} className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-gold-500" />
                      </div>
                      <div className="pt-4">
                        <Button variant="gold">Save Changes</Button>
                      </div>
                    </form>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;
