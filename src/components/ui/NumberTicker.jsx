import { useEffect, useRef } from 'react'
import { motion, useSpring, useTransform } from 'framer-motion'

export default function NumberTicker({ value, className = '', decimals = 0 }) {
  const ref = useRef(null)
  const motionValue = useSpring(0, { 
    mass: 0.8, 
    stiffness: 75, 
    damping: 15 
  })
  const display = useTransform(motionValue, (latest) => {
    const factor = Math.pow(10, decimals)
    const rounded = Math.round(latest * factor) / factor
    return rounded.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })
  })

  useEffect(() => {
    motionValue.set(value)
  }, [motionValue, value])

  return (
    <motion.span ref={ref} className={className}>
      {display}
    </motion.span>
  )
}
