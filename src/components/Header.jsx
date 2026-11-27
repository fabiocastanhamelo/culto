import { motion } from 'framer-motion'
import ShimmerButton from './ui/ShimmerButton'

export default function Header() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 right-0 z-40 px-3 py-3 md:py-5 print:hidden"
    >
      <div className="container mx-auto flex flex-row items-center justify-center gap-2 md:gap-4 max-w-6xl">
        <nav className="flex flex-row items-center gap-1.5 sm:gap-3 bg-slate-900/70 backdrop-blur-md px-3 sm:px-5 py-2 rounded-full border border-slate-700/60 shadow-xl">
          <button
            onClick={() => scrollToSection('prestacao-de-contas')}
            className="text-gray-300 hover:text-white text-xs md:text-sm font-medium transition-colors px-2.5 md:px-4 py-1.5 hover:bg-white/5 rounded-full whitespace-nowrap"
          >
            📊 <span className="hidden sm:inline">Prestação de Contas</span>
            <span className="sm:hidden">Resumo</span>
          </button>

          <div className="h-4 w-px bg-slate-700" />

          <button
            onClick={() => scrollToSection('despesas')}
            className="text-gray-300 hover:text-white text-xs md:text-sm font-medium transition-colors px-2.5 md:px-4 py-1.5 hover:bg-white/5 rounded-full whitespace-nowrap"
          >
            🧾 <span className="hidden sm:inline">Lista de Gastos</span>
            <span className="sm:hidden">Gastos</span>
          </button>

          <div className="h-4 w-px bg-slate-700" />

          <ShimmerButton
            onClick={() => scrollToSection('proximo-evento')}
            className="text-xs md:text-sm px-3 md:px-5 py-1.5 md:py-2 h-auto min-h-[34px] md:min-h-[38px]"
          >
            <span>🌱</span>
            <span className="hidden sm:inline">17º Culto</span>
            <span className="sm:hidden">17º Culto</span>
          </ShimmerButton>
        </nav>
      </div>
    </motion.header>
  )
}
