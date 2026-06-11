import { Sidebar } from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
  onLogout?: () => void;
}

export function Layout({ children, onLogout }: LayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar onLogout={onLogout} />
      <main className="ml-56 min-h-screen">
        {children}
      </main>
    </div>
  );
}
