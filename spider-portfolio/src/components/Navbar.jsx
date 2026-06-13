import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const links = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: '16px 40px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: scrolled ? 'rgba(10,10,15,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(230,36,41,0.15)' : 'none',
        transition: 'all 0.4s ease',
      }}
    >
      {/* Logo */}
      <motion.div whileHover={{ scale: 1.05 }} style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={() => scrollTo('home')}>
        <svg width="36" height="36" viewBox="0 0 36 36">
          <circle cx="18" cy="18" r="17" fill="#E62429" stroke="none" />
          <text x="18" y="24" textAnchor="middle" fill="white" fontSize="18" fontFamily="Bangers">HP</text>
          {/* Web lines */}
          {[0,60,120,180,240,300].map(a => (
            <line key={a} x1="18" y1="18"
              x2={18 + Math.cos(a*Math.PI/180)*17}
              y2={18 + Math.sin(a*Math.PI/180)*17}
              stroke="rgba(255,255,255,0.2)" strokeWidth="0.7" />
          ))}
        </svg>
        <span style={{ fontFamily: 'Bangers', fontSize: 22, letterSpacing: 2, color: '#F0F0FF' }}>
          Hariharan_Palanivel.dev
        </span>
      </motion.div>

      {/* Desktop links */}
      <div style={{ display: 'flex', gap: 36 }}>
        {links.map((l, i) => (
          <motion.button
            key={l}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.08 }}
            whileHover={{ color: '#E62429', y: -2 }}
            onClick={() => scrollTo(l)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: 'Rajdhani', fontWeight: 600, fontSize: 15,
              letterSpacing: 1.5, color: 'rgba(240,240,255,0.7)',
              textTransform: 'uppercase', transition: 'color 0.2s',
            }}
          >
            {l}
          </motion.button>
        ))}
      </div>

      {/* CTA */}
      <motion.button
        whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(230,36,41,0.5)' }}
        whileTap={{ scale: 0.97 }}
        onClick={() => scrollTo('contact')}
        style={{
          background: 'linear-gradient(135deg, #E62429, #B01C20)',
          border: 'none', borderRadius: 4, padding: '9px 22px',
          fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 14,
          letterSpacing: 2, color: 'white', cursor: 'pointer',
          textTransform: 'uppercase',
        }}
      >
        Hire Me
      </motion.button>
    </motion.nav>
  );
}
