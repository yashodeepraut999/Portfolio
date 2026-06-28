import { motion } from 'framer-motion';

interface CounterBlockProps {
  value: string;
  label: string;
}

export default function CounterBlock({ value, label }: CounterBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="glass-card rounded-3xl border border-white/10 p-6 text-center"
    >
      <p className="text-4xl font-semibold text-white">{value}</p>
      <p className="mt-2 text-sm uppercase tracking-[0.24em] text-sky-200/70">{label}</p>
    </motion.div>
  );
}
