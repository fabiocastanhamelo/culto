import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  EVENT_INFO,
  FINANCIAL_SUMMARY,
  EXPENSES_BEFORE_EVENT,
  EXPENSES_DURING_EVENT,
  formatBRL,
  buildWhatsAppSummaryText,
} from '../data/financialReport'

const CATEGORY_STYLES = {
  'Alimentação & Bebidas': {
    color: 'bg-primary-500',
    badge: 'bg-primary-500/15 text-primary-300 border-primary-500/30',
    emoji: '🍽️',
  },
  'Estrutura & Hospedagem': {
    color: 'bg-sky-400',
    badge: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    emoji: '🏡',
  },
  'Equipe de Cozinha': {
    color: 'bg-amber-400',
    badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    emoji: '👩‍🍳',
  },
  'Descartáveis & Lembrancinhas': {
    color: 'bg-violet-400',
    badge: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
    emoji: '🎁',
  },
}

export default function AccountabilitySection() {
  const [activePhase, setActivePhase] = useState('all') // 'all' | 'before' | 'during'
  const [selectedCategory, setSelectedCategory] = useState('Todas')
  const [copiedWhatsApp, setCopiedWhatsApp] = useState(false)

  const beforeSubtotal = useMemo(
    () => EXPENSES_BEFORE_EVENT.reduce((acc, item) => acc + item.amount, 0),
    []
  )
  const duringSubtotal = useMemo(
    () => EXPENSES_DURING_EVENT.reduce((acc, item) => acc + item.amount, 0),
    []
  )

  const categoryBreakdown = useMemo(() => {
    const allItems = [...EXPENSES_BEFORE_EVENT, ...EXPENSES_DURING_EVENT]
    const totals = allItems.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + item.amount
      return acc
    }, {})

    return Object.entries(totals)
      .map(([name, total]) => ({
        name,
        total,
        percentage: (total / FINANCIAL_SUMMARY.totalExpenses) * 100,
        ...CATEGORY_STYLES[name],
      }))
      .sort((a, b) => b.total - a.total)
  }, [])

  const categories = useMemo(
    () => ['Todas', ...Object.keys(CATEGORY_STYLES)],
    []
  )

  const filteredBefore = useMemo(
    () =>
      selectedCategory === 'Todas'
        ? EXPENSES_BEFORE_EVENT
        : EXPENSES_BEFORE_EVENT.filter((item) => item.category === selectedCategory),
    [selectedCategory]
  )
  const filteredDuring = useMemo(
    () =>
      selectedCategory === 'Todas'
        ? EXPENSES_DURING_EVENT
        : EXPENSES_DURING_EVENT.filter((item) => item.category === selectedCategory),
    [selectedCategory]
  )

  const handleCopyWhatsApp = async () => {
    const text = buildWhatsAppSummaryText()
    try {
      await navigator.clipboard.writeText(text)
      setCopiedWhatsApp(true)
      setTimeout(() => setCopiedWhatsApp(false), 3000)
    } catch {
      // Fallback caso clipboard não esteja disponível
      const textarea = document.createElement('textarea')
      textarea.value = text
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopiedWhatsApp(true)
      setTimeout(() => setCopiedWhatsApp(false), 3000)
    }
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <section id="prestacao-de-contas" className="py-16 md:py-24 px-4 relative z-10">
      <div className="container mx-auto max-w-6xl space-y-16">
        {/* Cabeçalho da Prestação de Contas + Ações de Divulgação */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-500/15 border border-primary-500/30 text-primary-300 text-xs font-semibold uppercase tracking-wider mb-4">
            Transparência & Mordomia Cristã
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-primary-100 to-primary-400 bg-clip-text text-transparent">
            Prestação de Contas Oficial
          </h2>
          <p className="text-gray-400 text-base md:text-lg mb-8">
            {EVENT_INFO.title} • {EVENT_INFO.location} • {EVENT_INFO.dates}
          </p>

          {/* Botões de Divulgação / Compartilhamento */}
          <div className="flex flex-wrap items-center justify-center gap-3 print:hidden">
            <button
              onClick={handleCopyWhatsApp}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary-600 hover:bg-primary-500 text-white text-sm font-semibold transition-all shadow-lg shadow-primary-900/30"
            >
              <span>{copiedWhatsApp ? '✅' : '📲'}</span>
              <span>
                {copiedWhatsApp
                  ? 'Resumo copiado para o WhatsApp!'
                  : 'Copiar resumo para WhatsApp'}
              </span>
            </button>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-gray-200 text-sm font-semibold transition-all"
            >
              <span>🖨️</span>
              <span>Imprimir / Salvar PDF</span>
            </button>
          </div>
        </motion.div>

        {/* Cards de KPIs Financeiros */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <SummaryCard
            label="Valor Total Arrecadado"
            value={formatBRL(FINANCIAL_SUMMARY.totalCollected)}
            subtext="Ofertas e contribuições recebidas"
            icon="💝"
            accent="border-primary-500/30 from-primary-900/25 to-slate-900/90"
            valueClass="text-primary-300"
          />
          <SummaryCard
            label="Valor Total de Despesas"
            value={formatBRL(FINANCIAL_SUMMARY.totalExpenses)}
            subtext="20 itens (antes e durante o evento)"
            icon="🧾"
            accent="border-slate-700/80 from-slate-800/50 to-slate-900/90"
            valueClass="text-rose-300"
          />
          <SummaryCard
            label="Saldo + Doação Cozinheira"
            value={`${formatBRL(FINANCIAL_SUMMARY.remainingBalance)} + ${formatBRL(FINANCIAL_SUMMARY.cookDonation)}`}
            subtext="Cozinheira doou o valor para o evento"
            icon="🤝"
            accent="border-amber-500/30 from-amber-950/25 to-slate-900/90"
            valueClass="text-amber-300"
          />
          <SummaryCard
            label="Total Disponível em Caixa"
            value={formatBRL(FINANCIAL_SUMMARY.totalAvailable)}
            subtext="Aplicado no 17º Culto de Agradecimento"
            icon="🏡"
            accent="border-primary-400/50 from-primary-800/30 to-slate-900/95"
            valueClass="text-primary-400"
          />
        </div>

        {/* Distribuição por Categoria */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 md:p-8"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-6">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white">
                Para onde foram os recursos
              </h3>
              <p className="text-sm text-gray-400">
                Distribuição proporcional das {formatBRL(FINANCIAL_SUMMARY.totalExpenses)} em despesas
              </p>
            </div>
            <span className="text-xs text-gray-400">
              Clique em uma categoria abaixo para filtrar a lista
            </span>
          </div>

          {/* Barra Proporcional */}
          <div className="h-4 w-full rounded-full overflow-hidden flex bg-slate-800 mb-6">
            {categoryBreakdown.map((cat) => (
              <div
                key={cat.name}
                style={{ width: `${cat.percentage}%` }}
                className={`${cat.color} h-full transition-all duration-500`}
                title={`${cat.name}: ${formatBRL(cat.total)} (${cat.percentage.toFixed(1)}%)`}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categoryBreakdown.map((cat) => {
              const isSelected = selectedCategory === cat.name
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() =>
                    setSelectedCategory(isSelected ? 'Todas' : cat.name)
                  }
                  className={`text-left p-4 rounded-2xl border transition-all ${
                    isSelected
                      ? 'bg-slate-800 border-primary-400/60 shadow-lg'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xl">{cat.emoji}</span>
                    <span className="text-xs font-semibold text-gray-400">
                      {cat.percentage.toFixed(1)}%
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-gray-200 mb-1">
                    {cat.name}
                  </p>
                  <p className="text-lg font-bold text-white">
                    {formatBRL(cat.total)}
                  </p>
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Lista Detalhada de Despesas */}
        <div id="despesas" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white">
                Detalhamento das Despesas
              </h3>
              <p className="text-sm text-gray-400">
                Todos os gastos realizados antes e durante os dias 20 a 23 de Novembro em Jarinu - SP
              </p>
            </div>

            {/* Abas de Fase */}
            <div className="inline-flex flex-wrap gap-2 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800 print:hidden">
              {[
                { id: 'all', label: `Tudo (${EXPENSES_BEFORE_EVENT.length + EXPENSES_DURING_EVENT.length})` },
                { id: 'before', label: `Antes do Evento (${EXPENSES_BEFORE_EVENT.length})` },
                { id: 'during', label: `Durante o Evento (${EXPENSES_DURING_EVENT.length})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActivePhase(tab.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    activePhase === tab.id
                      ? 'bg-primary-600 text-white shadow'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Filtro por Categoria */}
          <div className="flex flex-wrap gap-2 print:hidden">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  selectedCategory === category
                    ? 'bg-primary-500/20 border-primary-500/60 text-primary-300'
                    : 'bg-slate-900/60 border-slate-800 text-gray-400 hover:text-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="space-y-8">
            {(activePhase === 'all' || activePhase === 'before') && (
              <ExpenseGroupTable
                title="Compras Antes do Evento"
                subtitle="Preparativos, estrutura, alimentação e equipe"
                icon="📦"
                items={filteredBefore}
                subtotal={beforeSubtotal}
                isFiltered={selectedCategory !== 'Todas'}
              />
            )}

            {(activePhase === 'all' || activePhase === 'during') && (
              <ExpenseGroupTable
                title="Despesas Durante o Evento"
                subtitle="Reposições e necessidades entre 20 e 23 de novembro"
                icon="🛒"
                items={filteredDuring}
                subtotal={duringSubtotal}
                isFiltered={selectedCategory !== 'Todas'}
              />
            )}
          </div>
        </div>

        {/* Destaque Final: Agradecimento Especial & Próximo Evento */}
        <motion.div
          id="proximo-evento"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="scroll-mt-24 relative overflow-hidden rounded-3xl border border-primary-500/35 bg-gradient-to-br from-primary-950/60 via-slate-900/90 to-slate-950 p-6 sm:p-10 shadow-2xl"
        >
          <div className="absolute -right-24 -top-24 w-72 h-72 bg-primary-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="grid md:grid-cols-3 gap-8 items-center relative z-10">
            <div className="md:col-span-2 space-y-4">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary-500/20 border border-primary-500/40 text-primary-300 text-xs font-semibold">
                <span>🌱</span> Semente para o próximo encontro
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Saldo já investido no {EVENT_INFO.nextEvent}!
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Além do saldo restante de{' '}
                <strong className="text-white">
                  {formatBRL(FINANCIAL_SUMMARY.remainingBalance)}
                </strong>
                , uma das cozinheiras doou generosamente o valor de{' '}
                <strong className="text-primary-300">
                  {formatBRL(FINANCIAL_SUMMARY.cookDonation)}
                </strong>{' '}
                de volta para o evento. Com isso, somamos{' '}
                <strong className="text-primary-400">
                  {formatBRL(FINANCIAL_SUMMARY.totalAvailable)}
                </strong>{' '}
                em caixa — valor que já foi integralmente aplicado no aluguel da chácara para o{' '}
                <strong className="text-white">{EVENT_INFO.nextEvent}</strong>!
              </p>
              <p className="text-sm text-gray-400">
                Que Deus recompense abundantemente cada doador, cada irmão que serviu na cozinha, na organização, na limpeza e nas orações.
              </p>
            </div>

            <div className="bg-slate-950/80 border border-primary-500/30 rounded-2xl p-6 text-center space-y-2">
              <div className="text-4xl mb-1">🏡</div>
              <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                Reserva Confirmada
              </p>
              <p className="text-3xl font-bold text-primary-400">
                {formatBRL(FINANCIAL_SUMMARY.totalAvailable)}
              </p>
              <p className="text-xs text-primary-200/90 pt-1">
                Aplicado no aluguel da chácara do {EVENT_INFO.nextEvent}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function SummaryCard({ label, value, subtext, icon, accent, valueClass }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`bg-gradient-to-br ${accent} border rounded-2xl p-5 backdrop-blur-sm`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium text-gray-400">{label}</span>
        <span className="text-xl">{icon}</span>
      </div>
      <div className={`text-xl sm:text-2xl font-bold ${valueClass} mb-1`}>
        {value}
      </div>
      <p className="text-xs text-gray-400">{subtext}</p>
    </motion.div>
  )
}

function ExpenseGroupTable({ title, subtitle, icon, items, subtotal, isFiltered }) {
  const filteredTotal = items.reduce((acc, item) => acc + item.amount, 0)

  return (
    <div className="bg-slate-900/65 backdrop-blur-xl border border-slate-800 rounded-3xl overflow-hidden">
      <div className="px-6 py-5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-slate-900/90">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{icon}</span>
          <div>
            <h4 className="text-lg sm:text-xl font-bold text-white">{title}</h4>
            <p className="text-xs text-gray-400">{subtitle}</p>
          </div>
        </div>
        <div className="text-left sm:text-right">
          <span className="text-xs text-gray-400 block">
            {isFiltered ? 'Subtotal filtrado' : 'Subtotal do período'}
          </span>
          <span className="text-lg font-bold text-primary-400">
            {formatBRL(isFiltered ? filteredTotal : subtotal)}
          </span>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="p-8 text-center text-gray-400 text-sm">
          Nenhum gasto nesta categoria para este período.
        </div>
      ) : (
        <div className="divide-y divide-slate-800/80">
          {items.map((entry, idx) => {
            const style = CATEGORY_STYLES[entry.category]
            return (
              <div
                key={entry.id}
                className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-800/30 transition-colors"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span className="text-xs font-mono text-gray-500 mt-1 w-6 flex-shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <p className="font-medium text-white text-sm sm:text-base">
                      {entry.item}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <span className="text-xs text-gray-400">
                        {entry.detail}
                      </span>
                      <span
                        className={`text-[11px] px-2 py-0.5 rounded-full border ${style.badge}`}
                      >
                        {entry.category}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pl-9 sm:pl-4 text-left sm:text-right flex-shrink-0">
                  <span className="font-semibold text-gray-100 text-sm sm:text-base tabular-nums">
                    {formatBRL(entry.amount)}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
