import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios.js';
import Spinner from '../components/Spinner.jsx';

export default function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/events/${id}`)
      .then((res) => setEvent(res.data))
      .catch(() => setError('Event not found or server error.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner />;
  if (error) return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="bg-red-50 border-l-4 border-red-400 text-red-700 p-4 rounded-xl text-sm">{error}</div>
    </div>
  );

  const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });
  const formattedTime = new Date(event.date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  const isUpcoming = new Date(event.date) > new Date();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="relative h-72 md:h-96 overflow-hidden bg-gradient-to-br from-indigo-500 to-purple-600">
        {event.imageUrl && (
          <img src={event.imageUrl} alt={event.title}
            className="w-full h-full object-cover opacity-60"
            onError={(e) => { e.target.style.display = 'none'; }} />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <Link to="/" className="text-white/70 hover:text-white text-sm mb-3 inline-flex items-center gap-1 transition">
            ← Back to Events
          </Link>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white drop-shadow-lg">{event.title}</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 grid md:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-3">About this Event</h2>
            <p className="text-gray-600 leading-relaxed">{event.description}</p>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Details card */}
          <div className="bg-white rounded-2xl shadow p-5 space-y-3">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📅</span>
              <div>
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Date</p>
                <p className="text-sm font-semibold text-gray-800">{formattedDate}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">🕐</span>
              <div>
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Time</p>
                <p className="text-sm font-semibold text-gray-800">{formattedTime}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">📍</span>
              <div>
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Location</p>
                <p className="text-sm font-semibold text-gray-800">{event.location}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">👥</span>
              <div>
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Capacity</p>
                <p className="text-sm font-semibold text-gray-800">{event.capacity} seats</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          {isUpcoming ? (
            <Link to={`/register/${event._id}`}
              className="block w-full text-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-2xl font-bold hover:from-indigo-700 hover:to-purple-700 transition shadow-lg hover:shadow-indigo-200 text-sm">
              Register Now →
            </Link>
          ) : (
            <div className="bg-gray-100 text-gray-500 text-center py-3 rounded-2xl text-sm font-medium">
              This event has ended
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
