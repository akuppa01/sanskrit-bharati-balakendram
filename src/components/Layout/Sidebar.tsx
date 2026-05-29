import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, CalendarCheck, BookOpen, Megaphone, MessageSquare } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/students', icon: Users, label: 'Students' },
  { to: '/attendance', icon: CalendarCheck, label: 'Attendance' },
  { to: '/quizzes', icon: BookOpen, label: 'Quizzes' },
  { to: '/announcements', icon: Megaphone, label: 'Announcements' },
  { to: '/messages', icon: MessageSquare, label: 'Messages' },
];

export default function Sidebar() {
  const { state } = useApp();
  const unreadMessages = state.messages.filter(m => !m.read).length;

  return (
    <aside className="w-64 bg-gradient-to-b from-orange-500 to-orange-600 text-white flex flex-col min-h-screen flex-shrink-0">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-orange-400/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-xl font-bold">
            ॐ
          </div>
          <div>
            <div className="font-bold text-base leading-tight">Sanskrit Bharati</div>
            <div className="text-orange-200 text-xs mt-0.5">Balakendram Portal</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-0.5">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-white text-orange-600 shadow-sm'
                  : 'text-orange-100 hover:bg-white/15 hover:text-white'
              }`
            }
          >
            <span className="flex items-center gap-2.5">
              <Icon size={17} />
              {label}
            </span>
            {label === 'Messages' && unreadMessages > 0 && (
              <span className="bg-white text-orange-600 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {unreadMessages}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-orange-400/50">
        <div className="text-center">
          <div className="devanagari text-orange-200 text-sm mb-0.5">संस्कृतं भारती</div>
          <div className="text-orange-300 text-xs">Balakendram v1.0</div>
        </div>
      </div>
    </aside>
  );
}
