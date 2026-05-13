import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sprout, Menu, X, ChevronDown, User, LogOut,
  Bot, ScanLine, Users, Store, TrendingUp, ShoppingCart, Cloud, Bell
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useNotifications } from '../contexts/NotificationContext';
import gsap from 'gsap';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isToolsOpen, setIsToolsOpen] = useState(false);
  const [isMarketOpen, setIsMarketOpen] = useState(false);
  const [isClimateOpen, setIsClimateOpen] = useState(false);
  const navigate = useNavigate();
  const navRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(navRef.current, { y: -100, opacity: 0, duration: 1, ease: "power4.out" });
      gsap.from(".nav-item", { y: -20, opacity: 0, stagger: 0.1, duration: 0.8, ease: "back.out(1.7)", delay: 0.2 });
    }, navRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.dropdown-container')) {
        setIsToolsOpen(false);
        setIsProfileOpen(false);
        setIsMarketOpen(false);
        setIsClimateOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsProfileOpen(false);
  };

  const NavItem = ({ to, children }) => (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `nav-item relative px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-full hover:bg-gray-50
        ${isActive ? 'text-emerald-700 bg-emerald-50/50' : 'text-slate-600 hover:text-emerald-600'}`
      }
    >
      {children}
    </NavLink>
  );

  const DropdownItem = ({ icon: Icon, label, sublabel, path, close }) => (
    <button
      onClick={() => { navigate(path); close(); }}
      className="flex items-start gap-3 p-3 hover:bg-emerald-50 rounded-xl transition-colors text-left group w-full"
    >
      <div className="p-2 bg-emerald-100/50 rounded-lg text-emerald-600 group-hover:bg-emerald-100">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <div className="text-sm font-semibold text-gray-900">{label}</div>
        <div className="text-xs text-gray-500">{sublabel}</div>
      </div>
    </button>
  );

  const dropdownVariants = {
    initial: { opacity: 0, y: 10, scale: 0.95 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: 10, scale: 0.95 },
  };

  return (
    <>
      <nav ref={navRef} className="fixed top-0 left-0 right-0 z-50 flex justify-center">
        <div className="relative flex items-center justify-between px-6 py-3 w-[98%] max-w-[1200px] bg-white backdrop-blur-md rounded-b-2xl border border-white/40 shadow-xl shadow-teal-900/5">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => navigate('/dashboard')}>
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-2 rounded-lg group-hover:rotate-12 transition-transform duration-500">
              <Sprout className="w-5 h-5 fill-current" />
            </div>
            <span className="text-xl font-bold tracking-tight text-teal-950">AgriMitra</span>
          </div>

          {/* Center Nav */}
          <div className="hidden lg:flex items-center bg-gray-100/50 p-0.5 w-5/8 justify-center rounded-full border border-gray-100/50 absolute left-1/2 -translate-x-1/2">
            <NavItem to="/communities">Community</NavItem>
            <NavItem to="/gov-schemes">Gov Schemes</NavItem>

            {/* Admin */}
            {user?.role === "admin" && (
              <NavLink to="/admin" className={({ isActive }) =>
                `nav-item flex items-center gap-1.5 px-4 py-2 text-sm font-bold transition-colors duration-300 rounded-full hover:bg-gray-50
                ${isActive ? 'text-red-600 bg-red-50/50' : 'text-slate-600 hover:text-red-500'}`
              }>Admin</NavLink>
            )}

            {/* Smart Tools Dropdown */}
            <div className="relative dropdown-container">
              <button
                onClick={() => setIsToolsOpen(!isToolsOpen)}
                className={`nav-item flex items-center gap-1.5 px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-full hover:bg-white
                ${isToolsOpen ? 'text-emerald-700 bg-white shadow-sm' : 'text-slate-600 hover:text-emerald-600'}`}
              >
                Smart Tools <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isToolsOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {isToolsOpen && (
                  <motion.div {...dropdownVariants} className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 overflow-hidden">
                    <div className="grid gap-1">
                      <DropdownItem icon={Bot} label="AI Assistant" sublabel="Crop guidance & advice" path="/chatbot" close={() => setIsToolsOpen(false)} />
                      <DropdownItem icon={ScanLine} label="Crop Analysis" sublabel="Detect diseases via image" path="/crop-analysis" close={() => setIsToolsOpen(false)} />
                      <DropdownItem icon={Users} label="Expert Help" sublabel="Connect with professionals" path="/expert-help" close={() => setIsToolsOpen(false)} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Marketplace Dropdown */}
            <div className="relative dropdown-container">
              <button
                onClick={() => setIsMarketOpen(!isMarketOpen)}
                className={`nav-item flex items-center gap-1.5 px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-full hover:bg-white
                ${isMarketOpen ? 'text-emerald-700 bg-white shadow-sm' : 'text-slate-600 hover:text-emerald-600'}`}
              >
                Marketplace <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isMarketOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {isMarketOpen && (
                  <motion.div {...dropdownVariants} className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 overflow-hidden">
                    <div className="grid gap-1">
                      <DropdownItem icon={TrendingUp} label="Market Prices" sublabel="Live commodity rates" path="/market-prices" close={() => setIsMarketOpen(false)} />
                      <DropdownItem icon={Store} label="Marketplace" sublabel="Buy crops directly" path="/marketplace" close={() => setIsMarketOpen(false)} />
                      <DropdownItem icon={ShoppingCart} label="Sell Crop" sublabel="Create a listing" path="/create-listing" close={() => setIsMarketOpen(false)} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Climate Dropdown */}
            <div className="relative dropdown-container">
              <button
                onClick={() => setIsClimateOpen(!isClimateOpen)}
                className={`nav-item flex items-center gap-1.5 px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-full hover:bg-white
                ${isClimateOpen ? 'text-emerald-700 bg-white shadow-sm' : 'text-slate-600 hover:text-emerald-600'}`}
              >
                Climate <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isClimateOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {isClimateOpen && (
                  <motion.div {...dropdownVariants} className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 overflow-hidden">
                    <div className="grid gap-1">
                      <DropdownItem icon={Cloud} label="Climate Analysis" sublabel="Real-time climate data" path="/climate-change" close={() => setIsClimateOpen(false)} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Profile */}
          <div className="hidden lg:flex items-center gap-4">
            {user ? (
              <div className="relative dropdown-container">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-2 pl-2 focus:outline-none"
                >
                  <div className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-sm ring-2 ring-white shadow-md hover:ring-emerald-200 transition-all">
                    {user.name ? user.name.charAt(0).toUpperCase() : <User size={16} />}
                  </div>
                </button>
                <AnimatePresence>
                  {isProfileOpen && (
                    <motion.div {...dropdownVariants} className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 overflow-hidden">
                      <div className="px-3 py-2 border-b border-gray-50 mb-1">
                        <p className="text-sm font-semibold text-gray-800 truncate">{user.name}</p>
                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                      </div>
                      <button onClick={() => { navigate('/profile'); setIsProfileOpen(false); }} className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg flex items-center gap-2">
                        <User className="w-4 h-4" /> Profile
                      </button>
                      <button onClick={handleLogout} className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg flex items-center gap-2">
                        <LogOut className="w-4 h-4" /> Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button onClick={() => navigate('/')} className="rounded-full px-5 py-2 bg-teal-900 text-white font-medium text-sm hover:bg-teal-800 shadow-md transition-all">
                Login
              </button>
            )}
          </div>

          {/* Mobile Toggle */}
          <div className="lg:hidden">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-slate-600 hover:bg-gray-100 rounded-full">
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-x-4 top-24 bg-white rounded-3xl shadow-2xl p-6 border border-gray-100 lg:hidden overflow-y-auto max-h-[80vh] z-50"
            >
              <div className="flex flex-col space-y-2">
                {[
                  { to: "/dashboard", label: "Home" },
                  { to: "/communities", label: "Community" },
                  { to: "/chatbot", label: "AI Assistant" },
                  { to: "/crop-analysis", label: "Crop Analysis" },
                  { to: "/expert-help", label: "Expert Help" },
                  { to: "/market-prices", label: "Market Prices" },
                  { to: "/marketplace", label: "Marketplace" },
                  { to: "/create-listing", label: "Sell Crop" },
                  { to: "/gov-schemes", label: "Gov Schemes" },
                  { to: "/climate-change", label: "Climate Analysis" },
                  { to: "/profile", label: "Profile" },
                ].map(({ to, label }) => (
                  <NavLink key={to} onClick={() => setIsMobileMenuOpen(false)} to={to} className="p-3 bg-gray-50 rounded-xl font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors">
                    {label}
                  </NavLink>
                ))}
                <div className="h-px bg-gray-100 my-2" />
                <button onClick={handleLogout} className="w-full py-3 font-bold text-red-600 text-left px-3">Sign Out</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
