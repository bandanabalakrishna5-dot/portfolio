import { motion } from 'framer-motion'

export default function Section({ id, eyebrow, title, children, className = '' }) {
  return <section id={id} className={`section ${className}`} aria-labelledby={`${id}-title`}>
    <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .55 }}>
      <p className="eyebrow">{eyebrow}</p><h2 id={`${id}-title`}>{title}</h2>{children}
    </motion.div>
  </section>
}
