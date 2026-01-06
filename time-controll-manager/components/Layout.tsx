import React, { useState } from 'react';
import { LayoutDashboard, Users, LogOut, Menu, X, Settings, Sun, Moon } from 'lucide-react';
import { ViewState } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  onLogout: () => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentView, onNavigate, onLogout, theme, toggleTheme }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavItem = ({ view, icon: Icon, label }: { view: ViewState; icon: any; label: string }) => (
    <button
      onClick={() => {
        onNavigate(view);
        setIsMobileMenuOpen(false);
      }}
      className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
        currentView === view
          ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/20'
          : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white'
      }`}
    >
      <Icon size={20} />
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-brand-light dark:bg-black text-zinc-900 dark:text-zinc-100 flex transition-colors duration-300">
      {/* Sidebar for Desktop */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-brand-dark md:flex transition-colors duration-300">
        <div className="flex h-20 items-center gap-3 border-b border-zinc-200 dark:border-zinc-800 px-6">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-brand-orange text-white font-bold shadow-sm">L²</div>
          <span className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white">Time Controll</span>
        </div>
        
        <nav className="flex-1 space-y-2 p-4">
          <NavItem view={ViewState.DASHBOARD} icon={LayoutDashboard} label="Dashboard" />
          <NavItem view={ViewState.CLIENTS} icon={Users} label="Clientes" />
          <div className="pt-4 mt-4 border-t border-zinc-200 dark:border-zinc-800">
             <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-zinc-400 dark:text-zinc-600 cursor-not-allowed opacity-50">
                <Settings size={20} />
                Configurações
             </button>
          </div>
        </nav>

        <div className="border-t border-zinc-200 dark:border-zinc-800 p-4 space-y-2">
          <button
            onClick={toggleTheme}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            {theme === 'dark' ? 'Modo Claro' : 'Modo Escuro'}
          </button>
          <button
            onClick={onLogout}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors"
          >
            <LogOut size={20} />
            Sair
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="fixed inset-x-0 top-0 z-30 flex h-16 items-center justify-between border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-brand-dark px-4 md:hidden transition-colors duration-300">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-brand-orange text-white font-bold">L²</div>
          <span className="font-bold text-zinc-900 dark:text-white">Time Controll</span>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="rounded-lg p-2 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/5"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-20 mt-16 bg-white/95 dark:bg-black/95 p-4 md:hidden backdrop-blur-sm transition-colors duration-300">
          <nav className="space-y-2">
            <NavItem view={ViewState.DASHBOARD} icon={LayoutDashboard} label="Dashboard" />
            <NavItem view={ViewState.CLIENTS} icon={Users} label="Clientes" />
            
            <div className="my-4 border-t border-zinc-200 dark:border-zinc-800"></div>

            <button
              onClick={() => {
                toggleTheme();
                setIsMobileMenuOpen(false);
              }}
              className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              {theme === 'dark' ? 'Modo Claro' : 'Modo Escuro'}
            </button>

            <button
              onClick={onLogout}
              className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10"
            >
              <LogOut size={20} />
              Sair
            </button>
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 pt-20 px-4 pb-8 md:pl-72 md:pt-8 overflow-x-hidden">
        <div className="mx-auto max-w-6xl">
          {children}
        </div>
      </main>
    </div>
  );
};