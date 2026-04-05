import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios.js';
import { useAuth } from '../context/AuthContext.jsx';
import Spinner from '../components/Spinner.jsx';

// Status badge based on event date
function StatusBadge({ date }) {
  const now = new Date();
  const eventDate = new Date(date);
  const diffDays = Math.ceil((eventDate - now) / (1000 * 60 * 60 * 24));

  if (eventDate < now) return <span className="bg-gray-100 text-gray-500 text-xs px-2.5 py-1 rounded-full font-medium">Completed</span>;
  if (diffDays <= 1) return <span className="bg-red-100 text-red-600 text-xs px-2.5 py-1 rounded-full font-medium animate-pulse">Tomorrow!</span>;
  if (diffDays <= 7) return <span className="bg-yellow-100 text-yellow-700 text-xs px-2.5 py-1 rounded-full font-medium">This Week</span>;
  return <span className="bg-green-100 text-green-700 text-xs px-2.5 py-1 rounded-full font-medium">Upcoming</span>;
}

export default function MyEvents() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    api.get('/register/my')
      .then((res) => setRegistrations(res.data))
      .catch(() => setError('Failed to load your events.'))
      .finally(() => setLoading(false));
  }, [user, navigate]);

  const upcoming = registrations.filter((r) => r.event && new Date(r.event.date) > new Date());
  const past = registrations.filter((r) => r.event && new Date(r.event.date) <= new Date());

  const EventRow = ({ reg }) => {
    if (!reg.event) return null;
    const ev = reg.event;
    return (
      <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 p-5 flex flex-col sm:flex-row sm:items-center gap-4 border border-gray-100 hover:border-indigo-200">
        {/* Image thumbnail */}
        <div className="w-full sm:w-20 h-20 rounded-xl overflow-hidden bg-gradient-to-br from-indigo-400 to-purple-500 flex-shrink-0">
          {ev.imageUrl ? (
            <img src={ev.imageUrl} alt={ev.title} className="w-full h-full object-cover"
              onError={(e) => { e.target.style.display = 'none'; }} />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-2xl">🎉</div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h3 className="font-bold text-gray-800 text-base truncate">{ev.title}</h3>
            <StatusBadge date={ev.date} />
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              📅 {new Date(ev.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
            <span className="flex items-center gap-1">📍 {ev.location}</span>
          </div>
          <p className="text-xs text-gray-400 mt-1">Registered on {new Date(reg.createdAt).toLocaleDateString()}</p>
        </div>

        <Link to={`/events/${ev._id}`}
          className="flex-shrink-0 text-sm bg-indigo-50 text-indigo-600 hover:bg-indigo-100 px-4 py-2 rounded-xl font-medium transition">
          View →
        </Link>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-700 to-purple-700 text-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-extrabold mb-1">My Events</h1>
          <p className="text-indigo-200">All events you've registered for</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Total Registered', value: registrations.length, icon: '🎟️', color: 'indigo' },
            { label: 'Upcoming', value: upcoming.length, icon: '🚀', color: 'green' },
            { label: 'Completed', value: past.length, icon: '✅', color: 'gray' },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-2xl shadow p-4 flex items-center gap-3">
              <span className="text-3xl">{s.icon}</span>
              <div>
                <p className={`text-2xl font-bold text-${s.color}-600`}>{s.value}</p>
                <p className="text-xs text-gray-500">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {error && <div className="bg-red-50 border-l-4 border-red-400 text-red-700 p-4 rounded-xl mb-6 text-sm">{error}</div>}

        {loading ? <Spinner /> : registrations.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow">
            <p className="text-6xl mb-4">📭</p>
            <p className="text-gray-500 text-lg font-medium mb-2">No registrations yet</p>
            <p className="text-gray-400 text-sm mb-6">Browse events and register to see them here</p>
            <Link to="/" className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-indigo-700 transition">
              Browse Events
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {upcoming.length > 0 && (
              <section>
                <h2 className="text-lg font-bold text-gray-700 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full inline-block"></span> Upcoming Events
                </h2>
                <div className="space-y-3">{upcoming.map((r) => <EventRow key={r._id} reg={r} />)}</div>
              </section>
            )}
            {past.length > 0 && (
              <section>
                <h2 className="text-lg font-bold text-gray-700 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 bg-gray-400 rounded-full inline-block"></span> Past Events
                </h2>
                <div className="space-y-3 opacity-75">{past.map((r) => <EventRow key={r._id} reg={r} />)}</div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
