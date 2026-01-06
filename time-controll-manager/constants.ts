import { Client } from './types';

export const MOCK_CLIENTS: Client[] = [
  {
    id: '1',
    name: 'Roberto Silva',
    companyName: 'RS Móveis Planejados',
    whatsapp: '5511999998888',
    metaAdAccountId: 'act_123456789',
    minBalanceThreshold: 100,
    currentBalance: 540.20,
    isActive: true,
    lastReportSent: '2023-10-25T10:00:00Z',
    createdAt: '2023-09-01T14:00:00Z',
    balanceStatus: 'ok'
  },
  {
    id: '2',
    name: 'Ana Souza',
    companyName: 'Estética Bem Estar',
    whatsapp: '5521988887777',
    metaAdAccountId: 'act_987654321',
    minBalanceThreshold: 50,
    currentBalance: 45.00, // Low balance
    isActive: true,
    lastReportSent: '2023-10-26T09:30:00Z',
    createdAt: '2023-09-15T11:00:00Z',
    balanceStatus: 'critico'
  },
  {
    id: '3',
    name: 'Carlos Oliveira',
    companyName: 'Oliveira Motors',
    whatsapp: '5531977776666',
    metaAdAccountId: 'act_456123789',
    minBalanceThreshold: 200,
    currentBalance: 0.00,
    isActive: false,
    lastReportSent: '2023-10-20T16:00:00Z',
    createdAt: '2023-10-01T09:00:00Z',
    balanceStatus: 'critico'
  }
];

export const CHART_DATA = [
  { name: 'Seg', notifications: 4, reports: 2 },
  { name: 'Ter', notifications: 3, reports: 5 },
  { name: 'Qua', notifications: 7, reports: 8 },
  { name: 'Qui', notifications: 2, reports: 4 },
  { name: 'Sex', notifications: 6, reports: 12 },
  { name: 'Sáb', notifications: 1, reports: 1 },
  { name: 'Dom', notifications: 0, reports: 0 },
];

export const BALANCE_DATA = [
  { name: 'Saldo Crítico', value: 1 },
  { name: 'Saldo Saudável', value: 2 },
];