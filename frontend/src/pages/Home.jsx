import React, { useEffect, useState } from 'react';
import api from '../api/axios.js';
import EventCard from '../components/EventCard.jsx';
import Spinner from '../components/Spinner.jsx';

export default function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.get('/events')
      .then((res) => setEvents(res.data))
      .catch(() => setError('Failed to load events. Is the backend running?'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = events.filter((e) =>
    e.title.toLowerCase().includes(search.toLowerCase()) ||
    e.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero banner */}
      <div className="bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-600 text-white py-16 px-4 text-center">
        <h1 className="text-5xl font-extrabold mb-3 drop-shadow-lg">Discover Events</h1>
        <p className="text-indigo-200 text-lg mb-8">Register for exciting college events happening near you</p>
        <div className="max-w-lg mx-auto relative">
          <input
            type="text"
            placeholder="Search by name or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-2xl text-gray-800 text-sm shadow-xl focus:outline-none focus:ring-4 focus:ring-white/30"
          />
          <svg className="absolute left-4 top-3.5 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
          </svg>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Stats bar */}
        <div className="flex flex-wrap gap-4 mb-8">
          <div className="bg-white rounded-2xl shadow px-6 py-4 flex items-center gap-3">
            <span className="text-3xl">🎉</span>
            <div>
              <p className="text-2xl font-bold text-indigo-600">{events.length}</p>
              <p className="text-xs text-gray-500">Total Events</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow px-6 py-4 flex items-center gap-3">
            <span className="text-3xl">🚀</span>
            <div>
              <p className="text-2xl font-bold text-green-600">{events.filter(e => new Date(e.date) > new Date()).length}</p>
              <p className="text-xs text-gray-500">Upcoming</p>
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-400 text-red-700 p-4 rounded-xl mb-6 text-sm">{error}</div>
        )}

        {loading ? <Spinner /> : filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-6xl mb-4">🔍</p>
            <p className="text-gray-400 text-lg">No events found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((event) => <EventCard key={event._id} event={event} />)}
          </div>
        )}
      </div>
    </div>
  );
}
