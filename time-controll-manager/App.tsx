import React, { useState, useEffect } from 'react';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Clients } from './pages/Clients';
import { Layout } from './components/Layout';
import { AuthState, ViewState } from './types';

function App() {
  const [auth, setAuth] = useState<AuthState>({
    isAuthenticated: false,
    user: null
  });
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Acesso seguro às variáveis de ambiente
  const env = (import.meta as any).env || {};
  const ADMIN_EMAIL = env.VITE_ADMIN_EMAIL;
  const AUTH_TOKEN_VALUE = env.VITE_AUTH_TOKEN_VALUE;

  // Check for session persistence on mount (Mock)
  useEffect(() => {
    const storedAuth = sessionStorage.getItem('auth_token');
    
    // Validação básica se o token armazenado corresponde ao esperado e se as envs existem
    if (AUTH_TOKEN_VALUE && storedAuth && storedAuth === AUTH_TOKEN_VALUE) {
      setAuth({
        isAuthenticated: true,
        user: { email: ADMIN_EMAIL || 'admin', role: 'admin' }
      });
    }

    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme, ADMIN_EMAIL, AUTH_TOKEN_VALUE]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleLoginSuccess = () => {
    if (AUTH_TOKEN_VALUE) {
      sessionStorage.setItem('auth_token', AUTH_TOKEN_VALUE);
    }
    setAuth({
      isAuthenticated: true,
      user: { email: ADMIN_EMAIL || 'admin', role: 'admin' }
    });
  };

  const handleLogout = () => {
    sessionStorage.removeItem('auth_token');
    setAuth({ isAuthenticated: false, user: null });
    setCurrentView(ViewState.DASHBOARD);
  };

  if (!auth.isAuthenticated) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <Layout 
      currentView={currentView} 
      onNavigate={setCurrentView} 
      onLogout={handleLogout}
      theme={theme}
      toggleTheme={toggleTheme}
    >
      {currentView === ViewState.DASHBOARD && <Dashboard />}
      {currentView === ViewState.CLIENTS && <Clients />}
      {currentView === ViewState.SETTINGS && <div className="text-zinc-500">Configurações em desenvolvimento...</div>}
    </Layout>
  );
}

export default App;