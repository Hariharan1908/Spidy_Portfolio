import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import WebBg from '../components/WebBg';

const projects = [
  {
    id: 1,
    title: 'WebSlinger',
    category: 'Full-Stack App',
    desc: 'A real-time collaboration platform that lets teams move as fast as a web-shooter — live cursors, shared docs, instant sync.',
    tech: ['React', 'Socket.io', 'Node', 'MongoDB'],
    color: '#E62429',
    accent: '#FF6B6B',
    emoji: '🕸',
    links: { live: '#', github: '#' },
  },
  {
    id: 2,
    title: 'Daily Bugle',
    category: 'News Platform',
    desc: 'J. Jonah Jameson approved — a high-performance news aggregation platform with AI-powered summaries and real-time feeds.',
    tech: ['Next.js', 'OpenAI', 'PostgreSQL', 'Redis'],
    color: '#1565C0',
    accent: '#1E90FF',
    emoji: '📰',
    links: { live: '#', github: '#' },
  },
  {
    id: 3,
    title: 'OsCorp Dashboard',
    category: 'Admin Panel',
    desc: 'Corporate-grade analytics dashboard with customizable widgets, real-time KPIs, and role-based access — Norman would approve.',
    tech: ['React', 'D3.js', 'GraphQL', 'AWS'],
    color: '#27AE60',
    accent: '#2ECC71',
    emoji: '📊',
    links: { live: '#', github: '#' },
  },
  {
    id: 4,
    title: 'SpiderSense',
    category: 'Mobile App',
    desc: 'Threat detection meets UX — a personal safety app with location sharing, emergency alerts, and beautiful motion design.',
    tech: ['React Native', 'Expo', 'Firebase', 'Maps'],
    color: '#9B59B6',
    accent: '#BB8FCE',
    emoji: '📱',
    links: { live: '#', github: '#' },
  },
  {
    id: 5,
    title: 'Multiverse API',
    category: 'Backend Service',
    desc: 'Scalable REST + GraphQL API serving 50k+ requests/day — across every universe, the uptime is 99.99%.',
    tech: ['Node.js', 'GraphQL', 'Docker', 'k8s'],
    color: '#E67E22',
    accent: '#F39C12',
    emoji: '⚡',
    links: { live: '#', github: '#' },
  },
  {
    id: 6,
    title: 'Aunt May\'s Shop',
    category: 'E-Commerce',
    desc: 'Pixel-perfect e-commerce store with animations that delight, a seamless checkout flow, and performance scores to brag about.',
    tech: ['Next.js', 'Stripe', 'Sanity', 'Vercel'],
    color: '#E62429',
    accent: '#FF9A9A',
    emoji: '🛒',
    links: { live: '#', github: '#' },
  },
];

