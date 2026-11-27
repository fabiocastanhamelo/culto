export const EVENT_INFO = {
  title: '16º Culto de Agradecimento',
  subtitle: 'Congregações Parque Savoy & Guarulhos',
  location: 'Jarinu - SP',
  dates: '20 a 23 de Novembro de 2026',
  nextEvent: '17º Culto de Agradecimento',
}

export const FINANCIAL_SUMMARY = {
  totalCollected: 18930.00,
  totalExpenses: 17464.25,
  remainingBalance: 1465.75,
  cookDonation: 750.00,
  totalAvailable: 2215.75,
  destinationNote:
    'Esse valor de saldo já foi aplicado para o aluguel da chácara do 17º Culto de Agradecimento.',
}

export const EXPENSES_BEFORE_EVENT = [
  {
    id: 'before-1',
    item: 'Aluguel da chácara',
    detail: 'Locação do espaço em Jarinu - SP',
    category: 'Estrutura & Hospedagem',
    amount: 3500.00,
  },
  {
    id: 'before-2',
    item: 'Mesas e cadeiras',
    detail: '15 mesas com 4 cadeiras',
    category: 'Estrutura & Hospedagem',
    amount: 300.00,
  },
  {
    id: 'before-3',
    item: 'Mantimentos',
    detail: 'Compras gerais para refeições',
    category: 'Alimentação & Bebidas',
    amount: 3026.82,
  },
  {
    id: 'before-4',
    item: '25 Colchões de ar',
    detail: 'Acomodação dos participantes',
    category: 'Estrutura & Hospedagem',
    amount: 1498.75,
  },
  {
    id: 'before-5',
    item: '15 Colchonetes',
    detail: 'Acomodação dos participantes',
    category: 'Estrutura & Hospedagem',
    amount: 740.00,
  },
  {
    id: 'before-6',
    item: 'Lembrancinhas (irmã Fátima)',
    detail: 'Recordação do 16º Culto',
    category: 'Descartáveis & Lembrancinhas',
    amount: 420.00,
  },
  {
    id: 'before-7',
    item: '85kg de carne – SmartFrig',
    detail: 'Proteínas para as refeições',
    category: 'Alimentação & Bebidas',
    amount: 2466.06,
  },
  {
    id: 'before-8',
    item: 'Mandioca – Feira de Domingo',
    detail: 'Acompanhamento para refeições',
    category: 'Alimentação & Bebidas',
    amount: 50.00,
  },
  {
    id: 'before-9',
    item: 'Caldo Maggi + Temperos',
    detail: 'Temperos para a cozinha',
    category: 'Alimentação & Bebidas',
    amount: 124.39,
  },
  {
    id: 'before-10',
    item: 'Pão Doce (irmã Cintia – Ferraz)',
    detail: 'Cafés e lanches',
    category: 'Alimentação & Bebidas',
    amount: 125.00,
  },
  {
    id: 'before-11',
    item: 'Refrigerante + Água',
    detail: 'Bebidas iniciais do evento',
    category: 'Alimentação & Bebidas',
    amount: 422.94,
  },
  {
    id: 'before-12',
    item: 'Bolos Nidup',
    detail: 'Cafés da manhã e da tarde',
    category: 'Alimentação & Bebidas',
    amount: 84.00,
  },
  {
    id: 'before-13',
    item: 'Descartáveis para início do evento',
    detail: 'Pratos, copos, talheres e afins',
    category: 'Descartáveis & Lembrancinhas',
    amount: 474.00,
  },
  {
    id: 'before-14',
    item: 'Pagamento cozinheiras',
    detail: 'R$ 250,00 cada diária',
    category: 'Equipe de Cozinha',
    amount: 2250.00,
  },
]

export const EXPENSES_DURING_EVENT = [
  {
    id: 'during-1',
    item: 'Churrasco da janta – quinta à noite',
    detail: 'Refeição de abertura',
    category: 'Alimentação & Bebidas',
    amount: 516.87,
  },
  {
    id: 'during-2',
    item: 'Supermercado Catroque',
    detail: 'Reposição de itens durante o evento',
    category: 'Alimentação & Bebidas',
    amount: 176.42,
  },
  {
    id: 'during-3',
    item: 'Padaria do Cição (500 pães)',
    detail: 'Pães frescos para cafés',
    category: 'Alimentação & Bebidas',
    amount: 350.00,
  },
  {
    id: 'during-4',
    item: 'Compra de Lâmpadas',
    detail: 'Manutenção e iluminação do local',
    category: 'Estrutura & Hospedagem',
    amount: 69.80,
  },
  {
    id: 'during-5',
    item: 'Supermercado Bahia',
    detail: 'Galões de água, refri e descartáveis',
    category: 'Alimentação & Bebidas',
    amount: 705.34,
  },
  {
    id: 'during-6',
    item: 'Supermercado Catroque (Galões de água)',
    detail: 'Reposição de água mineral',
    category: 'Alimentação & Bebidas',
    amount: 163.86,
  },
]

export function formatBRL(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

export function buildWhatsAppSummaryText() {
  const beforeLines = EXPENSES_BEFORE_EVENT.map(
    (e) => `• ${e.item}${e.detail && e.item.indexOf(e.detail) === -1 ? ` (${e.detail})` : ''}: ${formatBRL(e.amount)}`
  ).join('\n')

  const duringLines = EXPENSES_DURING_EVENT.map(
    (e) => `• ${e.item}${e.detail && e.item.indexOf(e.detail) === -1 ? ` (${e.detail})` : ''}: ${formatBRL(e.amount)}`
  ).join('\n')

  return [
    `🙏 *${EVENT_INFO.title.toUpperCase()}*`,
    `📍 ${EVENT_INFO.location} | 📅 ${EVENT_INFO.dates}`,
    `${EVENT_INFO.subtitle}`,
    '',
    'Muito obrigado a todos que contribuíram, oraram e serviram! Confira a nossa prestação de contas:',
    '',
    '*LISTA DE DESPESAS – COMPRAS ANTES DO EVENTO*',
    beforeLines,
    `Subtotal: ${formatBRL(15481.96)}`,
    '',
    '*LISTA DE DESPESAS – DURANTE O EVENTO*',
    duringLines,
    `Subtotal: ${formatBRL(1982.29)}`,
    '',
    '📊 *RESUMO FINANCEIRO*',
    `• Valor Total Arrecadado: ${formatBRL(FINANCIAL_SUMMARY.totalCollected)}`,
    `• Valor Total de Despesas: ${formatBRL(FINANCIAL_SUMMARY.totalExpenses)}`,
    `• Saldo Restante: ${formatBRL(FINANCIAL_SUMMARY.remainingBalance)}`,
    `• Doação da Cozinheira: + ${formatBRL(FINANCIAL_SUMMARY.cookDonation)}`,
    `✅ *Total Disponível em Caixa: ${formatBRL(FINANCIAL_SUMMARY.totalAvailable)}*`,
    '',
    `🏡 _${FINANCIAL_SUMMARY.destinationNote}_`,
  ].join('\n')
}
