import React, { useState, useEffect, useCallback } from 'react';
import { Plus, Search, CheckCircle, Trash2, Power, AlertTriangle, Facebook, Smartphone, RefreshCcw, Loader2, AlertCircle, HelpCircle } from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Client } from '../types';
import { fetchClientsFromWebhook, createClient } from '../services/api';

export const Clients: React.FC = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // New Client Form State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newClient, setNewClient] = useState({
    name: '',
    companyName: '',
    whatsapp: '',
    metaAdAccountId: '',
    minBalanceThreshold: 50
  });

  const loadClients = useCallback(async () => {
    // Only set main loading spinner on first load or manual refresh if desired
    // Here we keep isLoading true only if clients list is empty to avoid flickering
    if (clients.length === 0) setIsLoading(true);
    
    setError(null);
    try {
      const data = await fetchClientsFromWebhook();
      setClients(data);
      setLastUpdated(new Date());
    } catch (err: any) {
      setError(err.message || 'Falha ao carregar lista de clientes.');
    } finally {
      setIsLoading(false);
    }
  }, [clients.length]);

  // Initial fetch and Auto-refresh interval (20 seconds)
  useEffect(() => {
    loadClients(); 

    const intervalId = setInterval(() => {
      fetchClientsFromWebhook()
        .then(data => {
          setClients(data);
          setLastUpdated(new Date());
          setError(null);
        })
        .catch(err => console.error("Auto-refresh failed", err));
    }, 20000);

    return () => clearInterval(intervalId);
  }, []); // Remove dependency on loadClients to avoid re-setting interval unnecessarily

  const filteredClients = clients.filter(client => 
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.companyName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddClient = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await createClient(newClient);
      
      // Sucesso
      alert('Cliente cadastrado com sucesso!');
      setIsModalOpen(false);
      setNewClient({ name: '', companyName: '', whatsapp: '', metaAdAccountId: '', minBalanceThreshold: 50 });
      
      // Recarrega a lista
      await loadClients();
      
    } catch (err: any) {
      alert(`Erro: ${err.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleStatus = (id: string) => {
    // Optimistic update
    setClients(clients.map(c => 
      c.id === id ? { ...c, isActive: !c.isActive } : c
    ));
    // TODO: Call API to toggle status
  };

  const deleteClient = (id: string) => {
    if (window.confirm('Tem certeza que deseja remover este cliente?')) {
      setClients(clients.filter(c => c.id !== id));
      // TODO: Call API to delete
    }
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'critico':
        return 'text-red-500 dark:text-red-400';
      case 'ok': // Saudável
        return 'text-green-500 dark:text-green-400';
      case 'sem_dados':
      default:
        return 'text-zinc-400 dark:text-zinc-500';
    }
  };

  const getStatusBg = (status?: string) => {
    switch (status) {
      case 'critico':
        return 'bg-red-100 dark:bg-red-900/20';
      case 'ok':
        return 'bg-green-100 dark:bg-green-900/20';
      case 'sem_dados':
      default:
        return 'bg-zinc-100 dark:bg-zinc-800';
    }
  };

  const getStatusLabel = (status?: string) => {
    switch (status) {
      case 'critico': return 'Crítico';
      case 'ok': return 'Saudável';
      case 'sem_dados': return 'Sem Dados';
      default: return '-';
    }
  };

  const formatCurrency = (value: number | null) => {
    if (value === null || value === undefined) return '---';
    return `R$ ${value.toFixed(2)}`;
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Gerenciar Clientes</h1>
          <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
            <p>Sincronizado via Webhook</p>
            {lastUpdated && (
              <span className="text-xs opacity-70">
                • Atualizado às {lastUpdated.toLocaleTimeString()}
              </span>
            )}
          </div>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <Button variant="secondary" onClick={() => loadClients()} disabled={isLoading} className="flex-none" title="Atualizar Lista">
            <RefreshCcw size={18} className={`${isLoading ? 'animate-spin' : ''}`} />
          </Button>
          <Button onClick={() => setIsModalOpen(true)} className="flex-1 sm:w-auto shadow-lg shadow-orange-900/20">
            <Plus size={18} className="mr-2" />
            Novo Cliente
          </Button>
        </div>
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 dark:bg-red-900/20 p-4 border border-red-200 dark:border-red-900/50 flex items-center gap-3 text-red-700 dark:text-red-400">
          <AlertCircle size={20} />
          <span>{error}</span>
          <button onClick={() => loadClients()} className="underline text-sm ml-auto hover:text-red-900 dark:hover:text-red-300">Tentar novamente</button>
        </div>
      )}

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" size={20} />
        <input
          type="text"
          placeholder="Buscar por nome, empresa ou ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-brand-gray py-3 pl-10 pr-4 text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 focus:border-brand-orange focus:outline-none focus:ring-1 focus:ring-brand-orange shadow-sm transition-colors duration-300"
        />
      </div>

      {isLoading && clients.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-zinc-400">
          <Loader2 size={40} className="animate-spin text-brand-orange mb-4" />
          <p>Buscando clientes...</p>
        </div>
      ) : (
        <>
          {clients.length === 0 && !error ? (
             <div className="flex flex-col items-center justify-center py-20 text-zinc-500 dark:text-zinc-400 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-brand-gray">
               <p className="text-lg">Nenhum cliente cadastrado ainda.</p>
               <p className="text-sm mt-1">Clique em 'Novo Cliente' para começar.</p>
             </div>
          ) : (
            <>
              {/* Client List (Desktop Table / Mobile Cards) */}
              <div className="grid gap-4 md:hidden">
                {filteredClients.map(client => (
                  <div key={client.id} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-brand-gray p-4 shadow-sm transition-colors duration-300">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-zinc-900 dark:text-white">{client.companyName}</h3>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">{client.name}</p>
                      </div>
                      <div className={`rounded-full px-2 py-1 text-xs font-medium ${client.isActive ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'}`}>
                        {client.isActive ? 'Ativo' : 'Pausado'}
                      </div>
                    </div>
                    
                    <div className="mt-4 flex items-center justify-between text-sm">
                      <div className="flex flex-col gap-2">
                         <div className="flex items-center gap-2">
                           <Facebook size={14} className="text-blue-500"/>
                           <span className={`font-medium ${getStatusColor(client.balanceStatus)}`}>
                             {formatCurrency(client.currentBalance)}
                           </span>
                         </div>
                         <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
                           <Smartphone size={14} className="text-green-500"/>
                           <span>{client.whatsapp}</span>
                         </div>
                      </div>
                      {/* Mobile Status Badge */}
                      <div className={`px-2 py-1 rounded text-xs font-bold uppercase ${getStatusBg(client.balanceStatus)} ${getStatusColor(client.balanceStatus)}`}>
                        {getStatusLabel(client.balanceStatus)}
                      </div>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <Button 
                        variant="secondary" 
                        className="flex-1 text-xs" 
                        onClick={() => toggleStatus(client.id)}
                      >
                         {client.isActive ? 'Pausar' : 'Ativar'}
                      </Button>
                      <Button 
                        variant="secondary" 
                        className="flex-1 text-xs hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 dark:hover:text-red-400 dark:hover:border-red-900/50"
                        onClick={() => deleteClient(client.id)}
                      >
                        Remover
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="hidden overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-brand-gray md:block shadow-sm transition-colors duration-300">
                <table className="w-full text-left text-sm">
                  <thead className="bg-zinc-50 dark:bg-zinc-900/50 text-zinc-500 dark:text-zinc-400">
                    <tr>
                      <th className="px-6 py-4 font-medium">Cliente / Empresa</th>
                      <th className="px-6 py-4 font-medium">Integrações</th>
                      <th className="px-6 py-4 font-medium">Status Saldo</th>
                      <th className="px-6 py-4 font-medium">Automação</th>
                      <th className="px-6 py-4 font-medium text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                    {filteredClients.map((client) => (
                      <tr key={client.id} className="hover:bg-zinc-50 dark:hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-medium text-zinc-900 dark:text-white">{client.companyName}</div>
                          <div className="text-zinc-500">{client.name}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-col gap-1 text-xs text-zinc-500 dark:text-zinc-400">
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500"></span> ID: {client.metaAdAccountId}</span>
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> WA: {client.whatsapp}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className={`flex items-center gap-2 font-medium ${getStatusColor(client.balanceStatus)}`}>
                            {client.balanceStatus === 'critico' ? (
                                <AlertTriangle size={16} />
                            ) : client.balanceStatus === 'ok' ? (
                                <CheckCircle size={16} />
                            ) : (
                                <HelpCircle size={16} />
                            )}
                            <span>{formatCurrency(client.currentBalance)}</span>
                          </div>
                          
                          <div className="mt-1 flex items-center gap-2">
                             <div className={`text-[10px] px-1.5 py-0.5 rounded uppercase font-bold ${getStatusBg(client.balanceStatus)} ${getStatusColor(client.balanceStatus)}`}>
                               {getStatusLabel(client.balanceStatus)}
                             </div>
                             <span className="text-xs text-zinc-400">Min: R$ {client.minBalanceThreshold}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <button 
                            onClick={() => toggleStatus(client.id)}
                            className={`flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                              client.isActive 
                                ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-900/30' 
                                : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                            }`}
                          >
                            <Power size={12} />
                            {client.isActive ? 'Ativo' : 'Pausado'}
                          </button>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button 
                            onClick={() => deleteClient(client.id)}
                            className="text-zinc-400 hover:text-red-500 dark:text-zinc-500 dark:hover:text-red-400 transition-colors"
                            title="Excluir Cliente"
                          >
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </>
      )}

      {/* Add Client Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-brand-gray p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <h2 className="mb-4 text-xl font-bold text-zinc-900 dark:text-white">Novo Cliente</h2>
            <form onSubmit={handleAddClient} className="space-y-4">
              <Input
                label="Nome do Responsável"
                value={newClient.name}
                onChange={e => setNewClient({...newClient, name: e.target.value})}
                required
              />
              <Input
                label="Nome da Empresa"
                value={newClient.companyName}
                onChange={e => setNewClient({...newClient, companyName: e.target.value})}
                required
              />
              <Input
                label="WhatsApp (com DDD)"
                placeholder="5511999999999"
                value={newClient.whatsapp}
                onChange={e => setNewClient({...newClient, whatsapp: e.target.value})}
                required
              />
              <Input
                label="ID da Conta Meta Ads"
                placeholder="act_123456789"
                value={newClient.metaAdAccountId}
                onChange={e => setNewClient({...newClient, metaAdAccountId: e.target.value})}
                required
              />
              <Input
                label="Limite para Alerta de Saldo (R$)"
                type="number"
                value={newClient.minBalanceThreshold}
                onChange={e => setNewClient({...newClient, minBalanceThreshold: Number(e.target.value)})}
                required
              />
              <div className="flex gap-3 pt-4">
                <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)} className="flex-1" disabled={isSubmitting}>
                  Cancelar
                </Button>
                <Button type="submit" className="flex-1" isLoading={isSubmitting}>
                  Cadastrar
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};