import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, X, MessageSquare, ChevronRight } from 'lucide-react';
import type { Message } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface ComposeModalProps {
  onClose: () => void;
  onSend: (msg: Message) => void;
}

function ComposeModal({ onClose, onSend }: ComposeModalProps) {
  const { state } = useApp();
  const [form, setForm] = useState({
    fromName: 'Acharya Ramanujan',
    fromRole: 'teacher' as Message['fromRole'],
    toName: '',
    subject: '',
    content: '',
    studentId: '',
  });

  const selectedStudent = state.students.find(s => s.id === form.studentId);

  function handleStudentChange(id: string) {
    const s = state.students.find(st => st.id === id);
    setForm(p => ({
      ...p,
      studentId: id,
      toName: s ? s.parentName : '',
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.subject.trim() || !form.content.trim() || !form.toName.trim()) return;
    onSend({
      id: uuidv4(),
      fromName: form.fromName.trim(),
      fromRole: form.fromRole,
      toName: form.toName.trim(),
      subject: form.subject.trim(),
      content: form.content.trim(),
      date: new Date().toISOString().split('T')[0],
      read: true,
      studentId: form.studentId || undefined,
    });
  }

  const f = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [field]: e.target.value }));

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Compose Message</h2>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg"><X size={18} /></button>
        </div>
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          <div>
            <label className="label">Regarding Student</label>
            <select className="input" value={form.studentId} onChange={e => handleStudentChange(e.target.value)}>
              <option value="">Select a student (optional)</option>
              {state.students.map(s => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">From</label>
              <input className="input" value={form.fromName} onChange={f('fromName')} placeholder="Your name" />
            </div>
            <div>
              <label className="label">To (Parent)</label>
              <input className="input" value={form.toName} onChange={f('toName')} placeholder={selectedStudent ? selectedStudent.parentName : 'Parent name'} required />
            </div>
          </div>
          <div>
            <label className="label">Subject *</label>
            <input className="input" value={form.subject} onChange={f('subject')} placeholder="Message subject" required />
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
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1 justify-center">Cancel</button>
            <button type="submit" className="btn-primary flex-1 justify-center">Send Message</button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface MessageViewProps {
  message: Message;
  onClose: () => void;
}

function MessageView({ message, onClose }: MessageViewProps) {
  const { state } = useApp();
  const student = message.studentId ? state.students.find(s => s.id === message.studentId) : null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900 truncate pr-4">{message.subject}</h2>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg flex-shrink-0"><X size={18} /></button>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
            <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 font-bold">
              {message.fromName.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-gray-800 text-sm">{message.fromName}</div>
              <div className="text-xs text-gray-400">
                To: {message.toName} ·{' '}
                {new Date(message.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
              </div>
            </div>
            <span className={`badge ${message.fromRole === 'teacher' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
              {message.fromRole}
            </span>
          </div>
          {student && (
            <div className="bg-orange-50 rounded-xl px-4 py-2.5 mb-4 text-sm text-gray-600 flex items-center gap-2">
              <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ backgroundColor: student.avatarColor }}>
                {student.name.charAt(0)}
              </div>
              Regarding: <span className="font-medium text-gray-800">{student.name}</span>
              <span className="text-gray-400">({student.grade})</span>
            </div>
          )}
          <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
          <div className="mt-5 pt-4 border-t border-gray-100">
            <button onClick={onClose} className="btn-secondary w-full justify-center">Close</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Messages() {
  const { state, dispatch } = useApp();
  const [showCompose, setShowCompose] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [tab, setTab] = useState<'inbox' | 'sent'>('inbox');

  const inbox = state.messages.filter(m => m.fromRole === 'parent').sort((a, b) => b.date.localeCompare(a.date));
  const sent = state.messages.filter(m => m.fromRole === 'teacher').sort((a, b) => b.date.localeCompare(a.date));
  const unreadCount = inbox.filter(m => !m.read).length;

  const displayed = tab === 'inbox' ? inbox : sent;

  function handleRead(msg: Message) {
    if (!msg.read) {
      dispatch({ type: 'MARK_MESSAGE_READ', payload: msg.id });
    }
    setSelectedMessage(msg);
  }

  function handleSend(msg: Message) {
    dispatch({ type: 'ADD_MESSAGE', payload: msg });
    setShowCompose(false);
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Parent–Teacher Messages</h1>
          <p className="text-sm text-gray-500 mt-0.5">Direct communication with parents</p>
        </div>
        <button onClick={() => setShowCompose(true)} className="btn-primary">
          <Plus size={16} /> Compose
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setTab('inbox')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${tab === 'inbox' ? 'bg-orange-500 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-orange-300'}`}
        >
          Inbox from Parents
          {unreadCount > 0 && (
            <span className={`text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center ${tab === 'inbox' ? 'bg-white text-orange-600' : 'bg-orange-500 text-white'}`}>
              {unreadCount}
            </span>
          )}
        </button>
        <button
          onClick={() => setTab('sent')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${tab === 'sent' ? 'bg-orange-500 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-orange-300'}`}
        >
          Sent Messages
        </button>
      </div>

      {/* Message list */}
      {displayed.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <MessageSquare size={40} className="mx-auto mb-3 opacity-30" />
          <p className="text-sm">{tab === 'inbox' ? 'No messages from parents yet.' : 'No sent messages yet.'}</p>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="divide-y divide-gray-50">
            {displayed.map(msg => {
              const student = msg.studentId ? state.students.find(s => s.id === msg.studentId) : null;
              return (
                <button
                  key={msg.id}
                  onClick={() => handleRead(msg)}
                  className={`w-full text-left px-5 py-4 flex items-start gap-4 hover:bg-gray-50 transition-colors ${!msg.read && tab === 'inbox' ? 'bg-orange-50/50' : ''}`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0 ${msg.fromRole === 'teacher' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                    {msg.fromName.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2 mb-0.5">
                      <span className={`text-sm ${!msg.read && tab === 'inbox' ? 'font-bold text-gray-900' : 'font-medium text-gray-700'}`}>
                        {tab === 'inbox' ? msg.fromName : `To: ${msg.toName}`}
                      </span>
                      {!msg.read && tab === 'inbox' && (
                        <span className="w-2 h-2 rounded-full bg-orange-500 flex-shrink-0" />
                      )}
                      <span className="text-xs text-gray-400 ml-auto flex-shrink-0">
                        {new Date(msg.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                      </span>
                    </div>
                    <div className={`text-sm truncate mb-0.5 ${!msg.read && tab === 'inbox' ? 'font-semibold text-gray-800' : 'text-gray-600'}`}>
                      {msg.subject}
                    </div>
                    <div className="flex items-center gap-2">
                      <p className="text-xs text-gray-400 truncate">{msg.content}</p>
                      {student && (
                        <span className="text-xs text-orange-500 flex-shrink-0 font-medium">· {student.name}</span>
                      )}
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-gray-300 flex-shrink-0 mt-1" />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {showCompose && <ComposeModal onClose={() => setShowCompose(false)} onSend={handleSend} />}
      {selectedMessage && <MessageView message={selectedMessage} onClose={() => setSelectedMessage(null)} />}
    </div>
  );
}
