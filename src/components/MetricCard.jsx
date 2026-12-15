import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

export default function MetricCard({ label, value, note, icon: Icon, tone, index = 0 }) {
  return (
    <motion.article
      className="metric-card"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.35 }}
    >
      <div className="metric-top">
        <span>{label}</span>
        <span className={`metric-icon ${tone}`}><Icon size={17} /></span>
      </div>
      <strong className="metric-value">{value}</strong>
      <div className="metric-note"><span className="trend-mark"><ArrowUpRight size={13} /></span>{note}</div>
    </motion.article>
  )
}
