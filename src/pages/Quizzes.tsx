import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BookOpen, Play, Trophy, X, ChevronRight, Star, Plus, Check, ArrowLeft } from 'lucide-react';
import type { Quiz, QuizAttempt, QuizQuestion } from '../types';
import { v4 as uuidv4 } from 'uuid';

const LEVEL_COLORS = {
  beginner: 'bg-green-100 text-green-700',
  intermediate: 'bg-blue-100 text-blue-700',
  advanced: 'bg-purple-100 text-purple-700',
};

const CATEGORY_COLORS: Record<string, string> = {
  Vocabulary: 'bg-orange-100 text-orange-700',
  Numbers: 'bg-teal-100 text-teal-700',
  Grammar: 'bg-indigo-100 text-indigo-700',
};

// ─── Quiz Taker Component ───────────────────────────────────────────────────
type TakerState = 'select-student' | 'in-progress' | 'complete';

interface QuizTakerProps {
  quiz: Quiz;
  onClose: () => void;
  onComplete: (attempt: QuizAttempt) => void;
}

function QuizTaker({ quiz, onClose, onComplete }: QuizTakerProps) {
  const { state } = useApp();
  const [takerState, setTakerState] = useState<TakerState>('select-student');
  const [studentId, setStudentId] = useState('');
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);

  const question: QuizQuestion = quiz.questions[currentQ];
  const totalQ = quiz.questions.length;
  const isLast = currentQ === totalQ - 1;

  const studentName = state.students.find(s => s.id === studentId)?.name || 'Student';

  function startQuiz() {
    if (!studentId) return;
    setTakerState('in-progress');
    setCurrentQ(0);
    setAnswers({});
    setSelected(null);
    setRevealed(false);
  }

  function handleOptionClick(option: string) {
    if (revealed) return;
    setSelected(option);
    setRevealed(true);
    setAnswers(p => ({ ...p, [question.id]: option }));
  }

  function handleNext() {
    if (isLast) {
      const score = Object.entries({ ...answers, [question.id]: selected || '' }).filter(
        ([qid, ans]) => {
          const q = quiz.questions.find(q => q.id === qid);
          return q && ans === q.correctAnswer;
        }
      ).length;
      const attempt: QuizAttempt = {
        id: uuidv4(),
        quizId: quiz.id,
        studentId,
        studentName,
        score,
        totalQuestions: totalQ,
        answers: { ...answers, [question.id]: selected || '' },
        completedAt: new Date().toISOString(),
      };
      onComplete(attempt);
      setTakerState('complete');
    } else {
      setCurrentQ(p => p + 1);
      setSelected(null);
      setRevealed(false);
    }
  }

  const finalScore = Object.entries(answers).filter(([qid, ans]) => {
    const q = quiz.questions.find(q => q.id === qid);
    return q && ans === q.correctAnswer;
  }).length;
  const scorePct = Math.round((finalScore / totalQ) * 100);

  // Select student screen
  if (takerState === 'select-student') {
    return (
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">Start Quiz</h2>
            <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg"><X size={18} /></button>
          </div>
          <div className="p-6">
            <div className="mb-4">
              <div className="devanagari text-xl text-orange-500 mb-1">{quiz.title}</div>
              <p className="text-sm text-gray-500">{quiz.description}</p>
              <div className="flex gap-2 mt-2">
                <span className={`badge ${LEVEL_COLORS[quiz.level]}`}>{quiz.level}</span>
                <span className="badge bg-gray-100 text-gray-600">{totalQ} questions</span>
              </div>
            </div>
            <div className="mb-5">
              <label className="label">Select Student</label>
              <select
                className="input"
                value={studentId}
                onChange={e => setStudentId(e.target.value)}
              >
                <option value="">Choose a student…</option>
                {state.students.map(s => (
                  <option key={s.id} value={s.id}>{s.name} ({s.grade})</option>
                ))}
              </select>
            </div>
            <button
              onClick={startQuiz}
              disabled={!studentId}
              className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Play size={16} /> Start Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  // In-progress screen
  if (takerState === 'in-progress') {
    const isCorrect = selected === question.correctAnswer;
    const progress = ((currentQ + (revealed ? 1 : 0)) / totalQ) * 100;

    return (
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
          {/* Header */}
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400"><ArrowLeft size={16} /></button>
              <div>
                <div className="text-sm font-semibold text-gray-700">{studentName}</div>
                <div className="text-xs text-gray-400">{quiz.title}</div>
              </div>
            </div>
            <div className="text-sm font-medium text-gray-500">{currentQ + 1} / {totalQ}</div>
          </div>

          {/* Progress bar */}
          <div className="h-1 bg-gray-100">
            <div className="h-full bg-orange-400 transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>

          <div className="p-6">
            {/* Sanskrit word display */}
            <div className="text-center mb-6">
              <div className="devanagari text-5xl text-orange-500 mb-1">{question.sanskritText}</div>
              <div className="text-gray-400 text-sm italic">{question.transliteration}</div>
            </div>

            {/* Question */}
            <p className="text-gray-800 font-medium mb-4 text-center">{question.question}</p>

            {/* Options */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              {question.options.map(opt => {
                let cls = 'border-2 border-gray-200 bg-white text-gray-700 hover:border-orange-300';
                if (revealed) {
                  if (opt === question.correctAnswer) cls = 'border-2 border-green-400 bg-green-50 text-green-800 font-semibold';
                  else if (opt === selected && opt !== question.correctAnswer) cls = 'border-2 border-red-400 bg-red-50 text-red-700';
                  else cls = 'border-2 border-gray-100 bg-gray-50 text-gray-400';
                } else if (opt === selected) {
                  cls = 'border-2 border-orange-400 bg-orange-50 text-orange-800';
                }
                return (
                  <button
                    key={opt}
                    onClick={() => handleOptionClick(opt)}
                    className={`devanagari p-3 rounded-xl text-base text-center transition-all duration-150 ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            {revealed && (
              <div className={`rounded-xl p-3 mb-4 text-sm ${isCorrect ? 'bg-green-50 text-green-800' : 'bg-orange-50 text-orange-800'}`}>
                {isCorrect ? '✓ Correct! ' : '✗ Not quite. '}{question.explanation}
              </div>
            )}

            <button
              onClick={revealed ? handleNext : () => {}}
              disabled={!revealed}
              className="btn-primary w-full justify-center disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {isLast ? 'Finish Quiz' : 'Next Question'} <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Complete screen
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md text-center">
        <div className="p-8">
          <div className="w-20 h-20 rounded-full bg-orange-100 flex items-center justify-center mx-auto mb-4">
            <Trophy size={36} className="text-orange-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">Quiz Complete!</h2>
          <p className="text-gray-500 text-sm mb-6">{studentName}</p>

          <div className={`text-6xl font-bold mb-2 ${scorePct >= 80 ? 'text-green-500' : scorePct >= 60 ? 'text-yellow-500' : 'text-red-500'}`}>
            {scorePct}%
          </div>
          <p className="text-gray-500 mb-6">{finalScore} out of {totalQ} correct</p>

          {/* Stars */}
          <div className="flex justify-center gap-1 mb-6">
            {[1, 2, 3].map(star => (
              <Star
                key={star}
                size={28}
                className={star <= Math.ceil(scorePct / 34) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200 fill-gray-200'}
              />
            ))}
          </div>

          <div className={`inline-block px-4 py-2 rounded-xl text-sm font-medium mb-6 ${
            scorePct >= 80 ? 'bg-green-100 text-green-700' :
            scorePct >= 60 ? 'bg-yellow-100 text-yellow-700' :
            'bg-orange-100 text-orange-700'
          }`}>
            {scorePct >= 80 ? '🎉 Excellent work!' : scorePct >= 60 ? '👍 Good effort, keep practicing!' : '📚 Keep studying — you\'ll get there!'}
          </div>

          <div className="flex gap-3">
            <button onClick={onClose} className="btn-secondary flex-1 justify-center">Done</button>
            <button
              onClick={() => { setTakerState('select-student'); setAnswers({}); setSelected(null); setRevealed(false); setCurrentQ(0); }}
              className="btn-primary flex-1 justify-center"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Create Quiz Modal ──────────────────────────────────────────────────────
interface CreateQuizModalProps {
  onClose: () => void;
  onSave: (quiz: Quiz) => void;
}

function CreateQuizModal({ onClose, onSave }: CreateQuizModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [level, setLevel] = useState<Quiz['level']>('beginner');
  const [category, setCategory] = useState('Vocabulary');
  const [questions, setQuestions] = useState([
    { id: uuidv4(), question: '', sanskritText: '', transliteration: '', options: ['', '', '', ''], correctAnswer: '', explanation: '' },
  ]);

  function addQuestion() {
    setQuestions(p => [...p, { id: uuidv4(), question: '', sanskritText: '', transliteration: '', options: ['', '', '', ''], correctAnswer: '', explanation: '' }]);
  }

  function removeQuestion(id: string) {
    setQuestions(p => p.filter(q => q.id !== id));
  }

  function updateQ(id: string, field: string, value: string) {
    setQuestions(p => p.map(q => q.id === id ? { ...q, [field]: value } : q));
  }

  function updateOption(id: string, idx: number, value: string) {
    setQuestions(p => p.map(q => q.id === id ? { ...q, options: q.options.map((o, i) => i === idx ? value : o) } : q));
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || questions.length === 0) return;
    onSave({
      id: uuidv4(),
      title: title.trim(),
      description: description.trim(),
      level,
      category,
      questions: questions.filter(q => q.question.trim() && q.correctAnswer.trim()),
      createdAt: new Date().toISOString().split('T')[0],
      isBuiltIn: false,
    });
  }

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
          <h2 className="text-lg font-bold text-gray-900">Create Custom Quiz</h2>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg"><X size={18} /></button>
        </div>
        <form onSubmit={handleSave} className="p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="label">Quiz Title *</label>
              <input className="input" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Body Parts (अङ्गानि)" required />
            </div>
            <div className="col-span-2">
              <label className="label">Description</label>
              <input className="input" value={description} onChange={e => setDescription(e.target.value)} placeholder="Brief description of this quiz" />
            </div>
            <div>
              <label className="label">Level</label>
              <select className="input" value={level} onChange={e => setLevel(e.target.value as Quiz['level'])}>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            <div>
              <label className="label">Category</label>
              <input className="input" value={category} onChange={e => setCategory(e.target.value)} placeholder="e.g. Vocabulary, Grammar" />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="label mb-0">Questions</label>
              <button type="button" onClick={addQuestion} className="text-xs text-orange-500 font-medium flex items-center gap-1 hover:text-orange-600">
                <Plus size={13} /> Add Question
              </button>
            </div>
            <div className="space-y-4">
              {questions.map((q, qi) => (
                <div key={q.id} className="border border-gray-200 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-gray-400">Q{qi + 1}</span>
                    {questions.length > 1 && (
                      <button type="button" onClick={() => removeQuestion(q.id)} className="text-red-400 hover:text-red-600 p-0.5">
                        <X size={13} />
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input className="input devanagari" placeholder="Sanskrit text (e.g. हस्तः)" value={q.sanskritText} onChange={e => updateQ(q.id, 'sanskritText', e.target.value)} />
                    <input className="input" placeholder="Transliteration (e.g. hastaḥ)" value={q.transliteration} onChange={e => updateQ(q.id, 'transliteration', e.target.value)} />
                  </div>
                  <input className="input" placeholder="Question text" value={q.question} onChange={e => updateQ(q.id, 'question', e.target.value)} />
                  <div className="grid grid-cols-2 gap-2">
                    {q.options.map((opt, oi) => (
                      <input key={oi} className="input text-sm" placeholder={`Option ${oi + 1}`} value={opt} onChange={e => updateOption(q.id, oi, e.target.value)} />
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="label text-xs">Correct Answer</label>
                      <input className="input text-sm" placeholder="Exact correct option text" value={q.correctAnswer} onChange={e => updateQ(q.id, 'correctAnswer', e.target.value)} />
                    </div>
                    <div>
                      <label className="label text-xs">Explanation (optional)</label>
                      <input className="input text-sm" placeholder="Explain the answer" value={q.explanation} onChange={e => updateQ(q.id, 'explanation', e.target.value)} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1 justify-center">Cancel</button>
            <button type="submit" className="btn-primary flex-1 justify-center">
              <Check size={15} /> Save Quiz
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── Main Quizzes Page ──────────────────────────────────────────────────────
export default function Quizzes() {
  const { state, dispatch } = useApp();
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [levelFilter, setLevelFilter] = useState<string>('all');

  const levels = ['all', 'beginner', 'intermediate', 'advanced'];

  const filtered = state.quizzes.filter(q =>
    levelFilter === 'all' || q.level === levelFilter
  );

  function handleComplete(attempt: QuizAttempt) {
    dispatch({ type: 'ADD_QUIZ_ATTEMPT', payload: attempt });
  }

  function handleCreateQuiz(quiz: Quiz) {
    dispatch({ type: 'ADD_QUIZ', payload: quiz });
    setShowCreate(false);
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Sanskrit Vocabulary Quizzes</h1>
          <p className="text-sm text-gray-500 mt-0.5">{state.quizzes.length} quizzes · {state.quizAttempts.length} attempts total</p>
        </div>
        <button onClick={() => setShowCreate(true)} className="btn-primary">
          <Plus size={16} /> Create Quiz
        </button>
      </div>

      {/* Level filter */}
      <div className="flex gap-2 mb-6">
        {levels.map(l => (
          <button
            key={l}
            onClick={() => setLevelFilter(l)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors capitalize ${
              levelFilter === l
                ? 'bg-orange-500 text-white'
                : 'bg-white border border-gray-200 text-gray-600 hover:border-orange-300'
            }`}
          >
            {l === 'all' ? 'All Levels' : l}
          </button>
        ))}
      </div>

      {/* Recent scores banner */}
      {state.quizAttempts.length > 0 && (
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-5 mb-6 text-white">
          <div className="flex items-center gap-4">
            <Trophy size={28} className="opacity-90" />
            <div>
              <div className="font-bold text-lg">Recent Activity</div>
              <div className="text-orange-100 text-sm">
                {state.quizAttempts.slice(-1)[0]?.studentName} just scored {
                  Math.round((state.quizAttempts.slice(-1)[0]?.score / state.quizAttempts.slice(-1)[0]?.totalQuestions) * 100)
                }% on {state.quizzes.find(q => q.id === state.quizAttempts.slice(-1)[0]?.quizId)?.title}
              </div>
            </div>
            <div className="ml-auto text-right">
              <div className="text-3xl font-bold">{state.quizAttempts.length}</div>
              <div className="text-orange-200 text-xs">total attempts</div>
            </div>
          </div>
        </div>
      )}

      {/* Quiz grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map(quiz => {
          const attempts = state.quizAttempts.filter(a => a.quizId === quiz.id);
          const avgScore = attempts.length > 0
            ? Math.round(attempts.reduce((s, a) => s + (a.score / a.totalQuestions) * 100, 0) / attempts.length)
            : null;

          return (
            <div key={quiz.id} className="card p-5 hover:shadow-md transition-all hover:-translate-y-0.5 flex flex-col">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
                  <BookOpen size={20} className="text-orange-500" />
                </div>
                <div className="flex gap-1.5 flex-wrap justify-end">
                  {quiz.isBuiltIn && <span className="badge bg-gray-100 text-gray-500">Built-in</span>}
                  <span className={`badge ${LEVEL_COLORS[quiz.level]}`}>{quiz.level}</span>
                </div>
              </div>

              <h3 className="font-bold text-gray-900 text-base mb-1">{quiz.title}</h3>
              <p className="text-xs text-gray-500 mb-3 flex-1">{quiz.description}</p>

              <div className="flex items-center gap-2 mb-4">
                <span className={`badge ${CATEGORY_COLORS[quiz.category] || 'bg-gray-100 text-gray-600'}`}>{quiz.category}</span>
                <span className="text-xs text-gray-400">{quiz.questions.length} questions</span>
              </div>

              {avgScore !== null && (
                <div className="mb-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-500">Avg score ({attempts.length} attempts)</span>
                    <span className="font-semibold text-gray-700">{avgScore}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${avgScore}%`,
                        backgroundColor: avgScore >= 80 ? '#22c55e' : avgScore >= 60 ? '#eab308' : '#ef4444',
                      }}
                    />
                  </div>
                </div>
              )}

              <button
                onClick={() => setActiveQuiz(quiz)}
                className="btn-primary w-full justify-center mt-auto"
              >
                <Play size={15} /> Start Quiz
              </button>
            </div>
          );
        })}
      </div>

      {/* Leaderboard / Recent attempts */}
      {state.quizAttempts.length > 0 && (
        <div className="mt-8 card overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="font-bold text-gray-900">Recent Attempts</h2>
          </div>
          <div className="divide-y divide-gray-50">
            {[...state.quizAttempts].reverse().slice(0, 8).map(attempt => {
              const quiz = state.quizzes.find(q => q.id === attempt.quizId);
              const pct = Math.round((attempt.score / attempt.totalQuestions) * 100);
              return (
                <div key={attempt.id} className="px-5 py-3 flex items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-800">{attempt.studentName}</div>
                    <div className="text-xs text-gray-400">{quiz?.title}</div>
                  </div>
                  <div className={`font-bold text-sm ${pct >= 80 ? 'text-green-600' : pct >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
                    {pct}%
                  </div>
                  <div className="text-xs text-gray-400">
                    {new Date(attempt.completedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeQuiz && (
        <QuizTaker
          quiz={activeQuiz}
          onClose={() => setActiveQuiz(null)}
          onComplete={(attempt) => { handleComplete(attempt); }}
        />
      )}
      {showCreate && (
        <CreateQuizModal onClose={() => setShowCreate(false)} onSave={handleCreateQuiz} />
      )}
    </div>
  );
}
