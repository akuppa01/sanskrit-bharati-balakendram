export interface Student {
  id: string;
  name: string;
  sanskritName: string;
  age: number;
  grade: string;
  parentName: string;
  parentPhone: string;
  parentEmail: string;
  enrolledDate: string;
  avatarColor: string;
  notes?: string;
}

export type AttendanceStatus = 'present' | 'absent' | 'late';

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string; // YYYY-MM-DD
  status: AttendanceStatus;
}

export interface QuizQuestion {
  id: string;
  question: string;
  sanskritText: string;
  transliteration: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  questions: QuizQuestion[];
  createdAt: string;
  isBuiltIn: boolean;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  studentId: string;
  studentName: string;
  score: number;
  totalQuestions: number;
  answers: Record<string, string>;
  completedAt: string;
}

export type AnnouncementType = 'announcement' | 'event' | 'homework' | 'notice';

export interface Announcement {
  id: string;
  title: string;
  content: string;
  author: string;
  authorRole: 'teacher' | 'admin' | 'parent';
  date: string;
  type: AnnouncementType;
  pinned: boolean;
  targetGrade?: string;
}

export interface Message {
  id: string;
  fromName: string;
  fromRole: 'parent' | 'teacher';
  toName: string;
  subject: string;
  content: string;
  date: string;
  read: boolean;
  studentId?: string;
}

export interface AppState {
  students: Student[];
  attendance: AttendanceRecord[];
  quizzes: Quiz[];
  quizAttempts: QuizAttempt[];
  announcements: Announcement[];
  messages: Message[];
}
