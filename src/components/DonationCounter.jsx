import NumberTicker from './ui/NumberTicker'
import { motion } from 'framer-motion'
import { FINANCIAL_SUMMARY, formatBRL } from '../data/financialReport'

export default function DonationCounter() {
  return (
    <div className="w-full lg:w-1/2 flex items-center justify-center py-8 lg:py-0 px-4 relative z-10">
      <div className="w-full max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-br from-primary-900/30 via-slate-900/80 to-primary-950/30 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-primary-500/25 overflow-hidden shadow-2xl"
        >
          {/* Efeito de brilho de fundo */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary-600/20 rounded-full blur-[120px] -z-10" />

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-2 mb-6">
              <span className="text-xs uppercase tracking-wider font-semibold text-primary-300 bg-primary-500/15 border border-primary-500/30 px-3 py-1 rounded-full">
                Prestação de Contas
              </span>
              <span className="text-xs text-gray-400">Balanço Final</span>
            </div>

            <div className="text-center mb-6">
              <p className="text-sm font-medium text-gray-300 mb-1">
                Valor Total Arrecadado
              </p>
              <div className="w-full flex justify-center overflow-x-auto no-scrollbar">
                <NumberTicker
                  value={FINANCIAL_SUMMARY.totalCollected}
                  decimals={2}
                  className="text-3xl sm:text-5xl font-bold bg-gradient-to-r from-primary-300 via-primary-400 to-primary-200 bg-clip-text text-transparent whitespace-nowrap"
                />
              </div>
            </div>

            {/* Linhas do Resumo Financeiro */}
            <div className="space-y-3 bg-slate-950/60 border border-slate-800/80 rounded-2xl p-4 text-sm">
              <div className="flex items-center justify-between text-gray-300">
                <span>Total de despesas realizadas</span>
                <span className="font-semibold text-rose-300">
                  - {formatBRL(FINANCIAL_SUMMARY.totalExpenses)}
                </span>
              </div>

              <div className="flex items-center justify-between text-gray-300 pt-2 border-t border-slate-800/80">
                <span>Saldo restante das ofertas</span>
                <span className="font-semibold text-white">
                  {formatBRL(FINANCIAL_SUMMARY.remainingBalance)}
                </span>
              </div>

              <div className="flex items-start justify-between gap-2 text-primary-300">
                <span>
                  Doação da cozinheira{' '}
                  <span className="text-xs text-gray-400 block sm:inline">
                    (valor devolvido ao evento)
                  </span>
                </span>
                <span className="font-semibold whitespace-nowrap">
                  + {formatBRL(FINANCIAL_SUMMARY.cookDonation)}
                </span>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-primary-500/30">
                <span className="font-bold text-white text-base">
                  Total disponível em caixa
                </span>
                <span className="font-bold text-primary-400 text-lg sm:text-xl">
                  {formatBRL(FINANCIAL_SUMMARY.totalAvailable)}
                </span>
              </div>
            </div>

            {/* Destinação do saldo */}
            <div className="mt-5 bg-primary-500/10 border border-primary-500/25 rounded-2xl p-4 flex items-start gap-3">
              <span className="text-2xl leading-none">🏡</span>
              <p className="text-xs sm:text-sm text-primary-100 leading-relaxed">
                <strong className="text-primary-300">Destino do saldo:</strong>{' '}
                {FINANCIAL_SUMMARY.destinationNote}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
