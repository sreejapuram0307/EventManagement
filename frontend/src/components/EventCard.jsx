import React from 'react';
import { Link } from 'react-router-dom';

export default function EventCard({ event }) {
  const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
    weekday: 'short', year: 'numeric', month: 'long', day: 'numeric',
  });

  const isUpcoming = new Date(event.date) > new Date();

  return (
    <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-1">
      {/* Image with gradient overlay */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-indigo-400 to-purple-500">
        {event.imageUrl ? (
          <img src={event.imageUrl} alt={event.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => { e.target.style.display = 'none'; }} />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl">🎉</div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <span className={`absolute top-3 right-3 text-xs font-bold px-2.5 py-1 rounded-full ${isUpcoming ? 'bg-green-400 text-green-900' : 'bg-gray-400 text-gray-800'}`}>
          {isUpcoming ? 'Upcoming' : 'Past'}
        </span>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1 group-hover:text-indigo-600 transition-colors">{event.title}</h3>
        <div className="space-y-1 mb-3">
          <p className="text-sm text-indigo-600 font-medium flex items-center gap-1.5">
            <span>📅</span> {formattedDate}
          </p>
          <p className="text-sm text-gray-500 flex items-center gap-1.5">
            <span>📍</span> {event.location}
          </p>
          <p className="text-sm text-gray-500 flex items-center gap-1.5">
            <span>👥</span> {event.capacity} seats
          </p>
        </div>
        <p className="text-sm text-gray-600 line-clamp-2 mb-4">{event.description}</p>
        <Link to={`/events/${event._id}`}
          className="inline-flex items-center gap-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm px-4 py-2 rounded-xl hover:from-indigo-700 hover:to-purple-700 transition font-medium shadow-md hover:shadow-indigo-200">
          View Details <span>→</span>
        </Link>
      </div>
    </div>
  );
}
