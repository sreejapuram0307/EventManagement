import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useNotifications } from '../context/NotificationContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { notifications, unreadCount, markAllRead, markRead } = useNotifications();
  const navigate = useNavigate();
  const [bellOpen, setBellOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const bellRef = useRef(null);

  // Close bell dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => { if (bellRef.current && !bellRef.current.contains(e.target)) setBellOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav className="bg-gradient-to-r from-indigo-700 via-purple-700 to-indigo-800 text-white shadow-xl sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
          <span className="text-2xl">🎓</span>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-indigo-200">EventHub</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-5 text-sm font-medium">
          <Link to="/" className="hover:text-indigo-200 transition-colors">Events</Link>
          {user && (
            <Link to="/my-events" className="hover:text-indigo-200 transition-colors">My Events</Link>
          )}
          {user?.role === 'admin' && (
            <Link to="/admin" className="hover:text-indigo-200 transition-colors">Dashboard</Link>
          )}

          {/* Bell icon */}
          {user && (
            <div className="relative" ref={bellRef}>
              <button
                onClick={() => setBellOpen(!bellOpen)}
                className="relative p-2 rounded-full hover:bg-white/10 transition"
                aria-label="Notifications"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold animate-pulse">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              {/* Notification dropdown */}
              {bellOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50">
                  <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-indigo-50 to-purple-50 border-b">
                    <span className="font-semibold text-gray-800 text-sm">Notifications</span>
                    {unreadCount > 0 && (
                      <button onClick={markAllRead} className="text-xs text-indigo-600 hover:underline">Mark all read</button>
                    )}
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-gray-50">
                    {notifications.length === 0 ? (
                      <p className="text-center text-gray-400 text-sm py-8">No notifications yet</p>
                    ) : notifications.map((n) => (
                      <div
                        key={n._id}
                        onClick={() => markRead(n._id)}
                        className={`px-4 py-3 cursor-pointer hover:bg-gray-50 transition ${!n.read ? 'bg-indigo-50/60' : ''}`}
                      >
                        <div className="flex items-start gap-2">
                          <span className="text-lg mt-0.5">{n.read ? '🔔' : '🔴'}</span>
                          <div>
                            <p className={`text-sm ${!n.read ? 'font-semibold text-gray-800' : 'text-gray-600'}`}>{n.message}</p>
                            <p className="text-xs text-gray-400 mt-0.5">{new Date(n.createdAt).toLocaleString()}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-indigo-200 text-sm">Hi, {user.name}</span>
              <button onClick={handleLogout}
                className="bg-white/10 hover:bg-white/20 border border-white/30 px-4 py-1.5 rounded-full text-sm transition">
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login"
              className="bg-white text-indigo-700 px-4 py-1.5 rounded-full font-semibold hover:bg-indigo-50 transition text-sm">
              Login
            </Link>
          )}
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden p-2 rounded-lg hover:bg-white/10" onClick={() => setMenuOpen(!menuOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-indigo-800/95 px-4 pb-4 space-y-2 text-sm">
          <Link to="/" onClick={() => setMenuOpen(false)} className="block py-2 hover:text-indigo-200">Events</Link>
          {user && <Link to="/my-events" onClick={() => setMenuOpen(false)} className="block py-2 hover:text-indigo-200">My Events</Link>}
          {user?.role === 'admin' && <Link to="/admin" onClick={() => setMenuOpen(false)} className="block py-2 hover:text-indigo-200">Dashboard</Link>}
          {user ? (
            <button onClick={handleLogout} className="block w-full text-left py-2 hover:text-indigo-200">Logout</button>
          ) : (
            <Link to="/login" onClick={() => setMenuOpen(false)} className="block py-2 hover:text-indigo-200">Login</Link>
          )}
        </div>
      )}
    </nav>
  );
}
