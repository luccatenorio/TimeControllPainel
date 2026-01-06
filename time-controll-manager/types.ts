export interface Client {
  id: string;
  name: string;
  companyName: string;
  whatsapp: string;
  metaAdAccountId: string;
  minBalanceThreshold: number;
  currentBalance: number | null; // Pode ser nulo vindo da API
  isActive: boolean;
  lastReportSent: string;
  createdAt: string;
  balanceStatus: 'ok' | 'critico' | 'sem_dados'; // Status calculados
}

export interface DashboardStats {
  totalClients: number;
  activeAutomations: number;
  lowBalanceAlertsSent: number;
  reportsSentThisWeek: number;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: {
    email: string;
    role: 'admin';
  } | null;
}

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  CLIENTS = 'CLIENTS',
  SETTINGS = 'SETTINGS'
}

// Interface for the raw API response to map from
export interface APIClientResponse {
  id: string;
  name?: string; // Campo novo mencionado
  cliente?: string; // Compatibilidade legada
  empresa: string;
  contato_nome: string;
  contato_whatsapp: string;
  conta_anuncio: string | number;
  ativo: boolean;
  limite_saldo: number;
  saldo_atual: number | null;
  saldo_status: string | null;
  created_at: string;
  observacoes?: string | null;
}