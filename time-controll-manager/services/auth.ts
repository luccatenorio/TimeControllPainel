export const login = async (email: string, password: string): Promise<boolean> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));

  const env = (import.meta as any).env || {};
  const ADMIN_EMAIL = env.VITE_ADMIN_EMAIL;

  // Se a variável de ambiente não estiver definida, o login falha por segurança
  if (!ADMIN_EMAIL) {
    console.warn('VITE_ADMIN_EMAIL não configurado.');
    return false;
  }

  // Hardcoded check for demo security simulation
  // In production, this would hit a real backend API
  if (email === ADMIN_EMAIL && password === '-') {
    return true;
  }
  return false;
};