function ProjectCard({ project, index, inView }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ y: 60, opacity: 0 }}
      animate={inView ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{ perspective: 1000 }}
    >
      <motion.div
        animate={{ rotateY: hovered ? 2 : 0, rotateX: hovered ? -2 : 0, scale: hovered ? 1.02 : 1 }}
        transition={{ duration: 0.3 }}
        style={{
          background: 'var(--black3)',
          border: `1px solid ${hovered ? project.color + '55' : 'rgba(255,255,255,0.07)'}`,
          borderRadius: 12,
          overflow: 'hidden',
          cursor: 'pointer',
          boxShadow: hovered ? `0 20px 50px ${project.color}22` : '0 4px 20px rgba(0,0,0,0.3)',
          transition: 'border-color 0.3s, box-shadow 0.3s',
          position: 'relative',
        }}
      >
        {/* Top color strip */}
        <div style={{ height: 4, background: `linear-gradient(90deg, ${project.color}, ${project.accent})` }} />

        {/* Card content */}
        <div style={{ padding: '28px 28px 24px' }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
            <div>
              <span style={{
                fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 11, letterSpacing: 3,
                color: project.color, textTransform: 'uppercase',
              }}>
                {project.category}
              </span>
              <div style={{ fontFamily: 'Bangers', fontSize: 28, letterSpacing: 2, color: 'var(--white)', lineHeight: 1.1, marginTop: 4 }}>
                {project.title}
              </div>
            </div>
            <motion.div
              animate={{ rotate: hovered ? 360 : 0 }}
              transition={{ duration: 0.6 }}
              style={{ fontSize: 32, filter: hovered ? `drop-shadow(0 0 8px ${project.color})` : 'none' }}
            >
              {project.emoji}
            </motion.div>
          </div>

          <p style={{ fontSize: 14, lineHeight: 1.7, color: 'rgba(240,240,255,0.55)', marginBottom: 22 }}>
            {project.desc}
          </p>

          {/* Tech stack */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
            {project.tech.map(t => (
              <span key={t} style={{
                fontFamily: 'Rajdhani', fontWeight: 600, fontSize: 11, letterSpacing: 1.5,
                color: project.color, background: project.color + '15',
                border: `1px solid ${project.color}30`,
                borderRadius: 3, padding: '3px 10px', textTransform: 'uppercase',
              }}>{t}</span>
            ))}
          </div>

          {/* Links */}
          <div style={{ display: 'flex', gap: 12 }}>
            <motion.a
              href={project.links.live}
              whileHover={{ scale: 1.05 }}
              style={{
                fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 12, letterSpacing: 2,
                color: 'white', background: `linear-gradient(135deg, ${project.color}, ${project.accent})`,
                borderRadius: 4, padding: '8px 18px', textDecoration: 'none',
                textTransform: 'uppercase',
              }}
            >
              Live Demo
            </motion.a>
            <motion.a
              href={project.links.github}
              whileHover={{ scale: 1.05, borderColor: project.color, color: project.color }}
              style={{
                fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 12, letterSpacing: 2,
                color: 'rgba(240,240,255,0.5)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 4, padding: '8px 18px', textDecoration: 'none',
                textTransform: 'uppercase', transition: 'all 0.2s',
              }}
            >
              GitHub
            </motion.a>
          </div>
        </div>

        {/* Hover web corner */}
        {hovered && (
          <motion.svg
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: 'absolute', bottom: -10, right: -10, pointerEvents: 'none' }}
            width="80" height="80" viewBox="0 0 80 80"
          >
            {[15,30,45,60].map(r => (
              <circle key={r} cx="80" cy="80" r={r} fill="none" stroke={project.color} strokeWidth="0.6" opacity="0.3" />
            ))}
            {[0, 30, 60, 90, 120, 150].map(a => (
              <line key={a} x1="80" y1="80" x2={80 + Math.cos(a*Math.PI/180)*70} y2={80 + Math.sin(a*Math.PI/180)*70}
                stroke={project.color} strokeWidth="0.5" opacity="0.2" />
            ))}
          </motion.svg>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="projects" ref={ref} style={{
      minHeight: '100vh', background: 'var(--black2)', position: 'relative',
      padding: '100px 6vw', overflow: 'hidden',
    }}>
      <WebBg opacity={0.06} corner="top-right" size={480} />

      {/* Header */}
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.7 }}
        style={{ textAlign: 'center', marginBottom: 70 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, marginBottom: 16 }}>
          <div style={{ width: 50, height: 1.5, background: 'linear-gradient(90deg, transparent, #E62429)' }} />
          <span style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 12, letterSpacing: 4, color: '#E62429', textTransform: 'uppercase' }}>Case Files</span>
          <div style={{ width: 50, height: 1.5, background: 'linear-gradient(90deg, #E62429, transparent)' }} />
        </div>
        <h2 style={{ fontFamily: 'Bangers', fontSize: 'clamp(50px, 6vw, 90px)', letterSpacing: 4, color: 'var(--white)', lineHeight: 0.95 }}>
          Crime-Fighting<br /><span style={{ color: '#E62429' }}>Projects</span>
        </h2>
      </motion.div>

      {/* Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
        gap: 24, maxWidth: 1200, margin: '0 auto',
      }}>
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} inView={inView} />
        ))}
      </div>
    </section>
  );
}
