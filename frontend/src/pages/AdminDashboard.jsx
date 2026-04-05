import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios.js';
import { useAuth } from '../context/AuthContext.jsx';
import Alert from '../components/Alert.jsx';
import Spinner from '../components/Spinner.jsx';

const emptyForm = { title: '', date: '', location: '', description: '', capacity: 100, imageUrl: '' };

export default function AdminDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!user || user.role !== 'admin') navigate('/login');
  }, [user, navigate]);

  const fetchEvents = () => {
    setLoading(true);
    api.get('/events').then((res) => setEvents(res.data)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchEvents(); }, []);

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.date) e.date = 'Date is required';
    if (!form.location.trim()) e.location = 'Location is required';
    if (!form.description.trim()) e.description = 'Description is required';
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
    setAlert({ type: '', message: '' });
    try {
      if (editingId) {
        await api.put(`/events/${editingId}`, form);
        setAlert({ type: 'success', message: 'Event updated successfully.' });
      } else {
        await api.post('/events', form);
        setAlert({ type: 'success', message: 'Event created successfully.' });
      }
      setForm(emptyForm);
      setEditingId(null);
      fetchEvents();
    } catch (err) {
      setAlert({ type: 'error', message: err.response?.data?.message || 'Operation failed.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (event) => {
    setEditingId(event._id);
    setForm({
      title: event.title,
      date: event.date?.slice(0, 16),
      location: event.location,
      description: event.description,
      capacity: event.capacity,
      imageUrl: event.imageUrl || '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event? This cannot be undone.')) return;
    try {
      await api.delete(`/events/${id}`);
      setAlert({ type: 'success', message: 'Event deleted.' });
      fetchEvents();
    } catch {
      setAlert({ type: 'error', message: 'Failed to delete event.' });
    }
  };

  const handleCancel = () => { setForm(emptyForm); setEditingId(null); setErrors({}); };

  const inputClass = (f) =>
    `w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 ${errors[f] ? 'border-red-400' : 'border-gray-300'}`;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>

      <div className="bg-white rounded-2xl shadow-md p-6 mb-10">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          {editingId ? '✏️ Edit Event' : '➕ Create New Event'}
        </h2>
        <Alert type={alert.type} message={alert.message} />
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4" noValidate>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
            <input name="title" value={form.title} onChange={handleChange} className={inputClass('title')} placeholder="Annual Tech Fest" />
            {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date & Time *</label>
            <input name="date" type="datetime-local" value={form.date} onChange={handleChange} className={inputClass('date')} />
            {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
            <input name="location" value={form.location} onChange={handleChange} className={inputClass('location')} placeholder="Main Auditorium" />
            {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
            <input name="capacity" type="number" min="1" value={form.capacity} onChange={handleChange} className={inputClass('capacity')} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Image URL (optional)</label>
            <input name="imageUrl" value={form.imageUrl} onChange={handleChange} className={inputClass('imageUrl')} placeholder="https://..." />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={3}
              className={inputClass('description')} placeholder="Describe the event..." />
            {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
          </div>
          <div className="md:col-span-2 flex gap-3">
            <button type="submit" disabled={submitting}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:opacity-50">
              {submitting ? 'Saving...' : editingId ? 'Update Event' : 'Create Event'}
            </button>
            {editingId && (
              <button type="button" onClick={handleCancel}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">All Events ({events.length})</h2>
        {loading ? <Spinner /> : events.length === 0 ? (
          <p className="text-gray-400 text-sm">No events yet. Create one above.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3">Title</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Location</th>
                  <th className="px-4 py-3">Capacity</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {events.map((ev) => (
                  <tr key={ev._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-800">{ev.title}</td>
                    <td className="px-4 py-3 text-gray-500">{new Date(ev.date).toLocaleDateString()}</td>
                    <td className="px-4 py-3 text-gray-500">{ev.location}</td>
                    <td className="px-4 py-3 text-gray-500">{ev.capacity}</td>
                    <td className="px-4 py-3 flex gap-2">
                      <button onClick={() => handleEdit(ev)} className="text-indigo-600 hover:underline text-xs font-medium">Edit</button>
                      <button onClick={() => handleDelete(ev._id)} className="text-red-500 hover:underline text-xs font-medium">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
