import { FormEvent, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { BsCloudFill, BsLightningChargeFill, BsMoonStarsFill, BsSunFill } from 'react-icons/bs';
import { FaExternalLinkAlt, FaGithub, FaLinkedin, FaDownload, FaEnvelope, FaAngleUp } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import SectionHeading from './components/SectionHeading';
import SkillTag from './components/SkillTag';
import ProjectCard from './components/ProjectCard';
import CounterBlock from './components/CounterBlock';

const skills = [
  'Python', 'Java', 'JavaScript', 'C++', 'HTML', 'CSS', 'Bootstrap', 'React', 'Node.js', 'Express.js', 'SQL', 'MySQL', 'MongoDB',
  'AWS EC2', 'AWS S3', 'IAM', 'CloudWatch', 'Lambda', 'VPC', 'CloudFormation', 'Apache Spark', 'Hadoop', 'Big Data', 'ETL', 'Data Analytics', 'Pandas', 'NumPy', 'Git', 'GitHub', 'Linux', 'Docker', 'Communication', 'Leadership', 'Problem Solving', 'Teamwork',
];

const certifications = [
  'AWS Cloud Practitioner Official Practice',
  'Introduction to Information Technology and AWS Cloud',
  'Generative AI for Software Developers',
  'Deloitte Australia Data Analytics Virtual Experience',
];

const projects = [
  {
    title: 'Cloud Cost Optimization Platform (AWS)',
    description: 'A cloud platform that analyzes AWS resource utilization and recommends cost-saving opportunities by identifying idle EC2 instances, unattached EBS volumes, underutilized resources, and storage inefficiencies.',
    features: [
      'AWS Cost Explorer Integration',
      'EC2 Monitoring',
      'S3 Storage Analysis',
      'Lambda Cost Tracking',
      'CloudWatch Metrics',
      'Recommendation Engine',
      'Interactive Dashboard',
      'Savings Reports',
    ],
    architecture: ['CloudWatch → AWS Lambda → Python Processing → Amazon RDS → React Dashboard'],
    tech: ['AWS', 'Python', 'Lambda', 'CloudWatch', 'EC2', 'S3', 'RDS', 'React', 'Node.js', 'Express'],
  },
  {
    title: 'Real-Time Log Monitoring & Alerting System (Google Cloud)',
    description: 'A cloud-native monitoring platform that processes application logs in real time, detects anomalies, generates alerts, and visualizes analytics.',
    features: ['Real-Time Log Processing', 'Streaming Pipeline', 'Cloud Monitoring', 'Alert System', 'Dashboard Analytics'],
    architecture: ['Application Logs → Google Pub/Sub → Google Dataflow → BigQuery → Looker Studio Dashboard'],
    tech: ['Google Cloud', 'Pub/Sub', 'Dataflow', 'BigQuery', 'Python', 'Apache Beam', 'Looker Studio'],
    demoUrl: 'https://example.com/log-monitoring-demo',
    githubUrl: 'https://github.com/yashodeepraut/log-monitoring',
  },
  {
    title: 'Cloud-Based Traffic Management System',
    description: 'An intelligent cloud-based system that monitors vehicle traffic, analyzes congestion, predicts traffic density, and provides insights using cloud analytics.',
    features: ['Traffic Prediction', 'Vehicle Count Analytics', 'Real-Time Dashboard', 'Cloud Data Storage', 'Data Visualization', 'AWS Cloud Deployment'],
    architecture: ['IoT Inputs → Streaming Data → Cloud Data Lake → Analytics Layer → Dashboard'],
    tech: ['Python', 'AWS', 'HTML', 'CSS', 'JavaScript', 'Data Analytics'],
    demoUrl: 'https://example.com/traffic-management-demo',
    githubUrl: 'https://github.com/yashodeepraut/traffic-management',
  },
  {
    title: 'E-Gram Panchayat Management System',
    description: 'A digital governance platform that enables citizens to access village services online, manage complaints, tax payments, certificates, notices, and administrative activities.',
    features: ['Citizen Login', 'Complaint Management', 'Tax Payment', 'Certificates', 'Notice Board', 'Village Information', 'Admin Dashboard', 'Responsive Design'],
    architecture: ['User Interface → Node.js API → MongoDB → Admin Portal'],
    tech: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'Node.js', 'Express', 'MongoDB', 'AWS'],
    demoUrl: 'https://example.com/e-gram-demo',
    githubUrl: 'https://github.com/yashodeepraut/e-gram-panchayat',
  },
];

