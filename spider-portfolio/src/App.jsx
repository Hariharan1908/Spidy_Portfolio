import './index.css';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

function Loader({ onDone }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); setTimeout(onDone, 500); return 100; }
        return p + 2;
      });
    }, 28);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.5 }}
      style={{
        position: 'fixed', inset: 0, background: '#0A0A0F', zIndex: 9999,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        style={{ marginBottom: 32 }}
      >
        <svg width="90" height="90" viewBox="0 0 90 90">
          {[20, 33, 42].map((r) => (
            <circle key={r} cx="45" cy="45" r={r} fill="none" stroke="#E62429" strokeWidth="0.8" opacity="0.5" />
          ))}
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * Math.PI * 2;
            return <line key={i} x1="45" y1="45" x2={45 + Math.cos(a)*42} y2={45 + Math.sin(a)*42} stroke="#E62429" strokeWidth="0.7" opacity="0.4" />;
          })}
          <circle cx="45" cy="45" r="8" fill="#E62429" />
          <text x="45" y="49" textAnchor="middle" fill="white" fontSize="9" fontFamily="Bangers">SP</text>
        </svg>
      </motion.div>

      <div style={{ fontFamily: 'Bangers', fontSize: 36, letterSpacing: 4, color: '#F0F0FF', marginBottom: 6 }}>
        Hari<span style={{ color: '#E62429' }}>.dev</span>
      </div>
      <div style={{ fontFamily: 'Rajdhani', fontSize: 12, letterSpacing: 3, color: 'rgba(240,240,255,0.3)', textTransform: 'uppercase', marginBottom: 32 }}>
        Swinging in...
      </div>
      <div style={{ width: 200, height: 3, background: 'rgba(255,255,255,0.07)', borderRadius: 2 }}>
        <motion.div style={{ height: '100%', background: '#E62429', borderRadius: 2, width: progress + '%', boxShadow: '0 0 10px #E62429' }} />
      </div>
      <div style={{ fontFamily: 'Rajdhani', fontSize: 13, color: '#E62429', marginTop: 8 }}>{progress}%</div>
    </motion.div>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div style={{ background: '#0A0A0F' }}>
      <AnimatePresence>
        {!loaded && <Loader key="loader" onDone={() => setLoaded(true)} />}
      </AnimatePresence>
      {loaded && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <Cursor />
          <Navbar />
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </motion.div>
      )}
    </div>
  );
}
