import { Link, useLocation } from 'react-router-dom';
import { cn } from '../utils/cn';
import {
  LayoutDashboard,
  Building2,
  Users,
  GitBranch,
  Target,
  Activity,
  Megaphone,
  CheckSquare,
  Calendar,
  Settings,
  HelpCircle,
  Briefcase,
  LogOut,
} from 'lucide-react';

interface SidebarProps {
  onLogout?: () => void;
}

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { label: 'Companies', icon: Building2, path: '/companies' },
  { label: 'Contacts', icon: Users, path: '/contacts' },
  { label: 'Pipeline', icon: GitBranch, path: '/pipeline' },
  { label: 'Leads', icon: Target, path: '/leads' },
  { label: 'Activities', icon: Activity, path: '/activities' },
  { label: 'Campaigns', icon: Megaphone, path: '/campaigns' },
  { label: 'Tasks', icon: CheckSquare, path: '/tasks' },
  { label: 'Meetings', icon: Calendar, path: '/meetings' },
];

const settingsItems = [
  { label: 'Settings', icon: Settings, path: '/settings' },
  { label: 'Help & Support', icon: HelpCircle, path: '/help' },
];

export function Sidebar({ onLogout }: SidebarProps) {
  const location = useLocation();

  return (
    <aside className="w-56 bg-slate-900 text-white flex flex-col min-h-screen fixed left-0 top-0 z-50">
      <div className="p-4 flex items-center gap-3 border-b border-slate-800">
        <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center">
          <Briefcase className="w-5 h-5 text-white" />
        </div>
        <span className="text-lg font-semibold">DealFlow</span>
      </div>

      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        <div className="px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">Main</div>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              )}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </Link>
          );
        })}

        <div className="px-3 mt-6 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">Settings</div>
        {settingsItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              )}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center text-sm font-medium">
              JH
            </div>
            <div>
              <div className="text-sm font-medium">James Harlow</div>
              <div className="text-xs text-slate-400">Senior Analyst</div>
            </div>
          </div>
          {onLogout && (
            <button onClick={onLogout} className="text-slate-400 hover:text-white transition-colors">
              <LogOut className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
