
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ erro: 'Erro desconhecido', codigo: 'UNKNOWN' }));
    throw Object.assign(new Error(err.erro), { codigo: err.codigo, status: res.status });
  }
  return res.json();
}

const get  = <T>(path: string) => request<T>(path);
const post = <T>(path: string, body: unknown) => request<T>(path, { method: 'POST', body: JSON.stringify(body) });
const put  = <T>(path: string, body: unknown) => request<T>(path, { method: 'PUT',  body: JSON.stringify(body) });

// ── Clientes ──────────────────────────────────────────────
export const ClienteAPI = {
  aderir: (body: { nome: string; cpf: string; email: string; valorMensal: number }) =>
    post('/api/clientes/adesao', body),

  sair: (clienteId: number) =>
    post(`/api/clientes/${clienteId}/saida`, {}),

  alterarValorMensal: (clienteId: number, novoValorMensal: number) =>
    put(`/api/clientes/${clienteId}/valor-mensal`, { novoValorMensal }),

  obterCarteira: (clienteId: number) =>
    get(`/api/clientes/${clienteId}/carteira`),

  obterRentabilidade: (clienteId: number) =>
    get(`/api/clientes/${clienteId}/rentabilidade`),
};

// ── Admin ─────────────────────────────────────────────────
export const AdminAPI = {
  cadastrarCesta: (body: { nome: string; itens: { ticker: string; percentual: number }[] }) =>
    post('/api/admin/cesta', body),

  obterCestaAtual: () =>
    get('/api/admin/cesta/atual'),

  historicoCestas: () =>
    get('/api/admin/cesta/historico'),

  obterCustodiaMaster: () =>
    get('/api/admin/conta-master/custodia'),
};

// ── Motor ─────────────────────────────────────────────────
export const MotorAPI = {
  executarCompra: (dataReferencia: string) =>
    post('/api/motor/executar-compra', { dataReferencia }),
};