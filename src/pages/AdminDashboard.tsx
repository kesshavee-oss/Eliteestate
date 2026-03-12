import React, { useState, useEffect } from 'react';
import { useNavigate, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, Map, Home, Users, Calendar, 
  MessageSquare, Plus, Edit2, Trash2, Search, 
  ArrowLeft, Check, X, RotateCcw, User
} from 'lucide-react';
import { Button } from '../components/Button';
import { PROPERTIES, CITIES } from '../data/mockData';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('elite_user');
    const parsedUser = storedUser ? JSON.parse(storedUser) : null;
    if (!parsedUser || parsedUser.role !== 'admin') {
      navigate('/login');
    } else {
      setUser(parsedUser);
    }
  }, [navigate]);

  if (!user) return null;

  const sidebarLinks = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Manage Cities', path: '/admin/cities', icon: Map },
    { name: 'Manage Properties', path: '/admin/properties', icon: Home },
    { name: 'Manage Users', path: '/admin/users', icon: Users },
    { name: 'Tour Requests', path: '/admin/tours', icon: Calendar },
    { name: 'Contact Requests', path: '/admin/contacts', icon: MessageSquare },
  ];

  return (
    <div className="pt-24 min-h-screen bg-luxury-black flex">
      {/* Admin Sidebar */}
      <aside className="hidden lg:flex w-72 bg-luxury-dark border-r border-white/5 flex-col sticky top-24 h-[calc(100vh-6rem)]">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-gold-500 rounded-lg flex items-center justify-center">
              <span className="text-black font-serif text-xl font-bold">A</span>
            </div>
            <div>
              <h2 className="text-white font-bold text-sm">Admin Panel</h2>
              <p className="text-gold-500 text-[10px] uppercase tracking-widest">EliteEstates India</p>
            </div>
          </div>
          
          <nav className="flex flex-col gap-2">
            {sidebarLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`flex items-center gap-3 p-4 rounded-xl transition-all text-sm font-medium ${
                  location.pathname === link.path 
                    ? 'bg-gold-500 text-black' 
                    : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <link.icon size={18} />
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
        
        <div className="mt-auto p-8 border-t border-white/5">
          <Link to="/" className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-sm">
            <ArrowLeft size={16} /> Back to Website
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 md:p-12 overflow-y-auto">
        <Routes>
          <Route path="/" element={<DashboardOverview />} />
          <Route path="/cities" element={<ManageCities />} />
          <Route path="/properties" element={<ManageProperties />} />
          <Route path="/users" element={<ManageUsers />} />
          <Route path="/tours" element={<ManageTours />} />
          <Route path="/contacts" element={<ManageContacts />} />
        </Routes>
      </main>
    </div>
  );
};

const DashboardOverview = () => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000';
  };

  const stats = [
    { name: 'Total Cities', value: '20', icon: Map, color: 'text-blue-500', path: '/admin/cities' },
    { name: 'Total Properties', value: PROPERTIES.length.toString(), icon: Home, color: 'text-gold-500', path: '/admin/properties' },
    { name: 'Total Users', value: '1,240', icon: Users, color: 'text-purple-500', path: '/admin/users' },
    { name: 'Tour Requests', value: '48', icon: Calendar, color: 'text-green-500', path: '/admin/tours' },
    { name: 'Contact Inquiries', value: '156', icon: MessageSquare, color: 'text-orange-500', path: '/admin/contacts' },
  ];

  return (
    <div>
      <h1 className="text-white font-serif text-4xl font-bold mb-8">Dashboard Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {stats.map((stat) => (
          <Link key={stat.name} to={stat.path}>
            <motion.div 
              whileHover={{ y: -5 }}
              className="glass p-8 rounded-3xl border border-white/5 hover:border-gold-500/20 transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center ${stat.color}`}>
                  <stat.icon size={24} />
                </div>
                <span className="text-zinc-500 text-xs uppercase tracking-widest">Real-time</span>
              </div>
              <h3 className="text-zinc-400 text-sm font-medium mb-1">{stat.name}</h3>
              <p className="text-white text-3xl font-bold">{stat.value}</p>
            </motion.div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass p-8 rounded-3xl border border-white/5">
          <h3 className="text-white font-bold mb-6">Recent Property Additions</h3>
          <div className="flex flex-col gap-4">
            {PROPERTIES.slice(0, 4).map(p => (
              <div key={p.id} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="flex items-center gap-4">
                  <img 
                    src={p.images[0]} 
                    className="w-12 h-12 rounded-lg object-cover" 
                    alt="" 
                    referrerPolicy="no-referrer" 
                    onError={handleImageError}
                  />
                  <div>
                    <h4 className="text-white text-sm font-bold">{p.name}</h4>
                    <p className="text-zinc-500 text-xs">{p.city}</p>
                  </div>
                </div>
                <span className="text-gold-500 font-bold text-sm">{p.priceFormatted}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="glass p-8 rounded-3xl border border-white/5">
          <h3 className="text-white font-bold mb-6">Pending Tour Requests</h3>
          <div className="flex flex-col gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-gold-500">
                    <User size={20} />
                  </div>
                  <div>
                    <h4 className="text-white text-sm font-bold">Client Request #{i+100}</h4>
                    <p className="text-zinc-500 text-xs">Mumbai Penthouse • March {15+i}, 2026</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="w-8 h-8 rounded-lg bg-green-500/10 text-green-500 flex items-center justify-center hover:bg-green-500 hover:text-black transition-all">
                    <Check size={16} />
                  </button>
                  <button className="w-8 h-8 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-black transition-all">
                    <X size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ManageCities = () => {
  const [cities, setCities] = useState(CITIES);
  const [deletedCities, setDeletedCities] = useState<any[]>([]);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = 'https://images.unsplash.com/photo-1570160897040-30430ef2018a?auto=format&fit=crop&q=80&w=1000';
  };

  const deleteCity = (id: string) => {
    const city = cities.find(c => c.id === id);
    if (city) {
      setDeletedCities([...deletedCities, city]);
      setCities(cities.filter(c => c.id !== id));
    }
  };

  const restoreCity = (id: string) => {
    const city = deletedCities.find(c => c.id === id);
    if (city) {
      setCities([...cities, city]);
      setDeletedCities(deletedCities.filter(c => c.id !== id));
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-white font-serif text-4xl font-bold">Manage Cities</h1>
        <Button variant="gold" size="sm"><Plus size={18} /> Add New City</Button>
      </div>

      <div className="glass rounded-3xl border border-white/5 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-white/5 text-zinc-500 text-xs uppercase tracking-widest">
            <tr>
              <th className="px-8 py-6">City Name</th>
              <th className="px-8 py-6">Properties</th>
              <th className="px-8 py-6">Status</th>
              <th className="px-8 py-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {cities.map(city => (
              <tr key={city.id} className="hover:bg-white/5 transition-colors">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <img 
                      src={city.image} 
                      className="w-12 h-12 rounded-lg object-cover" 
                      alt="" 
                      referrerPolicy="no-referrer" 
                      onError={handleImageError}
                    />
                    <span className="text-white font-bold">{city.name}</span>
                  </div>
                </td>
                <td className="px-8 py-6 text-zinc-400">{city.propertyCount} Homes</td>
                <td className="px-8 py-6">
                  <span className="px-3 py-1 bg-green-500/10 text-green-500 text-[10px] uppercase tracking-widest rounded-full border border-green-500/20">Active</span>
                </td>
                <td className="px-8 py-6 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="w-10 h-10 rounded-xl bg-white/5 text-zinc-400 flex items-center justify-center hover:text-gold-500 transition-all">
                      <Edit2 size={16} />
                    </button>
                    <button onClick={() => deleteCity(city.id)} className="w-10 h-10 rounded-xl bg-white/5 text-zinc-400 flex items-center justify-center hover:text-red-500 transition-all">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {deletedCities.map(city => (
              <tr key={city.id} className="bg-red-500/5 opacity-60">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4 grayscale">
                    <img 
                      src={city.image} 
                      className="w-12 h-12 rounded-lg object-cover" 
                      alt="" 
                      referrerPolicy="no-referrer" 
                      onError={handleImageError}
                    />
                    <span className="text-zinc-500 font-bold">{city.name}</span>
                  </div>
                </td>
                <td className="px-8 py-6 text-zinc-600">{city.propertyCount} Homes</td>
                <td className="px-8 py-6">
                  <span className="px-3 py-1 bg-red-500/10 text-red-500 text-[10px] uppercase tracking-widest rounded-full border border-red-500/20">Deleted</span>
                </td>
                <td className="px-8 py-6 text-right">
                  <button onClick={() => restoreCity(city.id)} className="w-10 h-10 rounded-xl bg-white/5 text-zinc-400 flex items-center justify-center hover:text-green-500 transition-all">
                    <RotateCcw size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const ManageProperties = () => {
  const [properties, setProperties] = useState(PROPERTIES.slice(0, 20));
  const [searchTerm, setSearchTerm] = useState('');

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000';
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <h1 className="text-white font-serif text-4xl font-bold">Manage Properties</h1>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
            <input 
              type="text" 
              placeholder="Search properties..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-full pl-12 pr-6 py-2.5 text-white text-sm outline-none focus:border-gold-500 w-64"
            />
          </div>
          <Button variant="gold" size="sm"><Plus size={18} /> Add Property</Button>
        </div>
      </div>

      <div className="glass rounded-3xl border border-white/5 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-white/5 text-zinc-500 text-xs uppercase tracking-widest">
            <tr>
              <th className="px-8 py-6">Property</th>
              <th className="px-8 py-6">City</th>
              <th className="px-8 py-6">Type</th>
              <th className="px-8 py-6">Price</th>
              <th className="px-8 py-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {properties.map(p => (
              <tr key={p.id} className="hover:bg-white/5 transition-colors">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <img 
                      src={p.images[0]} 
                      className="w-12 h-12 rounded-lg object-cover" 
                      alt="" 
                      referrerPolicy="no-referrer" 
                      onError={handleImageError}
                    />
                    <div>
                      <span className="text-white font-bold block">{p.name}</span>
                      <span className="text-zinc-500 text-xs">{p.location}</span>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6 text-zinc-400">{p.city}</td>
                <td className="px-8 py-6">
                  <span className="px-3 py-1 bg-gold-500/10 text-gold-500 text-[10px] uppercase tracking-widest rounded-full border border-gold-500/20">{p.type}</span>
                </td>
                <td className="px-8 py-6 text-white font-bold">{p.priceFormatted}</td>
                <td className="px-8 py-6 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="w-10 h-10 rounded-xl bg-white/5 text-zinc-400 flex items-center justify-center hover:text-gold-500 transition-all">
                      <Edit2 size={16} />
                    </button>
                    <button className="w-10 h-10 rounded-xl bg-white/5 text-zinc-400 flex items-center justify-center hover:text-red-500 transition-all">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const ManageUsers = () => (
  <div className="text-center py-20 glass rounded-3xl border border-white/5">
    <Users size={48} className="text-zinc-700 mx-auto mb-4" />
    <h2 className="text-white text-xl font-bold">User Management</h2>
    <p className="text-zinc-500">This feature is coming soon in the next update.</p>
  </div>
);

const ManageTours = () => (
  <div className="text-center py-20 glass rounded-3xl border border-white/5">
    <Calendar size={48} className="text-zinc-700 mx-auto mb-4" />
    <h2 className="text-white text-xl font-bold">Tour Requests</h2>
    <p className="text-zinc-500">Manage all private property tour requests here.</p>
  </div>
);

const ManageContacts = () => (
  <div className="text-center py-20 glass rounded-3xl border border-white/5">
    <MessageSquare size={48} className="text-zinc-700 mx-auto mb-4" />
    <h2 className="text-white text-xl font-bold">Contact Inquiries</h2>
    <p className="text-zinc-500">Respond to client inquiries and property questions.</p>
  </div>
);

export default AdminDashboard;
