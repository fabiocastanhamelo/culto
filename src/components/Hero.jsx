import ShimmerButton from './ui/ShimmerButton'
import { motion } from 'framer-motion'
import { EVENT_INFO } from '../data/financialReport'

export default function Hero() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="w-full lg:w-1/2 flex items-center justify-center pt-24 pb-10 lg:py-0 z-10">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left max-w-2xl mx-auto"
        >
          {/* Badge de Evento Realizado */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block mb-6"
          >
            <span className="inline-flex items-center gap-2 px-5 py-2 bg-primary-600/20 border border-primary-500/50 rounded-full text-primary-300 text-xs sm:text-sm font-semibold backdrop-blur-sm">
              <span>✅</span>
              <span>Evento Realizado • {EVENT_INFO.dates}</span>
            </span>
          </motion.div>

          {/* Título Principal */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl xl:text-6xl font-bold mb-4 bg-gradient-to-r from-white via-primary-100 to-primary-300 bg-clip-text text-transparent leading-tight"
          >
            Gratidão por cada
            <br />
            vida e oferta!
          </motion.h1>

          {/* Subtítulo */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="text-lg md:text-2xl text-primary-300 font-semibold mb-2"
          >
            {EVENT_INFO.title} — {EVENT_INFO.location}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-sm md:text-base text-gray-400 mb-5"
          >
            {EVENT_INFO.subtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-base md:text-lg text-gray-300 mb-8 leading-relaxed"
          >
            Louvamos a Deus por dias inesquecíveis de comunhão, oração e mesa farta.
            Agradecemos a todos os irmãos, colaboradores e doadores que tornaram este culto possível —
            com transparência total, apresentamos abaixo a prestação de contas completa.
          </motion.p>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3"
          >
            <ShimmerButton
              onClick={() => scrollToSection('prestacao-de-contas')}
              className="text-base w-full sm:w-auto"
            >
              <span>📊</span>
              Ver Prestação de Contas
            </ShimmerButton>

            <button
              onClick={() => scrollToSection('despesas')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-slate-700 bg-slate-900/60 hover:bg-slate-800/80 hover:border-primary-500/40 text-gray-200 text-sm font-semibold transition-all"
            >
              🧾 Ver Lista de Compras
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
