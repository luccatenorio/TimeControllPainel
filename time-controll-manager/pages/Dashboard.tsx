import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { Users, Activity, AlertTriangle, Send } from 'lucide-react';
import { CHART_DATA, BALANCE_DATA, MOCK_CLIENTS } from '../constants';

const COLORS = ['#ef4444', '#22c55e'];

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode; change?: string }> = ({ title, value, icon, change }) => (
  <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-brand-gray p-6 shadow-sm transition-colors duration-300">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{title}</p>
        <p className="mt-2 text-3xl font-bold text-zinc-900 dark:text-white">{value}</p>
      </div>
      <div className="rounded-lg bg-orange-50 dark:bg-zinc-800 p-3 text-brand-orange">
        {icon}
      </div>
    </div>
    {change && (
      <div className="mt-4 flex items-center text-sm">
        <span className="text-green-500 font-medium">{change}</span>
        <span className="ml-2 text-zinc-400 dark:text-zinc-500">vs. mês anterior</span>
      </div>
    )}
  </div>
);

export const Dashboard: React.FC = () => {
  const activeClients = MOCK_CLIENTS.filter(c => c.isActive).length;
  const lowBalanceClients = MOCK_CLIENTS.filter(c => c.currentBalance < c.minBalanceThreshold).length;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Visão Geral</h1>
        <div className="rounded-full bg-brand-orange/10 px-3 py-1 text-sm text-brand-orange border border-brand-orange/20">
          Atualizado agora
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="Total de Clientes" 
          value={MOCK_CLIENTS.length} 
          icon={<Users size={24} />}
          change="+12%"
        />
        <StatCard 
          title="Automações Ativas" 
          value={activeClients} 
          icon={<Activity size={24} />}
          change="+5%"
        />
        <StatCard 
          title="Alertas de Saldo" 
          value={lowBalanceClients} 
          icon={<AlertTriangle size={24} />}
        />
        <StatCard 
          title="Relatórios Enviados" 
          value="142" 
          icon={<Send size={24} />}
          change="+18%"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Chart 1: Activity */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-brand-gray p-6 shadow-sm transition-colors duration-300">
          <h3 className="mb-6 text-lg font-semibold text-zinc-900 dark:text-white">Atividade da Semana</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#555" opacity={0.2} vertical={false} />
                <XAxis dataKey="name" stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', border: '1px solid #333', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                  cursor={{fill: 'rgba(255, 84, 0, 0.1)'}}
                />
                <Bar dataKey="notifications" name="Alertas" fill="#FF5400" radius={[4, 4, 0, 0]} />
                <Bar dataKey="reports" name="Relatórios" fill="#71717a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Balance Health */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-brand-gray p-6 shadow-sm transition-colors duration-300">
          <h3 className="mb-6 text-lg font-semibold text-zinc-900 dark:text-white">Saúde dos Saldos (Meta Ads)</h3>
          <div className="flex h-80 w-full items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={BALANCE_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {BALANCE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ backgroundColor: '#18181b', border: '1px solid #333', borderRadius: '8px', color: '#fff' }}
                   itemStyle={{ color: '#fff' }}
                />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};