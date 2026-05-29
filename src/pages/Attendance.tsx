import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { CalendarCheck, Save, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import type { AttendanceStatus } from '../types';

function todayStr() {
  return new Date().toISOString().split('T')[0];
}

function formatDisplayDate(dateStr: string) {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });
}

const STATUS_CONFIG: Record<AttendanceStatus, { label: string; bg: string; text: string; activeBg: string }> = {
  present: { label: 'Present', bg: 'bg-gray-100', text: 'text-gray-500', activeBg: 'bg-green-500 text-white shadow-sm' },
  late: { label: 'Late', bg: 'bg-gray-100', text: 'text-gray-500', activeBg: 'bg-yellow-400 text-white shadow-sm' },
  absent: { label: 'Absent', bg: 'bg-gray-100', text: 'text-gray-500', activeBg: 'bg-red-500 text-white shadow-sm' },
};

export default function Attendance() {
  const { state, dispatch } = useApp();
  const [selectedDate, setSelectedDate] = useState(todayStr());
  const [tab, setTab] = useState<'mark' | 'history'>('mark');
  const [localStatuses, setLocalStatuses] = useState<Record<string, AttendanceStatus>>({});
  const [saved, setSaved] = useState(false);

  // Load existing records for the date into localStatuses when date changes
  const existingForDate = useMemo(
    () => state.attendance.filter(a => a.date === selectedDate),
    [state.attendance, selectedDate]
  );

  function getStatus(studentId: string): AttendanceStatus {
    if (localStatuses[studentId]) return localStatuses[studentId];
    const rec = existingForDate.find(a => a.studentId === studentId);
    return rec ? rec.status : 'present';
  }

  function setStatus(studentId: string, status: AttendanceStatus) {
    setLocalStatuses(p => ({ ...p, [studentId]: status }));
    setSaved(false);
  }

  function markAll(status: AttendanceStatus) {
    const all: Record<string, AttendanceStatus> = {};
    state.students.forEach(s => { all[s.id] = status; });
    setLocalStatuses(all);
    setSaved(false);
  }

  function handleSave() {
    const records = state.students.map(s => ({
      id: `att_${selectedDate}_${s.id}`,
      studentId: s.id,
      date: selectedDate,
      status: getStatus(s.id),
    }));
    dispatch({ type: 'BULK_SAVE_ATTENDANCE', payload: records });
    setLocalStatuses({});
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  // History data
  const allDates = [...new Set(state.attendance.map(a => a.date))].sort().reverse();

  // Stats for selected date
  const dateRecords = state.students.map(s => ({ student: s, status: getStatus(s.id) }));
  const presentCount = dateRecords.filter(r => r.status === 'present' || r.status === 'late').length;
  const absentCount = dateRecords.filter(r => r.status === 'absent').length;
  const lateCount = dateRecords.filter(r => r.status === 'late').length;

  function shiftDate(days: number) {
    const d = new Date(selectedDate + 'T00:00:00');
    d.setDate(d.getDate() + days);
    setLocalStatuses({});
    setSaved(false);
    setSelectedDate(d.toISOString().split('T')[0]);
  }

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Attendance</h1>
          <p className="text-sm text-gray-500 mt-0.5">Track student attendance for each class</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setTab('mark')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${tab === 'mark' ? 'bg-orange-500 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-orange-300'}`}
          >
            Mark Attendance
          </button>
          <button
            onClick={() => setTab('history')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${tab === 'history' ? 'bg-orange-500 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-orange-300'}`}
          >
            History
          </button>
        </div>
      </div>

      {tab === 'mark' && (
        <>
          {/* Date navigation */}
          <div className="card p-4 mb-5">
            <div className="flex items-center gap-4">
              <button onClick={() => shiftDate(-7)} className="p-2 hover:bg-gray-100 rounded-lg text-gray-500">
                <ChevronLeft size={18} />
              </button>
              <div className="flex-1 text-center">
                <div className="font-semibold text-gray-900">{formatDisplayDate(selectedDate)}</div>
                {selectedDate === todayStr() && (
                  <span className="text-xs text-orange-500 font-medium">Today</span>
                )}
              </div>
              <button
                onClick={() => shiftDate(7)}
                disabled={selectedDate >= todayStr()}
                className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 disabled:opacity-30"
              >
                <ChevronRight size={18} />
              </button>
              <input
                type="date"
                max={todayStr()}
                value={selectedDate}
                onChange={e => { setSelectedDate(e.target.value); setLocalStatuses({}); setSaved(false); }}
                className="input w-auto text-sm"
              />
            </div>
          </div>

          {/* Summary strip */}
          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="card p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{presentCount}</div>
              <div className="text-xs text-gray-500 mt-0.5">Present</div>
            </div>
            <div className="card p-4 text-center">
              <div className="text-2xl font-bold text-yellow-500">{lateCount}</div>
              <div className="text-xs text-gray-500 mt-0.5">Late</div>
            </div>
            <div className="card p-4 text-center">
              <div className="text-2xl font-bold text-red-500">{absentCount}</div>
              <div className="text-xs text-gray-500 mt-0.5">Absent</div>
            </div>
          </div>

          {/* Quick actions */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-sm text-gray-500">Mark all:</span>
            <button onClick={() => markAll('present')} className="text-xs px-3 py-1.5 rounded-lg bg-green-100 text-green-700 font-medium hover:bg-green-200 transition-colors">All Present</button>
            <button onClick={() => markAll('absent')} className="text-xs px-3 py-1.5 rounded-lg bg-red-100 text-red-700 font-medium hover:bg-red-200 transition-colors">All Absent</button>
          </div>

          {/* Student list */}
          {state.students.length === 0 ? (
            <div className="text-center py-12 text-gray-400">No students enrolled yet.</div>
          ) : (
            <div className="space-y-2">
              {state.students.map(student => {
                const status = getStatus(student.id);
                return (
                  <div key={student.id} className="card px-4 py-3 flex items-center gap-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0"
                      style={{ backgroundColor: student.avatarColor }}
                    >
                      {student.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-gray-900 text-sm">{student.name}</div>
                      <div className="text-xs text-gray-400">{student.grade}</div>
                    </div>
                    <div className="flex gap-2">
                      {(['present', 'late', 'absent'] as AttendanceStatus[]).map(s => (
                        <button
                          key={s}
                          onClick={() => setStatus(student.id, s)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 ${
                            status === s ? STATUS_CONFIG[s].activeBg : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                          }`}
                        >
                          {STATUS_CONFIG[s].label}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Save button */}
          {state.students.length > 0 && (
            <div className="mt-5 flex items-center gap-3">
              <button onClick={handleSave} className="btn-primary">
                <Save size={16} /> Save Attendance
              </button>
              {saved && (
                <span className="flex items-center gap-1.5 text-sm text-green-600 font-medium">
                  <CheckCircle size={15} /> Attendance saved!
                </span>
              )}
            </div>
          )}
        </>
      )}

      {tab === 'history' && (
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 bg-gray-50">
            <div className="flex items-center gap-8 text-xs font-semibold text-gray-500 uppercase tracking-wide">
              <span className="w-36">Date</span>
              <span className="w-20 text-center text-green-600">Present</span>
              <span className="w-20 text-center text-yellow-600">Late</span>
              <span className="w-20 text-center text-red-600">Absent</span>
              <span className="flex-1 text-right">Rate</span>
            </div>
          </div>
          {allDates.length === 0 ? (
            <div className="py-12 text-center text-sm text-gray-400">No attendance history yet.</div>
          ) : (
            <div className="divide-y divide-gray-50">
              {allDates.map(date => {
                const recs = state.attendance.filter(a => a.date === date);
                const p = recs.filter(a => a.status === 'present' || a.status === 'late').length;
                const l = recs.filter(a => a.status === 'late').length;
                const ab = recs.filter(a => a.status === 'absent').length;
                const rate = recs.length > 0 ? Math.round((p / recs.length) * 100) : 0;
                return (
                  <div
                    key={date}
                    className="px-5 py-3.5 flex items-center gap-8 hover:bg-gray-50 cursor-pointer transition-colors"
                    onClick={() => { setSelectedDate(date); setTab('mark'); }}
                  >
                    <span className="w-36 text-sm font-medium text-gray-700">
                      {new Date(date + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                    <span className="w-20 text-center text-sm font-semibold text-green-600">{p}</span>
                    <span className="w-20 text-center text-sm font-semibold text-yellow-500">{l}</span>
                    <span className="w-20 text-center text-sm font-semibold text-red-500">{ab}</span>
                    <div className="flex-1 flex items-center justify-end gap-2">
                      <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${rate}%`, backgroundColor: rate >= 80 ? '#22c55e' : rate >= 60 ? '#eab308' : '#ef4444' }}
                        />
                      </div>
                      <span className={`text-sm font-bold w-10 text-right ${rate >= 80 ? 'text-green-600' : rate >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
                        {rate}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
