import { motion } from 'framer-motion';

interface SkillTagProps {
  label: string;
}

export default function SkillTag({ label }: SkillTagProps) {
  return (
    <motion.span
      whileHover={{ y: -4 }}
      className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-sky-100/90 shadow-glow"
    >
      {label}
    </motion.span>
  );
}
