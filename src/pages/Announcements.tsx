import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Pin, Trash2, X, Megaphone, Calendar, BookOpen, Bell, AlertCircle } from 'lucide-react';
import type { Announcement, AnnouncementType } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { GRADES } from '../data/sampleData';

const TYPE_CONFIG: Record<AnnouncementType, { label: string; color: string; icon: React.ReactNode }> = {
  announcement: { label: 'Announcement', color: 'bg-blue-100 text-blue-700', icon: <Megaphone size={12} /> },
  event: { label: 'Event', color: 'bg-purple-100 text-purple-700', icon: <Calendar size={12} /> },
  homework: { label: 'Homework', color: 'bg-yellow-100 text-yellow-700', icon: <BookOpen size={12} /> },
  notice: { label: 'Notice', color: 'bg-red-100 text-red-700', icon: <AlertCircle size={12} /> },
};

interface CreateAnnouncementModalProps {
  onClose: () => void;
  onSave: (ann: Announcement) => void;
}

function CreateAnnouncementModal({ onClose, onSave }: CreateAnnouncementModalProps) {
  const [form, setForm] = useState({
    title: '',
    content: '',
    type: 'announcement' as AnnouncementType,
    author: 'Acharya Ramanujan',
    authorRole: 'teacher' as Announcement['authorRole'],
    targetGrade: '',
    pinned: false,
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) return;
    onSave({
      id: uuidv4(),
      title: form.title.trim(),
      content: form.content.trim(),
      type: form.type,
      author: form.author.trim(),
      authorRole: form.authorRole,
      date: new Date().toISOString().split('T')[0],
      targetGrade: form.targetGrade || undefined,
      pinned: form.pinned,
    });
  }

  const f = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [field]: e.target.value }));

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">New Announcement</h2>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg"><X size={18} /></button>
        </div>
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          <div>
            <label className="label">Title *</label>
            <input className="input" value={form.title} onChange={f('title')} placeholder="Announcement title" required />
          </div>
          <div>
            <label className="label">Message *</label>
            <textarea
              className="input resize-none h-32"
              value={form.content}
              onChange={f('content')}
              placeholder="Write your message here…"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Type</label>
              <select className="input" value={form.type} onChange={f('type')}>
                {(Object.keys(TYPE_CONFIG) as AnnouncementType[]).map(t => (
                  <option key={t} value={t}>{TYPE_CONFIG[t].label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Target Level</label>
              <select className="input" value={form.targetGrade} onChange={f('targetGrade')}>
                <option value="">All Students</option>
                {GRADES.map(g => <option key={g}>{g}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Author Name</label>
              <input className="input" value={form.author} onChange={f('author')} placeholder="Your name" />
            </div>
            <div>
              <label className="label">Role</label>
              <select className="input" value={form.authorRole} onChange={f('authorRole')}>
                <option value="teacher">Teacher</option>
                <option value="admin">Admin/Coordinator</option>
                <option value="parent">Parent</option>
              </select>
            </div>
          </div>
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.pinned}
              onChange={e => setForm(p => ({ ...p, pinned: e.target.checked }))}
              className="w-4 h-4 accent-orange-500"
            />
            <span className="text-sm text-gray-700">Pin this announcement to top</span>
          </label>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1 justify-center">Cancel</button>
            <button type="submit" className="btn-primary flex-1 justify-center">Post Announcement</button>
          </div>
        </form>
      </div>
    </div>
  );
}

const FILTERS: { key: string; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'announcement', label: 'Announcements' },
  { key: 'event', label: 'Events' },
  { key: 'homework', label: 'Homework' },
  { key: 'notice', label: 'Notices' },
];

export default function Announcements() {
  const { state, dispatch } = useApp();
  const [filter, setFilter] = useState('all');
  const [showCreate, setShowCreate] = useState(false);

  const pinned = state.announcements.filter(a => a.pinned);
  const unpinned = state.announcements.filter(a => !a.pinned);

  const filtered = [...pinned, ...unpinned].filter(a => filter === 'all' || a.type === filter);

  function handlePost(ann: Announcement) {
    dispatch({ type: 'ADD_ANNOUNCEMENT', payload: ann });
    setShowCreate(false);
  }

  function handleDelete(id: string) {
    if (confirm('Delete this announcement?')) {
      dispatch({ type: 'DELETE_ANNOUNCEMENT', payload: id });
    }
  }

  function handleTogglePin(id: string) {
    dispatch({ type: 'TOGGLE_PIN', payload: id });
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Announcements</h1>
          <p className="text-sm text-gray-500 mt-0.5">Communicate with parents and students</p>
        </div>
        <button onClick={() => setShowCreate(true)} className="btn-primary">
          <Plus size={16} /> New Announcement
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {FILTERS.map(f => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              filter === f.key
                ? 'bg-orange-500 text-white'
                : 'bg-white border border-gray-200 text-gray-600 hover:border-orange-300'
            }`}
          >
            {f.label}
            <span className={`ml-1.5 text-xs ${filter === f.key ? 'text-orange-200' : 'text-gray-400'}`}>
              {f.key === 'all' ? state.announcements.length : state.announcements.filter(a => a.type === f.key).length}
            </span>
          </button>
        ))}
      </div>

      {/* Announcement list */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <Megaphone size={40} className="mx-auto mb-3 opacity-30" />
          <p className="text-sm">No announcements yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(ann => {
            const typeConf = TYPE_CONFIG[ann.type];
            return (
              <div
                key={ann.id}
                className={`card p-5 ${ann.pinned ? 'border-orange-200 bg-orange-50/30' : ''}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${typeConf.color}`}>
                    {typeConf.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-2 mb-1 flex-wrap">
                      <h3 className="font-bold text-gray-900 text-base leading-snug flex-1">{ann.title}</h3>
                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        {ann.pinned && (
                          <span className="badge bg-orange-100 text-orange-600 flex items-center gap-0.5">
                            <Pin size={10} /> Pinned
                          </span>
                        )}
                        <span className={`badge ${typeConf.color} flex items-center gap-0.5`}>
                          {typeConf.icon} {typeConf.label}
                        </span>
                        {ann.targetGrade && (
                          <span className="badge bg-gray-100 text-gray-600">{ann.targetGrade}</span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                      <span className={`px-1.5 py-0.5 rounded text-xs font-medium ${ann.authorRole === 'teacher' ? 'bg-blue-50 text-blue-600' : ann.authorRole === 'admin' ? 'bg-purple-50 text-purple-600' : 'bg-green-50 text-green-600'}`}>
                        {ann.authorRole}
                      </span>
                      <span className="font-medium text-gray-600">{ann.author}</span>
                      <span>·</span>
                      <span>{new Date(ann.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </div>

                    <p className="text-sm text-gray-600 leading-relaxed">{ann.content}</p>

                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100">
                      <button
                        onClick={() => handleTogglePin(ann.id)}
                        className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg transition-colors ${ann.pinned ? 'text-orange-600 bg-orange-100 hover:bg-orange-200' : 'text-gray-500 hover:bg-gray-100'}`}
                      >
                        <Pin size={12} />
                        {ann.pinned ? 'Unpin' : 'Pin'}
                      </button>
                      <button
                        onClick={() => handleDelete(ann.id)}
                        className="flex items-center gap-1.5 text-xs font-medium text-red-500 hover:bg-red-50 px-2.5 py-1.5 rounded-lg transition-colors"
                      >
                        <Trash2 size={12} /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showCreate && (
        <CreateAnnouncementModal onClose={() => setShowCreate(false)} onSave={handlePost} />
      )}
    </div>
  );
}