const heroTitles = [
  'Cloud Computing Engineer',
  'Data Engineer',
  'Big Data Enthusiast',
  'AWS Cloud Learner',
  'Full Stack Developer',
];

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [typedText, setTypedText] = useState('Cloud Computing Engineer');
  const [titleIndex, setTitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [messageStatus, setMessageStatus] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem('portfolio-theme');
    if (storedTheme) {
      setDarkMode(storedTheme === 'dark');
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    window.localStorage.setItem('portfolio-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    const currentTitle = heroTitles[titleIndex];
    const timeout = window.setTimeout(() => {
      if (!isDeleting) {
        setTypedText(currentTitle.slice(0, typedText.length + 1));
        if (typedText.length + 1 === currentTitle.length) {
          setIsDeleting(true);
        }
      } else {
        setTypedText(currentTitle.slice(0, typedText.length - 1));
        if (typedText.length === 0) {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % heroTitles.length);
        }
      }
    }, isDeleting ? 80 : 120);

    return () => window.clearTimeout(timeout);
  }, [typedText, isDeleting, titleIndex]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formRef.current) {
      return;
    }

    setMessageStatus('Sending...');

    emailjs
      .sendForm(
        'YOUR_SERVICE_ID',
        'YOUR_TEMPLATE_ID',
        formRef.current,
        'YOUR_PUBLIC_KEY',
      )
      .then(() => {
        setMessageStatus('Message sent successfully!');
        formRef.current?.reset();
      })
      .catch(() => {
        setMessageStatus('Unable to send message. Please try again later.');
      });
  };

  return (
    <div className="relative overflow-hidden bg-bg text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.15),_transparent_32%),linear-gradient(180deg,rgba(2,6,23,0.96),rgba(3,18,45,0.96))]" />
      <div className="absolute inset-0 pointer-events-none opacity-70">
        <div className="cloud-particle left-[-20%] top-10" />
        <div className="cloud-particle left-10 top-40" />
        <div className="cloud-particle left-1/2 top-14" />
        <div className="cloud-particle left-[70%] top-52" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-24 pt-6" id="top">
        <nav className="mb-10 flex flex-col gap-4 rounded-[3rem] border border-white/10 bg-white/5 p-5 shadow-glow backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-cyan-300/80">Yashodeep Raut</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-200">
            <a href="#skills" className="transition hover:text-white">Skills</a>
            <a href="#projects" className="transition hover:text-white">Projects</a>
            <a href="#experience" className="transition hover:text-white">Experience</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-3xl border border-white/10 bg-white/5 px-4 py-2 text-slate-100 transition hover:bg-sky-500/10"
            >
              {darkMode ? <BsSunFill className="text-amber-300" /> : <BsMoonStarsFill className="text-sky-400" />}
              {darkMode ? 'Light' : 'Dark'}
            </button>
          </div>
        </nav>

        <section className="mb-20 rounded-[3rem] border border-white/10 bg-white/5 p-10 shadow-glow backdrop-blur-xl">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.85fr] lg:items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.32em] text-cyan-300/80">Computer Science Engineering Student</p>
                <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  Hi, I&apos;m <span className="text-sky-300">Yashodeep Dilip Raut</span>
                </h1>
                <p className="text-3xl font-semibold text-slate-100/90">{typedText}<span className="typing">|</span></p>
              </div>

              <p className="max-w-2xl text-base leading-8 text-slate-200/85">
                Designing premium cloud-native and data engineering experiences with modern React, Tailwind, and animated UI systems. I build scalable applications for AWS, Google Cloud, data analytics, and full-stack delivery.
              </p>

              <div className="flex flex-wrap gap-4">
                <a href="/resume.pdf" className="inline-flex items-center gap-2 rounded-3xl bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400" target="_blank" rel="noreferrer">
                  <FaDownload /> Open Resume
                </a>
                <a href="#projects" className="inline-flex items-center gap-2 rounded-3xl border border-sky-300/20 bg-white/5 px-6 py-3 text-sm text-sky-100 transition hover:bg-sky-400/10">
                  <FaExternalLinkAlt /> View Projects
                </a>
                <a href="#contact" className="inline-flex items-center gap-2 rounded-3xl border border-sky-300/20 bg-white/5 px-6 py-3 text-sm text-sky-100 transition hover:bg-sky-400/10">
                  <FaEnvelope /> Contact Me
                </a>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-sky-500/5 p-8 shadow-glow"
            >
              <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-sky-400/20 to-transparent" />
              <div className="relative space-y-5">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                  <p className="text-sm uppercase tracking-[0.24em] text-sky-200/70">Featured Stats</p>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-3xl bg-slate-950/10 p-4">
                      <p className="text-3xl font-semibold text-white">4</p>
                      <p className="mt-1 text-sm text-slate-200/70">Featured Projects</p>
                    </div>
                    <div className="rounded-3xl bg-slate-950/10 p-4">
                      <p className="text-3xl font-semibold text-white">250+</p>
                      <p className="mt-1 text-sm text-slate-200/70">GitHub Contributions</p>
                    </div>
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="glass-card rounded-3xl border border-white/10 p-5">
                    <p className="text-sm uppercase tracking-[0.24em] text-sky-200/70">Location</p>
                    <p className="mt-3 text-lg font-semibold text-white">Pune, Maharashtra</p>
                  </div>
                  <div className="glass-card rounded-3xl border border-white/10 p-5">
                    <p className="text-sm uppercase tracking-[0.24em] text-sky-200/70">Availability</p>
                    <p className="mt-3 text-lg font-semibold text-white">Open to Cloud / Data / Full Stack roles</p>
                  </div>
                </div>
                <div className="rounded-3xl border border-white/10 bg-black/10 p-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-sky-200/70">Why hire me?</p>
                  <p className="mt-3 text-slate-200/85">
                    I bring modern UI design, cloud engineering skills, and strong problem solving to build data-rich applications for enterprise and startup teams.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="mb-20 rounded-[3rem] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-xl" id="resume">
          <SectionHeading title="Resume" subtitle="Professional Overview" />
          <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
            <div className="space-y-6 text-slate-200/85">
              <p>
                Built for Cloud Engineer, Data Engineer, and Full Stack Developer roles. This section highlights cloud architecture experience, analytics pipeline delivery, and modern web engineering work.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="glass-card rounded-3xl border border-white/10 p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-sky-200/70">Education</p>
                  <p className="mt-3 text-white font-semibold">MIT School of Computing</p>
                  <p className="mt-2 text-sm text-slate-300">B.Tech in Computer Science Engineering (Big Data & Cloud Engineering)</p>
                </div>
                <div className="glass-card rounded-3xl border border-white/10 p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-sky-200/70">Skills</p>
                  <p className="mt-3 text-white font-semibold">AWS, Google Cloud, React, Python, Spark, Docker, Node.js</p>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="glass-card rounded-3xl border border-white/10 p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-sky-200/70">Experience highlights</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-200/80 list-disc list-inside">
                    <li>Built an AWS cost optimization dashboard with Lambda, CloudWatch, and RDS.</li>
                    <li>Delivered a real-time log analytics pipeline using Google Pub/Sub and BigQuery.</li>
                    <li>Developed a scalable traffic management system with analytics and dashboards.</li>
                  </ul>
                </div>
                <div className="glass-card rounded-3xl border border-white/10 p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-sky-200/70">Career focus</p>
                  <p className="mt-3 text-slate-200/85">Designing data-driven cloud solutions, optimizing infrastructure spend, and delivering modern web experiences for enterprise-grade workflows.</p>
                </div>
              </div>
            </div>
            <div className="rounded-[2rem] border border-sky-300/15 bg-sky-500/5 p-8 shadow-glow">
              <p className="text-sm uppercase tracking-[0.24em] text-sky-200/70">Resume preview</p>
              <div className="mt-6 space-y-4 rounded-3xl bg-white/5 p-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-sky-200/70">Yashodeep Dilip Raut</p>
                  <p className="mt-2 text-xl font-semibold text-white">Cloud Computing Engineer • Data Engineer</p>
                </div>
                <div className="grid gap-3 text-sm text-slate-200/85 sm:grid-cols-2">
                  <div>
                    <p className="font-semibold text-white">Location</p>
                    <p>Pune, Maharashtra</p>
                  </div>
                  <div>
                    <p className="font-semibold text-white">Contact</p>
                    <p>yashodeep@example.com</p>
                  </div>
                </div>
                <div className="rounded-3xl bg-slate-950/10 p-4 text-sm text-slate-200/80">
                  <p className="font-semibold text-white">Summary</p>
                  <p className="mt-2">
                    Passionate about building cloud-native analytics platforms and full stack systems that help enterprises optimize cost, streamline operations, and visualize data in real time.
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-3xl bg-slate-950/10 p-4">
                    <p className="text-sm uppercase tracking-[0.24em] text-sky-200/70">Top tools</p>
                    <p className="mt-2 text-white">AWS, BigQuery, Spark, React, TypeScript</p>
                  </div>
                  <div className="rounded-3xl bg-slate-950/10 p-4">
                    <p className="text-sm uppercase tracking-[0.24em] text-sky-200/70">Recent projects</p>
                    <p className="mt-2 text-white">Cost Optimization, Log Alerting, Traffic Management, E-Gram System</p>
                  </div>
                </div>
              </div>
              <a href="/resume.pdf" className="mt-8 inline-flex w-full items-center justify-center rounded-3xl bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400" target="_blank" rel="noreferrer">
                Open Resume
              </a>
            </div>
          </div>
        </section>

        <section className="mb-20 rounded-[3rem] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-xl" id="skills">
          <SectionHeading title="Skills" subtitle="What I do" />
          <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
            <div className="space-y-4">
              <div className="rounded-[2rem] border border-sky-300/15 bg-sky-500/5 p-6 shadow-glow">
                <p className="text-sm uppercase tracking-[0.24em] text-sky-200/70">Expertise</p>
                <h3 className="mt-4 text-2xl font-semibold text-white">Cloud & Data Engineering</h3>
                <p className="mt-3 text-slate-200/85">
                  Skilled in building cloud architectures, data pipelines, analytics dashboards, and full stack web solutions using modern tools and frameworks.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {['Programming', 'Cloud', 'Data Engineering', 'Communication'].map((title) => (
                  <div key={title} className="glass-card rounded-3xl border border-white/10 p-5">
                    <h4 className="text-base font-semibold text-white">{title}</h4>
                    <p className="mt-2 text-sm text-slate-200/80">Strong foundation in technical execution, collaboration, and presenting cloud data solutions.</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-3">
              {skills.map((skill) => (
                <SkillTag key={skill} label={skill} />
              ))}
            </div>
          </div>
        </section>

        <section className="mb-20 rounded-[3rem] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-xl" id="certifications">
          <SectionHeading title="Certifications" subtitle="Professional Achievements" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((certificate) => (
              <motion.div
                key={certificate}
                whileHover={{ y: -8 }}
                className="glass-card rounded-3xl border border-white/10 p-6"
              >
                <p className="text-sm uppercase tracking-[0.24em] text-cyan-200/70">Certification</p>
                <h3 className="mt-4 text-lg font-semibold text-white">{certificate}</h3>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mb-20" id="projects">
          <SectionHeading title="Featured Projects" subtitle="Highlights" />
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </section>

        <section className="mb-20 rounded-[3rem] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-xl" id="experience">
          <SectionHeading title="Experience" subtitle="Project & Learning" />
          <div className="grid gap-6 sm:grid-cols-2">
            {['Deloitte Australia Data Analytics Virtual Experience', 'Business Analytics', 'Dashboard Development', 'Data Visualization', 'Decision Making', 'IBM Generative AI Learning', 'AWS Cloud Learning'].map((item) => (
              <div key={item} className="glass-card rounded-3xl border border-white/10 p-6">
                <p className="text-sm uppercase tracking-[0.24em] text-sky-200/70">Experience</p>
                <p className="mt-3 text-lg font-semibold text-white">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20 rounded-[3rem] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-xl" id="achievements">
          <SectionHeading title="Achievements" subtitle="Recognition" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {['AWS Cloud Learner', 'Cloud Project Developer', 'Data Analytics Enthusiast', 'Full Stack Developer'].map((item) => (
              <div key={item} className="rounded-3xl border border-sky-300/15 bg-sky-500/5 p-6 text-center shadow-glow">
                <p className="text-lg font-semibold text-white">{item}</p>
              </div>
            ))}
          </div>
        </section>

        

        <section className="mb-20 rounded-[3rem] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-xl" id="contact">
          <SectionHeading title="Contact" subtitle="Let&apos;s connect" />
          <div className="grid gap-10 lg:grid-cols-[0.9fr_0.9fr]">
            <div className="space-y-6 rounded-[2rem] border border-white/10 bg-sky-500/5 p-8 shadow-glow">
              <p className="text-lg font-semibold text-white">Send a message</p>
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                <input name="user_name" className="w-full rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none placeholder:text-slate-400" placeholder="Name" required />
                <input name="user_email" type="email" className="w-full rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none placeholder:text-slate-400" placeholder="Email" required />
                <textarea name="message" className="w-full rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none placeholder:text-slate-400" rows={5} placeholder="Message" required />
                <button type="submit" className="inline-flex rounded-3xl bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400">
                  Send Message
                </button>
              </form>
              {messageStatus && <p className="text-sm text-slate-300">{messageStatus}</p>}
            </div>
            <div className="space-y-6 rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glow">
              <div className="flex items-center gap-4">
                <div className="rounded-3xl bg-sky-500/10 p-4 text-xl text-sky-300"><FaLinkedin /></div>
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-sky-200/70">LinkedIn</p>
                  <p className="mt-1 text-base text-slate-200/80">linkedin.com/in/yashodeep-raut</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="rounded-3xl bg-sky-500/10 p-4 text-xl text-sky-300"><FaGithub /></div>
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-sky-200/70">GitHub</p>
                  <p className="mt-1 text-base text-slate-200/80">github.com/yashodeepraut</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="rounded-3xl bg-sky-500/10 p-4 text-xl text-sky-300"><BsLightningChargeFill /></div>
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-sky-200/70">Location</p>
                  <p className="mt-1 text-base text-slate-200/80">Pune, Maharashtra</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="rounded-[3rem] border border-white/10 bg-white/5 p-6 text-center text-slate-300 shadow-glow">
          <p>Built with React + Tailwind + Framer Motion</p>
          <p className="mt-3 text-sm text-slate-400">© 2026 Yashodeep Dilip Raut</p>
        </footer>
      </div>
      <a href="#top" className="fixed bottom-6 right-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-sky-500/20 text-sky-100 shadow-glow transition hover:bg-sky-400/30">
        <FaAngleUp />
      </a>
    </div>
  );
}
