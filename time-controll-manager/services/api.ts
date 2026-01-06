import { APIClientResponse, Client } from '../types';

// Acesso seguro às variáveis de ambiente para evitar crash se import.meta.env for undefined
const env = (import.meta as any).env || {};

const API_LIST_URL = env.VITE_N8N_URL_LIST;
const API_CREATE_URL = env.VITE_N8N_URL_CREATE;
const API_KEY = env.VITE_N8N_API_KEY;

export interface CreateClientData {
  name: string;
  companyName: string;
  whatsapp: string;
  metaAdAccountId: string;
  minBalanceThreshold: number;
}

export const fetchClientsFromWebhook = async (): Promise<Client[]> => {
  if (!API_LIST_URL || !API_KEY) {
    console.error('Configuração de API ausente (URL ou Key). Verifique as variáveis de ambiente.');
    // Retornar array vazio ou lançar erro amigável para não quebrar a UI
    throw new Error('Configuração de sistema pendente. Contate o administrador.');
  }

  try {
    const response = await fetch(API_LIST_URL, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY
      }
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `Erro na requisição: ${response.status}`);
    }

    const json = await response.json();

    if (!json.ok || !Array.isArray(json.data)) {
      if (json.ok && !json.data) return [];
      throw new Error('Formato de resposta inválido da API.');
    }

    return json.data.map((item: APIClientResponse) => {
      let computedStatus: 'ok' | 'critico' | 'sem_dados' = 'sem_dados';
      
      if (item.saldo_atual !== null && item.saldo_atual !== undefined) {
        if (item.saldo_atual <= item.limite_saldo) {
          computedStatus = 'critico';
        } else {
          computedStatus = 'ok';
        }
      }

      return {
        id: item.id,
        name: item.contato_nome || item.name || item.cliente || 'Sem nome',
        companyName: item.empresa || item.name || 'Sem empresa',
        whatsapp: item.contato_whatsapp,
        metaAdAccountId: String(item.conta_anuncio),
        minBalanceThreshold: item.limite_saldo,
        currentBalance: item.saldo_atual,
        isActive: item.ativo,
        lastReportSent: '-', 
        createdAt: item.created_at,
        balanceStatus: computedStatus
      };
    });

  } catch (error) {
    console.error('Erro ao buscar clientes:', error);
    throw error;
  }
};

export const createClient = async (data: CreateClientData): Promise<void> => {
  if (!API_CREATE_URL || !API_KEY) {
    throw new Error('Erro de configuração do sistema: URL de criação ou API Key ausente.');
  }

  try {
    const payload = {
      contato_nome: data.name,
      empresa: data.companyName,
      contato_whatsapp: data.whatsapp,
      conta_anuncio: data.metaAdAccountId,
      limite_saldo: Number(data.minBalanceThreshold)
    };

    const response = await fetch(API_CREATE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Falha ao criar cliente. Verifique a API Key ou os dados enviados.');
    }

    const json = await response.json();
    if (!json.ok) {
      throw new Error(json.error || 'A API retornou um erro ao criar o cliente.');
    }

  } catch (error) {
    console.error('Erro ao criar cliente:', error);
    throw error;
  }
};