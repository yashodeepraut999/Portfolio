import { motion } from 'framer-motion';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className="mb-8"
    >
      <p className="text-sm uppercase tracking-[0.28em] text-sky-300/80">{subtitle ?? 'Section'}</p>
      <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-white">{title}</h2>
    </motion.div>
  );
}
