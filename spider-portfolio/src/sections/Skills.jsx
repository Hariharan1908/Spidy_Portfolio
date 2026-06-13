import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import WebBg from '../components/WebBg';

const categories = [
  {
    name: 'Frontend', color: '#E62429',
    skills: [
      { name: 'React', level: 95 },
      { name: 'TypeScript', level: 88 },
      { name: 'Next.js', level: 85 },
      { name: 'Tailwind', level: 92 },
      { name: 'Framer Motion', level: 80 },
    ]
  },
  {
    name: 'Backend', color: '#1E90FF',
    skills: [
      { name: 'Node.js', level: 90 },
      { name: 'Python', level: 78 },
      { name: 'GraphQL', level: 82 },
      { name: 'PostgreSQL', level: 85 },
      { name: 'Redis', level: 72 },
    ]
  },
  {
    name: 'DevOps', color: '#9B59B6',
    skills: [
      { name: 'Docker', level: 83 },
      { name: 'AWS', level: 77 },
      { name: 'CI/CD', level: 85 },
      { name: 'Kubernetes', level: 65 },
      { name: 'Terraform', level: 60 },
    ]
  },
];

function SkillBar({ name, level, color, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} style={{ marginBottom: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7 }}>
        <span style={{ fontFamily: 'Rajdhani', fontWeight: 600, fontSize: 14, letterSpacing: 1, color: 'rgba(240,240,255,0.8)' }}>{name}</span>
        <span style={{ fontFamily: 'Bangers', fontSize: 16, letterSpacing: 1, color }}>
          <motion.span initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: delay + 0.5 }}>{level}%</motion.span>
        </span>
      </div>
      <div style={{ height: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 3, overflow: 'hidden' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
          style={{
            height: '100%', borderRadius: 3,
            background: `linear-gradient(90deg, ${color}aa, ${color})`,
            boxShadow: `0 0 12px ${color}66`,
            position: 'relative',
          }}
        >
          <motion.div
            animate={{ x: ['0%', '100%', '0%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute', top: 0, bottom: 0, width: '30%',
              background: `linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)`,
              borderRadius: 3,
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [active, setActive] = useState(0);

  return (
    <section id="skills" ref={ref} style={{
      minHeight: '100vh', background: 'var(--black)', position: 'relative',
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      padding: '100px 6vw', overflow: 'hidden',
    }}>
      <WebBg opacity={0.07} corner="top-left" size={520} />

      {/* Section header */}
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.7 }}
        style={{ textAlign: 'center', marginBottom: 70, position: 'relative', zIndex: 2 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, marginBottom: 16 }}>
          <div style={{ width: 50, height: 1.5, background: 'linear-gradient(90deg, transparent, #E62429)' }} />
          <span style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 12, letterSpacing: 4, color: '#E62429', textTransform: 'uppercase' }}>Powers & Abilities</span>
          <div style={{ width: 50, height: 1.5, background: 'linear-gradient(90deg, #E62429, transparent)' }} />
        </div>
        <h2 style={{ fontFamily: 'Bangers', fontSize: 'clamp(50px, 6vw, 90px)', letterSpacing: 4, color: 'var(--white)', lineHeight: 0.95 }}>
          My <span style={{ color: '#E62429' }}>Superpowers</span>
        </h2>
      </motion.div>

      {/* Category tabs */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 50, position: 'relative', zIndex: 2 }}>
        {categories.map((cat, i) => (
          <motion.button
            key={cat.name}
            onClick={() => setActive(i)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            style={{
              background: active === i ? cat.color : 'transparent',
              border: `1.5px solid ${active === i ? cat.color : 'rgba(255,255,255,0.15)'}`,
              borderRadius: 4, padding: '10px 28px',
              fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 14,
              letterSpacing: 2, color: active === i ? 'white' : 'rgba(240,240,255,0.5)',
              cursor: 'pointer', textTransform: 'uppercase',
              transition: 'all 0.25s', boxShadow: active === i ? `0 0 20px ${cat.color}44` : 'none',
            }}
          >
            {cat.name}
          </motion.button>
        ))}
      </div>

      {/* Skills display */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px 80px', maxWidth: 900, margin: '0 auto', width: '100%', position: 'relative', zIndex: 2 }}>
        {categories[active].skills.map((skill, i) => (
          <motion.div
            key={skill.name + active}
            initial={{ x: i % 2 === 0 ? -30 : 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <SkillBar
              name={skill.name}
              level={skill.level}
              color={categories[active].color}
              delay={i * 0.1 + 0.2}
            />
          </motion.div>
        ))}
      </div>

      {/* Tech stack bubbles */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.8, duration: 0.7 }}
        style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginTop: 60, position: 'relative', zIndex: 2 }}
      >
        {['Vite', 'Prisma', 'tRPC', 'Supabase', 'Vercel', 'Figma', 'Jest', 'GitHub Actions'].map((tech, i) => (
          <motion.span
            key={tech}
            whileHover={{ scale: 1.1, borderColor: '#E62429', color: '#E62429' }}
            style={{
              fontFamily: 'Rajdhani', fontWeight: 600, fontSize: 13, letterSpacing: 1.5,
              color: 'rgba(240,240,255,0.45)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 30, padding: '6px 16px',
              cursor: 'default', transition: 'all 0.2s',
              textTransform: 'uppercase',
            }}
          >
            {tech}
          </motion.span>
        ))}
      </motion.div>
    </section>
  );
}
