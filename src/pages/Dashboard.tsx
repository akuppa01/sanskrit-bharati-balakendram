import { Link } from 'react-router-dom';
import { Users, CalendarCheck, BookOpen, Megaphone, ChevronRight, TrendingUp, Clock, Pin } from 'lucide-react';
import { useApp } from '../context/AppContext';

function todayStr() {
  return new Date().toISOString().split('T')[0];
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatDayDate() {
  return new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

const TYPE_COLORS: Record<string, string> = {
  announcement: 'bg-blue-100 text-blue-700',
  event: 'bg-purple-100 text-purple-700',
  homework: 'bg-yellow-100 text-yellow-700',
  notice: 'bg-red-100 text-red-700',
};

const STATUS_COLORS = {
  present: 'bg-green-100 text-green-700',
  absent: 'bg-red-100 text-red-700',
  late: 'bg-yellow-100 text-yellow-700',
};

export default function Dashboard() {
  const { state } = useApp();
  const today = todayStr();

  const todayRecords = state.attendance.filter(a => a.date === today);
  const presentCount = todayRecords.filter(a => a.status === 'present' || a.status === 'late').length;
  const attendancePct = todayRecords.length > 0
    ? Math.round((presentCount / todayRecords.length) * 100)
    : null;

  // Last class date
  const pastDates = [...new Set(state.attendance.map(a => a.date))]
    .filter(d => d < today)
    .sort()
    .reverse();
  const lastClassDate = pastDates[0];
  const lastClassRecords = lastClassDate ? state.attendance.filter(a => a.date === lastClassDate) : [];
  const lastPresent = lastClassRecords.filter(a => a.status === 'present' || a.status === 'late').length;
  const lastPct = lastClassRecords.length > 0 ? Math.round((lastPresent / lastClassRecords.length) * 100) : null;

  // Quiz attempts stats
  const totalAttempts = state.quizAttempts.length;
  const avgScore = totalAttempts > 0
    ? Math.round(state.quizAttempts.reduce((sum, a) => sum + (a.score / a.totalQuestions) * 100, 0) / totalAttempts)
    : null;

  const recentAnnouncements = [...state.announcements]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 4);

  const unreadMessages = state.messages.filter(m => !m.read).length;

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <span className="devanagari text-2xl text-orange-500">नमस्ते</span>
          <span className="text-2xl font-bold text-gray-900">, Acharya!</span>
        </div>
        <p className="text-gray-500 text-sm">{formatDayDate()}</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <Link to="/students" className="card p-5 hover:shadow-md transition-shadow group">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
              <Users size={20} className="text-orange-600" />
            </div>
            <ChevronRight size={16} className="text-gray-300 group-hover:text-orange-400 transition-colors mt-1" />
          </div>
          <div className="text-3xl font-bold text-gray-900">{state.students.length}</div>
          <div className="text-sm text-gray-500 mt-0.5">Total Students</div>
        </Link>

        <Link to="/attendance" className="card p-5 hover:shadow-md transition-shadow group">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
              <CalendarCheck size={20} className="text-green-600" />
            </div>
            <ChevronRight size={16} className="text-gray-300 group-hover:text-green-400 transition-colors mt-1" />
          </div>
          <div className="text-3xl font-bold text-gray-900">
            {attendancePct !== null ? `${attendancePct}%` : lastPct !== null ? `${lastPct}%` : '–'}
          </div>
          <div className="text-sm text-gray-500 mt-0.5">
            {attendancePct !== null ? "Today's Attendance" : lastClassDate ? `Last Class (${formatDate(lastClassDate)})` : 'Attendance'}
          </div>
        </Link>

        <Link to="/quizzes" className="card p-5 hover:shadow-md transition-shadow group">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
              <BookOpen size={20} className="text-blue-600" />
            </div>
            <ChevronRight size={16} className="text-gray-300 group-hover:text-blue-400 transition-colors mt-1" />
          </div>
          <div className="text-3xl font-bold text-gray-900">{state.quizzes.length}</div>
          <div className="text-sm text-gray-500 mt-0.5">Vocabulary Quizzes</div>
        </Link>

        <Link to="/announcements" className="card p-5 hover:shadow-md transition-shadow group">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
              <Megaphone size={20} className="text-purple-600" />
            </div>
            <ChevronRight size={16} className="text-gray-300 group-hover:text-purple-400 transition-colors mt-1" />
          </div>
          <div className="text-3xl font-bold text-gray-900">{state.announcements.length}</div>
          <div className="text-sm text-gray-500 mt-0.5">Announcements</div>
        </Link>
      </div>

      {/* Secondary info row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
        {/* Quiz performance card */}
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp size={16} className="text-orange-500" />
            <span className="text-sm font-semibold text-gray-700">Quiz Performance</span>
          </div>
          {totalAttempts > 0 ? (
            <>
              <div className="text-3xl font-bold text-gray-900 mb-0.5">{avgScore}%</div>
              <div className="text-sm text-gray-500">avg score across {totalAttempts} attempt{totalAttempts !== 1 ? 's' : ''}</div>
              <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-orange-400 rounded-full transition-all" style={{ width: `${avgScore}%` }} />
              </div>
            </>
          ) : (
            <div className="text-sm text-gray-400 mt-2">No quizzes taken yet. Send one to your students!</div>
          )}
        </div>

        {/* Unread messages */}
        <Link to="/messages" className="card p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-2 mb-3">
            <Megaphone size={16} className="text-orange-500" />
            <span className="text-sm font-semibold text-gray-700">Parent Messages</span>
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-0.5">{unreadMessages}</div>
          <div className="text-sm text-gray-500">unread message{unreadMessages !== 1 ? 's' : ''}</div>
          <div className="mt-3 text-xs text-orange-500 font-medium">View inbox →</div>
        </Link>

        {/* Grade breakdown */}
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-3">
            <Users size={16} className="text-orange-500" />
            <span className="text-sm font-semibold text-gray-700">Students by Level</span>
          </div>
          <div className="space-y-2">
            {['Level 1', 'Level 2', 'Level 3', 'Advanced'].map(grade => {
              const count = state.students.filter(s => s.grade === grade).length;
              const pct = state.students.length > 0 ? (count / state.students.length) * 100 : 0;
              return (
                <div key={grade}>
                  <div className="flex justify-between text-xs mb-0.5">
                    <span className="text-gray-600">{grade}</span>
                    <span className="font-medium text-gray-700">{count}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-orange-400 rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom: recent class attendance + recent announcements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Last class attendance */}
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock size={15} className="text-gray-400" />
              <span className="text-sm font-semibold text-gray-700">
                Last Class Attendance
                {lastClassDate && <span className="text-gray-400 font-normal ml-1">– {formatDate(lastClassDate)}</span>}
              </span>
            </div>
            <Link to="/attendance" className="text-xs text-orange-500 hover:text-orange-600 font-medium">View all →</Link>
          </div>
          <div className="divide-y divide-gray-50 max-h-72 overflow-auto">
            {lastClassRecords.length === 0 ? (
              <div className="px-5 py-8 text-center text-sm text-gray-400">No attendance records yet.</div>
            ) : (
              lastClassRecords.map(rec => {
                const student = state.students.find(s => s.id === rec.studentId);
                if (!student) return null;
                return (
                  <div key={rec.id} className="flex items-center justify-between px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ backgroundColor: student.avatarColor }}>
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-800">{student.name}</div>
                        <div className="text-xs text-gray-400">{student.grade}</div>
                      </div>
                    </div>
                    <span className={`badge ${STATUS_COLORS[rec.status]}`}>
                      {rec.status.charAt(0).toUpperCase() + rec.status.slice(1)}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Recent announcements */}
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Megaphone size={15} className="text-gray-400" />
              <span className="text-sm font-semibold text-gray-700">Recent Announcements</span>
            </div>
            <Link to="/announcements" className="text-xs text-orange-500 hover:text-orange-600 font-medium">View all →</Link>
          </div>
          <div className="divide-y divide-gray-50">
            {recentAnnouncements.map(ann => (
              <div key={ann.id} className="px-5 py-3.5">
                <div className="flex items-start gap-2 mb-1">
                  {ann.pinned && <Pin size={12} className="text-orange-400 mt-0.5 flex-shrink-0" />}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-0.5">
                      <span className="text-sm font-medium text-gray-800 truncate">{ann.title}</span>
                      <span className={`badge ${TYPE_COLORS[ann.type]}`}>{ann.type}</span>
                    </div>
                    <div className="text-xs text-gray-400">{ann.author} · {formatDate(ann.date)}</div>
                  </div>
                </div>
                <p className="text-xs text-gray-500 line-clamp-2 mt-1">{ann.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
