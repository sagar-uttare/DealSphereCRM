import { Search, Bell, Plus } from 'lucide-react';
import { Button } from './ui';

interface HeaderProps {
  title?: string;
  subtitle?: string;
  showSearch?: boolean;
  searchPlaceholder?: string;
  actionLabel?: string;
  onAction?: () => void;
  children?: React.ReactNode;
}

export function Header({ title, subtitle, showSearch = true, searchPlaceholder = 'Search...', actionLabel, onAction, children }: HeaderProps) {
  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          {title && <h1 className="text-2xl font-semibold text-slate-900">{title}</h1>}
          {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-3">
          {children}
          {showSearch && (
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder={searchPlaceholder}
                className="pl-9 pr-4 py-2 w-64 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}
          <button className="relative p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          {actionLabel && onAction && (
            <Button onClick={onAction}>
              <Plus className="w-4 h-4 mr-1.5" />
              {actionLabel}
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
