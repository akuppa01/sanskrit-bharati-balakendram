import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Search, X, Phone, Mail, Calendar, BookOpen, ChevronDown } from 'lucide-react';
import type { Student } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { GRADES, AVATAR_COLORS } from '../data/sampleData';

const ALL_GRADES = ['All', ...GRADES];

function AttendanceBadge({ studentId }: { studentId: string }) {
  const { state } = useApp();
  const records = state.attendance.filter(a => a.studentId === studentId);
  if (records.length === 0) return <span className="text-xs text-gray-400">No records</span>;
  const present = records.filter(a => a.status === 'present' || a.status === 'late').length;
  const pct = Math.round((present / records.length) * 100);
  const color = pct >= 80 ? 'text-green-600' : pct >= 60 ? 'text-yellow-600' : 'text-red-600';
  return <span className={`text-xs font-semibold ${color}`}>{pct}% attendance</span>;
}

interface AddStudentModalProps {
  onClose: () => void;
  onSave: (student: Student) => void;
}

function AddStudentModal({ onClose, onSave }: AddStudentModalProps) {
  const [form, setForm] = useState({
    name: '', sanskritName: '', age: '', grade: 'Level 1',
    parentName: '', parentPhone: '', parentEmail: '', notes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!form.age || isNaN(Number(form.age)) || Number(form.age) < 4 || Number(form.age) > 18) e.age = 'Must be 4–18';
    if (!form.parentName.trim()) e.parentName = 'Required';
    if (!form.parentPhone.trim()) e.parentPhone = 'Required';
    return e;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    onSave({
      id: uuidv4(),
      name: form.name.trim(),
      sanskritName: form.sanskritName.trim() || form.name.trim(),
      age: Number(form.age),
      grade: form.grade,
      parentName: form.parentName.trim(),
      parentPhone: form.parentPhone.trim(),
      parentEmail: form.parentEmail.trim(),
      enrolledDate: new Date().toISOString().split('T')[0],
      avatarColor: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
      notes: form.notes.trim(),
    });
  }

  const f = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [field]: e.target.value }));

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Add New Student</h2>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg"><X size={18} /></button>
        </div>
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Student Name *</label>
              <input className={`input ${errors.name ? 'border-red-400' : ''}`} value={form.name} onChange={f('name')} placeholder="Full name" />
              {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
            </div>
            <div>
              <label className="label">Sanskrit Name</label>
              <input className="input devanagari" value={form.sanskritName} onChange={f('sanskritName')} placeholder="e.g. अर्जुनः" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Age *</label>
              <input className={`input ${errors.age ? 'border-red-400' : ''}`} type="number" min={4} max={18} value={form.age} onChange={f('age')} placeholder="Age" />
              {errors.age && <p className="text-xs text-red-500 mt-1">{errors.age}</p>}
            </div>
            <div>
              <label className="label">Level *</label>
              <select className="input" value={form.grade} onChange={f('grade')}>
                {GRADES.map(g => <option key={g}>{g}</option>)}
              </select>
            </div>
          </div>
          <hr className="border-gray-100" />
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Parent / Guardian</div>
          <div>
            <label className="label">Parent Name *</label>
            <input className={`input ${errors.parentName ? 'border-red-400' : ''}`} value={form.parentName} onChange={f('parentName')} placeholder="Parent full name" />
            {errors.parentName && <p className="text-xs text-red-500 mt-1">{errors.parentName}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Phone *</label>
              <input className={`input ${errors.parentPhone ? 'border-red-400' : ''}`} value={form.parentPhone} onChange={f('parentPhone')} placeholder="10-digit number" />
              {errors.parentPhone && <p className="text-xs text-red-500 mt-1">{errors.parentPhone}</p>}
            </div>
            <div>
              <label className="label">Email</label>
              <input className="input" type="email" value={form.parentEmail} onChange={f('parentEmail')} placeholder="parent@email.com" />
            </div>
          </div>
          <div>
            <label className="label">Notes</label>
            <textarea className="input resize-none h-16" value={form.notes} onChange={f('notes')} placeholder="Any notes about the student..." />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1 justify-center">Cancel</button>
            <button type="submit" className="btn-primary flex-1 justify-center">Add Student</button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface StudentDetailProps {
  student: Student;
  onClose: () => void;
  onDelete: (id: string) => void;
}

function StudentDetail({ student, onClose, onDelete }: StudentDetailProps) {
  const { state } = useApp();
  const records = state.attendance.filter(a => a.studentId === student.id).sort((a, b) => b.date.localeCompare(a.date));
  const present = records.filter(a => a.status === 'present' || a.status === 'late').length;
  const absent = records.filter(a => a.status === 'absent').length;
  const late = records.filter(a => a.status === 'late').length;
  const pct = records.length > 0 ? Math.round((present / records.length) * 100) : null;

  const attempts = state.quizAttempts.filter(a => a.studentId === student.id);
  const avgQuiz = attempts.length > 0
    ? Math.round(attempts.reduce((s, a) => s + (a.score / a.totalQuestions) * 100, 0) / attempts.length)
    : null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Student Profile</h2>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg"><X size={18} /></button>
        </div>
        <div className="p-6">
          {/* Avatar + name */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl font-bold flex-shrink-0" style={{ backgroundColor: student.avatarColor }}>
              {student.name.charAt(0)}
            </div>
            <div>
              <div className="text-xl font-bold text-gray-900">{student.name}</div>
              <div className="devanagari text-orange-500 text-lg">{student.sanskritName}</div>
              <div className="text-sm text-gray-500">{student.grade} · Age {student.age}</div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-green-50 rounded-xl p-3 text-center">
              <div className="text-2xl font-bold text-green-600">{pct !== null ? `${pct}%` : '–'}</div>
              <div className="text-xs text-green-700 mt-0.5">Attendance</div>
            </div>
            <div className="bg-red-50 rounded-xl p-3 text-center">
              <div className="text-2xl font-bold text-red-500">{absent}</div>
              <div className="text-xs text-red-600 mt-0.5">Absences</div>
            </div>
            <div className="bg-blue-50 rounded-xl p-3 text-center">
              <div className="text-2xl font-bold text-blue-600">{avgQuiz !== null ? `${avgQuiz}%` : '–'}</div>
              <div className="text-xs text-blue-700 mt-0.5">Quiz Avg</div>
            </div>
          </div>

          {/* Parent info */}
          <div className="space-y-2 mb-6">
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Parent / Guardian</div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <div className="w-5 text-gray-400"><BookOpen size={14} /></div>
              {student.parentName}
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <div className="w-5 text-gray-400"><Phone size={14} /></div>
              {student.parentPhone}
            </div>
            {student.parentEmail && (
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <div className="w-5 text-gray-400"><Mail size={14} /></div>
                {student.parentEmail}
              </div>
            )}
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <div className="w-5 text-gray-400"><Calendar size={14} /></div>
              Enrolled {new Date(student.enrolledDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
            </div>
          </div>

          {/* Recent attendance */}
          {records.length > 0 && (
            <div className="mb-6">
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Recent Attendance</div>
              <div className="space-y-1.5">
                {records.slice(0, 5).map(r => (
                  <div key={r.id} className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">{new Date(r.date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}</span>
                    <span className={`badge ${r.status === 'present' ? 'bg-green-100 text-green-700' : r.status === 'late' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                      {r.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {student.notes && (
            <div className="bg-orange-50 rounded-xl p-3 mb-4 text-sm text-gray-600">
              <span className="font-medium text-orange-700">Notes: </span>{student.notes}
            </div>
          )}

          <button
            onClick={() => { onDelete(student.id); onClose(); }}
            className="w-full py-2 px-4 rounded-lg border border-red-200 text-red-600 text-sm font-medium hover:bg-red-50 transition-colors"
          >
            Remove Student
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Students() {
  const { state, dispatch } = useApp();
  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState('All');
  const [showAdd, setShowAdd] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const filtered = state.students.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.parentName.toLowerCase().includes(search.toLowerCase());
    const matchGrade = gradeFilter === 'All' || s.grade === gradeFilter;
    return matchSearch && matchGrade;
  });

  function handleAdd(student: Student) {
    dispatch({ type: 'ADD_STUDENT', payload: student });
    setShowAdd(false);
  }

  function handleDelete(id: string) {
    dispatch({ type: 'DELETE_STUDENT', payload: id });
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Students</h1>
          <p className="text-sm text-gray-500 mt-0.5">{state.students.length} students enrolled</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="btn-primary">
          <Plus size={16} /> Add Student
        </button>
      </div>

      {/* Search + filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            className="input pl-9"
            placeholder="Search students or parents…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {ALL_GRADES.map(g => (
            <button
              key={g}
              onClick={() => setGradeFilter(g)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                gradeFilter === g
                  ? 'bg-orange-500 text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-orange-300'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Students grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <Users size={40} className="mx-auto mb-3 opacity-30" />
          <p className="text-sm">No students found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map(student => {
            const records = state.attendance.filter(a => a.studentId === student.id);
            const present = records.filter(a => a.status === 'present' || a.status === 'late').length;
            const pct = records.length > 0 ? Math.round((present / records.length) * 100) : null;
            return (
              <button
                key={student.id}
                onClick={() => setSelectedStudent(student)}
                className="card p-5 text-left hover:shadow-md transition-all hover:-translate-y-0.5 group"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
                    style={{ backgroundColor: student.avatarColor }}
                  >
                    {student.name.charAt(0)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-gray-900 text-sm truncate">{student.name}</div>
                    <div className="devanagari text-orange-500 text-sm">{student.sanskritName}</div>
                  </div>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-medium">{student.grade}</span>
                  <span className="text-xs text-gray-400">Age {student.age}</span>
                </div>
                <div className="flex items-center justify-between">
                  <AttendanceBadge studentId={student.id} />
                  {pct !== null && (
                    <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: pct >= 80 ? '#22c55e' : pct >= 60 ? '#eab308' : '#ef4444',
                        }}
                      />
                    </div>
                  )}
                </div>
                <div className="mt-2.5 pt-2.5 border-t border-gray-50 text-xs text-gray-400 truncate">
                  👤 {student.parentName}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {showAdd && <AddStudentModal onClose={() => setShowAdd(false)} onSave={handleAdd} />}
      {selectedStudent && (
        <StudentDetail
          student={selectedStudent}
          onClose={() => setSelectedStudent(null)}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
