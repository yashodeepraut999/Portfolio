import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

interface ProjectCardProps {
  title: string;
  description: string;
  features: string[];
  tech: string[];
  architecture: string[];
  demoUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
}

export default function ProjectCard({ title, description, features, tech, architecture, demoUrl, githubUrl }: ProjectCardProps) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      className="glass-card group overflow-hidden rounded-3xl border border-white/10 shadow-glow transition-transform duration-300"
    >
      {imageUrl && (
          <div className="h-44 w-full overflow-hidden bg-black/5">
            <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
          </div>
        )}
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/80">Featured Project</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">{title}</h3>
        </div>
        <div className="flex gap-3 text-sky-100/80">
          {demoUrl ? (
            <a
              href={demoUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-sky-300/20 bg-sky-400/10 px-3 py-2 text-xs font-medium transition hover:border-sky-300/50 hover:bg-sky-400/20"
            >
              Demo
            </a>
          ) : null}

          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-sky-300/20 bg-sky-400/10 px-3 py-2 text-xs font-medium transition hover:border-sky-300/50 hover:bg-sky-400/20 flex items-center"
            >
              <FaGithub className="inline-block mr-2" /> GitHub
            </a>
          ) : null}

          {!demoUrl && !githubUrl && <span className="text-xs text-slate-400">Links coming soon</span>}
        </div>
      </div>
      <p className="text-sm leading-7 text-slate-200/80">{description}</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl bg-white/5 p-4">
          <h4 className="text-sm uppercase tracking-[0.24em] text-sky-200/70">Architecture</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-200/80">
            {architecture.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-cyan-300" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl bg-white/5 p-4">
          <h4 className="text-sm uppercase tracking-[0.24em] text-sky-200/70">Tech stack</h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {tech.map((item) => (
              <span key={item} className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs text-sky-100/90">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-5 grid gap-2 text-sm text-slate-200/80">
        {features.map((feature) => (
          <div key={feature} className="flex items-start gap-3">
            <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-sky-300" />
            <span>{feature}</span>
          </div>
        ))}
      </div>
        <div className="mt-6 flex items-center justify-between gap-4">
          <div />
          <div className="flex gap-3">
            {demoUrl ? (
              <a href={demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl bg-sky-500/10 px-3 py-2 text-sm font-medium text-sky-300 hover:bg-sky-500/20">
                <FaExternalLinkAlt /> Live Demo
              </a>
            ) : null}

            {githubUrl ? (
              <a href={githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl border border-sky-400/20 bg-white/3 px-3 py-2 text-sm font-medium text-sky-100 hover:bg-white/5">
                <FaGithub /> Code
              </a>
            ) : null}
          </div>
        </div>
    </motion.article>
  );
}
