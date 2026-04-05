import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios.js';
import Spinner from '../components/Spinner.jsx';

export default function Register() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ studentName: '', studentEmail: '', studentPhone: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    api.get(`/events/${id}`)
      .then((res) => setEvent(res.data))
      .catch(() => setError('Event not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  const validate = () => {
    const e = {};
    if (!form.studentName.trim()) e.studentName = 'Name is required';
    if (!form.studentEmail.trim()) e.studentEmail = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.studentEmail)) e.studentEmail = 'Enter a valid email';
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length > 0) return setErrors(v);
    setSubmitting(true);
    setError('');
    try {
      await api.post('/register', { eventId: id, ...form });
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Spinner />;

  // Success state
  if (success) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl shadow-xl p-10 max-w-md w-full text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-extrabold text-gray-800 mb-2">You're registered!</h2>
        <p className="text-gray-500 mb-6">See you at <span className="font-semibold text-indigo-600">{event?.title}</span></p>
        <div className="flex gap-3 justify-center">
          <Link to="/" className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-indigo-700 transition text-sm">
            Browse More
          </Link>
          <Link to="/my-events" className="bg-gray-100 text-gray-700 px-5 py-2.5 rounded-xl font-semibold hover:bg-gray-200 transition text-sm">
            My Events
          </Link>
        </div>
      </div>
    </div>
  );

  const inputClass = (f) =>
    `w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${errors[f] ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50 focus:bg-white'}`;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <Link to={`/events/${id}`} className="text-indigo-600 text-sm hover:underline mb-4 inline-flex items-center gap-1">
          ← Back to Event
        </Link>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-5 text-white">
            <p className="text-indigo-200 text-xs font-medium uppercase tracking-widest mb-1">Registration</p>
            <h2 className="text-xl font-extrabold">{event?.title}</h2>
            {event && (
              <p className="text-indigo-200 text-sm mt-1">
                📅 {new Date(event.date).toLocaleDateString()} · 📍 {event.location}
              </p>
            )}
          </div>

          <div className="p-6">
            {error && (
              <div className="bg-red-50 border-l-4 border-red-400 text-red-700 p-3 rounded-xl text-sm mb-4">{error}</div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name *</label>
                <input name="studentName" value={form.studentName} onChange={handleChange}
                  className={inputClass('studentName')} placeholder="Jane Doe" />
                {errors.studentName && <p className="text-red-500 text-xs mt-1">{errors.studentName}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address *</label>
                <input name="studentEmail" type="email" value={form.studentEmail} onChange={handleChange}
                  className={inputClass('studentEmail')} placeholder="jane@college.edu" />
                {errors.studentEmail && <p className="text-red-500 text-xs mt-1">{errors.studentEmail}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone <span className="text-gray-400 font-normal">(optional)</span></label>
                <input name="studentPhone" value={form.studentPhone} onChange={handleChange}
                  className={inputClass('studentPhone')} placeholder="+1 555 000 0000" />
              </div>
              <button type="submit" disabled={submitting}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition shadow-md disabled:opacity-50 mt-2">
                {submitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Registering...
                  </span>
                ) : 'Register Now'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
