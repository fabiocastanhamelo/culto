import { EVENT_INFO, FINANCIAL_SUMMARY, formatBRL } from '../data/financialReport'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative py-16 px-4 border-t border-slate-800 print:hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-3 gap-8 mb-12 text-center md:text-left">
          {/* Info do Evento */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">
              {EVENT_INFO.title}
            </h3>
            <p className="text-gray-400 text-sm mb-3">
              Agradecemos a Deus e a cada irmão das congregações Parque Savoy e Guarulhos por mais uma edição abençoada.
            </p>
            <div className="flex gap-2 text-2xl justify-center md:justify-start">
              <span>🙏</span>
              <span>❤️</span>
              <span>✨</span>
            </div>
          </div>

          {/* Data e Local */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">📅 Evento Realizado</h4>
            <ul className="space-y-2 text-gray-400 text-sm inline-block md:block text-left">
              <li className="flex items-start gap-2">
                <span className="text-primary-500">•</span>
                <span>{EVENT_INFO.dates}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary-500">•</span>
                <span>{EVENT_INFO.location}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary-500">•</span>
                <span>{EVENT_INFO.subtitle}</span>
              </li>
            </ul>
          </div>

          {/* Próximo Encontro */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">🌱 {EVENT_INFO.nextEvent}</h4>
            <p className="text-gray-400 text-sm mb-4">
              Saldo de {formatBRL(FINANCIAL_SUMMARY.totalAvailable)} já aplicado no aluguel da chácara do próximo evento.
            </p>
            <button
              onClick={scrollToTop}
              className="w-full md:w-auto px-6 py-3 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-sm font-semibold transition-all"
            >
              ↑ Voltar ao topo
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-slate-800">
          <div className="text-center text-gray-500 text-sm">
            <p>© 2026 {EVENT_INFO.title}. Prestação de contas transparente.</p>
            <p className="mt-2">
              Desenvolvido com ❤️ para a glória de Deus
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
