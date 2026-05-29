import React, { createContext, useContext, useReducer, useEffect } from 'react';
import type { AppState, Student, AttendanceRecord, Quiz, QuizAttempt, Announcement, Message } from '../types';
import { sampleStudents, sampleQuizzes, sampleAnnouncements, sampleMessages, generateSampleAttendance } from '../data/sampleData';

type Action =
  | { type: 'ADD_STUDENT'; payload: Student }
  | { type: 'UPDATE_STUDENT'; payload: Student }
  | { type: 'DELETE_STUDENT'; payload: string }
  | { type: 'UPSERT_ATTENDANCE'; payload: AttendanceRecord }
  | { type: 'BULK_SAVE_ATTENDANCE'; payload: AttendanceRecord[] }
  | { type: 'ADD_QUIZ'; payload: Quiz }
  | { type: 'ADD_QUIZ_ATTEMPT'; payload: QuizAttempt }
  | { type: 'ADD_ANNOUNCEMENT'; payload: Announcement }
  | { type: 'DELETE_ANNOUNCEMENT'; payload: string }
  | { type: 'TOGGLE_PIN'; payload: string }
  | { type: 'ADD_MESSAGE'; payload: Message }
  | { type: 'MARK_MESSAGE_READ'; payload: string };

const STORAGE_KEY = 'sb_balakendram_v1';

function getInitialState(): AppState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored) as AppState;
  } catch {
    // fall through to default
  }
  const students = sampleStudents;
  return {
    students,
    attendance: generateSampleAttendance(students),
    quizzes: sampleQuizzes,
    quizAttempts: [],
    announcements: sampleAnnouncements,
    messages: sampleMessages,
  };
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'ADD_STUDENT':
      return { ...state, students: [...state.students, action.payload] };
    case 'UPDATE_STUDENT':
      return { ...state, students: state.students.map(s => s.id === action.payload.id ? action.payload : s) };
    case 'DELETE_STUDENT':
      return { ...state, students: state.students.filter(s => s.id !== action.payload) };
    case 'UPSERT_ATTENDANCE': {
      const exists = state.attendance.some(a => a.id === action.payload.id);
      return {
        ...state,
        attendance: exists
          ? state.attendance.map(a => a.id === action.payload.id ? action.payload : a)
          : [...state.attendance, action.payload],
      };
    }
    case 'BULK_SAVE_ATTENDANCE': {
      const newIds = new Set(action.payload.map(r => r.id));
      const kept = state.attendance.filter(a => !newIds.has(a.id));
      return { ...state, attendance: [...kept, ...action.payload] };
    }
    case 'ADD_QUIZ':
      return { ...state, quizzes: [...state.quizzes, action.payload] };
    case 'ADD_QUIZ_ATTEMPT':
      return { ...state, quizAttempts: [...state.quizAttempts, action.payload] };
    case 'ADD_ANNOUNCEMENT':
      return { ...state, announcements: [action.payload, ...state.announcements] };
    case 'DELETE_ANNOUNCEMENT':
      return { ...state, announcements: state.announcements.filter(a => a.id !== action.payload) };
    case 'TOGGLE_PIN':
      return { ...state, announcements: state.announcements.map(a => a.id === action.payload ? { ...a, pinned: !a.pinned } : a) };
    case 'ADD_MESSAGE':
      return { ...state, messages: [action.payload, ...state.messages] };
    case 'MARK_MESSAGE_READ':
      return { ...state, messages: state.messages.map(m => m.id === action.payload ? { ...m, read: true } : m) };
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<Action>;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, getInitialState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
