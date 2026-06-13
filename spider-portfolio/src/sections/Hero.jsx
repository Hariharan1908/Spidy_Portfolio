import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import WebBg from '../components/WebBg';

const glitch = `
@keyframes glitch1 {
  0%,100% { clip-path: inset(0 0 95% 0); transform: translateX(-4px); }
  50% { clip-path: inset(0 0 5% 0); transform: translateX(4px); }
}
@keyframes glitch2 {
  0%,100% { clip-path: inset(60% 0 0 0); transform: translateX(4px); }
  50% { clip-path: inset(10% 0 70% 0); transform: translateX(-4px); }
}
@keyframes swing {
  0% { transform: rotate(-35deg) translateY(-30px); }
  50% { transform: rotate(8deg) translateY(20px); }
  100% { transform: rotate(-35deg) translateY(-30px); }
}
@keyframes webPulse {
  0%,100% { opacity:0.06; transform:scale(1) }
  50% { opacity:0.12; transform:scale(1.02) }
}
@keyframes float {
  0%,100% { transform: translateY(0px) }
  50% { transform: translateY(-18px) }
}
@keyframes scanline {
  0% { transform: translateY(-100%) }
  100% { transform: translateY(100vh) }
}
`;

export default function Hero() {
  const webRef = useRef(null);

  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = glitch;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <section id="home" style={{
      minHeight: '100vh', background: 'var(--black)', position: 'relative',
      display: 'flex', alignItems: 'center', overflow: 'hidden',
    }}>
      {/* Animated grid lines */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: `
          linear-gradient(rgba(230,36,41,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(230,36,41,0.04) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }} />

      {/* Web backgrounds */}
      <WebBg opacity={0.07} corner="top-right" size={600} />
      <WebBg opacity={0.05} corner="bottom-left" size={400} />

      {/* Scanline effect */}
      <div style={{
        position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0, pointerEvents: 'none',
      }}>
        <div style={{
          position: 'absolute', width: '100%', height: '2px',
          background: 'linear-gradient(90deg, transparent, rgba(230,36,41,0.15), transparent)',
          animation: 'scanline 6s linear infinite',
        }} />
      </div>

      {/* Left content */}
      <div style={{ position: 'relative', zIndex: 2, padding: '0 6vw', maxWidth: '55%' }}>
        {/* Eyebrow */}
        <motion.div
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}
        >
          <div style={{ width: 40, height: 2, background: '#E62429' }} />
          <span style={{
            fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 13,
            letterSpacing: 4, color: '#E62429', textTransform: 'uppercase'
          }}>
            Devops Engineer
          </span>
        </motion.div>

        {/* Main title with glitch */}
        <div style={{ position: 'relative', marginBottom: 8 }}>
          <motion.h1
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: 'Bangers', fontSize: 'clamp(64px, 9vw, 130px)',
              lineHeight: 0.9, letterSpacing: 4,
              color: 'var(--white)', position: 'relative',
            }}
          >
            YOUR
            <br />
            <span style={{ color: '#E62429', textShadow: '0 0 40px rgba(230,36,41,0.5)' }}>
              FRIENDLY
            </span>
            <br />
            DEVELOPER
          </motion.h1>

          {/* Glitch layers */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0,
            fontFamily: 'Bangers', fontSize: 'clamp(64px, 9vw, 130px)',
            lineHeight: 0.9, letterSpacing: 4, color: '#1E90FF',
            mixBlendMode: 'screen', animation: 'glitch1 4s infinite',
            pointerEvents: 'none', userSelect: 'none',
          }}>YOUR<br />FRIENDLY<br />DEVELOPER</div>
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0,
            fontFamily: 'Bangers', fontSize: 'clamp(64px, 9vw, 130px)',
            lineHeight: 0.9, letterSpacing: 4, color: '#E62429',
            mixBlendMode: 'screen', animation: 'glitch2 4s infinite 0.2s',
            pointerEvents: 'none', userSelect: 'none',
          }}>YOUR<br />FRIENDLY<br />DEVELOPER</div>
        </div>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          style={{
            fontFamily: 'Inter', fontSize: 17, lineHeight: 1.7,
            color: 'rgba(240,240,255,0.6)', maxWidth: 460, marginBottom: 40,
          }}
        >
          Crafting extraordinary digital experiences from the heights of the city.
          With great code comes great responsibility.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          style={{ display: 'flex', gap: 16, alignItems: 'center' }}
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 8px 30px rgba(230,36,41,0.5)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior:'smooth' })}
            style={{
              background: 'linear-gradient(135deg, #E62429 0%, #B01C20 100%)',
              border: 'none', borderRadius: 4, padding: '14px 36px',
              fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 15,
              letterSpacing: 3, color: 'white', cursor: 'pointer',
              textTransform: 'uppercase',
            }}
          >
            View Work
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, borderColor: '#E62429', color: '#E62429' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior:'smooth' })}
            style={{
              background: 'transparent',
              border: '1.5px solid rgba(240,240,255,0.25)', borderRadius: 4,
              padding: '13px 36px',
              fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 15,
              letterSpacing: 3, color: 'rgba(240,240,255,0.7)', cursor: 'pointer',
              textTransform: 'uppercase', transition: 'all 0.2s',
            }}
          >
            About Me
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          style={{ display: 'flex', gap: 40, marginTop: 52 }}
        >
          {[['1+', 'Years Exp'], ['10+', 'Projects'], ['100%', 'Uptime']].map(([num, label]) => (
            <div key={label}>
              <div style={{ fontFamily: 'Bangers', fontSize: 36, letterSpacing: 2, color: '#E62429', lineHeight: 1 }}>{num}</div>
              <div style={{ fontFamily: 'Rajdhani', fontSize: 12, letterSpacing: 2, color: 'rgba(240,240,255,0.4)', textTransform: 'uppercase' }}>{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Right — Spider-Man silhouette + web */}
      <div style={{
        position: 'absolute', right: '4vw', top: '50%', transform: 'translateY(-50%)',
        zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center',
      }}>
        {/* Web rope */}
        <motion.div
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ width: 2, height: 120, background: 'linear-gradient(180deg, rgba(230,36,41,0.8), rgba(230,36,41,0.2))', transformOrigin: 'top' }}
        />

        {/* Spiderman figure */}
        <motion.div
          initial={{ y: -200, opacity: 0, rotate: -40 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          transition={{ duration: 1.2, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ animation: 'float 4s ease-in-out infinite', marginTop: -8 }}
        >
          <SpiderManSVG />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{
          position: 'absolute', bottom: 36, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        }}
      >
        <span style={{ fontFamily: 'Rajdhani', fontSize: 11, letterSpacing: 3, color: 'rgba(240,240,255,0.3)', textTransform: 'uppercase' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ width: 1.5, height: 40, background: 'linear-gradient(180deg, #E62429, transparent)' }}
        />
      </motion.div>
    </section>
  );
}

function SpiderManSVG() {
  return (
    <svg width="260" height="340" viewBox="0 0 260 340" fill="none">
      {/* Glow */}
      <ellipse cx="130" cy="320" rx="60" ry="12" fill="rgba(230,36,41,0.15)" />

      {/* Body */}
      <ellipse cx="130" cy="185" rx="42" ry="55" fill="#E62429" />
      {/* Chest web pattern */}
      <path d="M130 135 L130 235" stroke="rgba(0,0,0,0.3)" strokeWidth="1" />
      <path d="M90 165 Q130 155 170 165" stroke="rgba(0,0,0,0.3)" strokeWidth="1" fill="none" />
      <path d="M88 190 Q130 178 172 190" stroke="rgba(0,0,0,0.3)" strokeWidth="1" fill="none" />
      <path d="M90 215 Q130 205 170 215" stroke="rgba(0,0,0,0.3)" strokeWidth="1" fill="none" />

      {/* Spider emblem */}
      <g transform="translate(115, 170)">
        <ellipse cx="15" cy="8" rx="10" ry="6" fill="#0A0A0F" opacity="0.7" />
        <ellipse cx="15" cy="18" rx="6" ry="10" fill="#0A0A0F" opacity="0.7" />
        {/* Legs */}
        {[-1,1].map(s => [1,2,3,4].map(l => (
          <line key={`${s}${l}`}
            x1="15" y1={8 + l * 3}
            x2={15 + s * (8 + l * 4)} y2={4 + l * 5}
            stroke="#0A0A0F" strokeWidth="1.5" opacity="0.7"
          />
        )))}
      </g>

      {/* Head */}
      <ellipse cx="130" cy="118" rx="32" ry="34" fill="#E62429" />
      {/* Eye left */}
      <path d="M108 112 Q118 103 128 112 Q118 120 108 112Z" fill="white" opacity="0.9" />
      {/* Eye right */}
      <path d="M132 112 Q142 103 152 112 Q142 120 132 112Z" fill="white" opacity="0.9" />
      {/* Head web lines */}
      <path d="M130 84 L130 118" stroke="rgba(0,0,0,0.25)" strokeWidth="0.8" />
      <path d="M98 100 Q130 92 162 100" stroke="rgba(0,0,0,0.25)" strokeWidth="0.8" fill="none" />

      {/* Left arm swinging */}
      <path d="M90 160 Q50 130 30 90" stroke="#E62429" strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M90 160 Q50 130 30 90" stroke="#B01C20" strokeWidth="8" strokeLinecap="round" fill="none" />
      {/* Web shooting hand */}
      <circle cx="30" cy="90" r="9" fill="#E62429" />
      <circle cx="30" cy="90" r="5" fill="#1565C0" />
      {/* Web from hand */}
      <path d="M30 90 L30 10 Q30 0 20 -5" stroke="rgba(230,36,41,0.6)" strokeWidth="1.5" fill="none" />

      {/* Right arm */}
      <path d="M170 160 Q200 145 215 170" stroke="#E62429" strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M170 160 Q200 145 215 170" stroke="#B01C20" strokeWidth="8" strokeLinecap="round" fill="none" />
      <circle cx="215" cy="170" r="9" fill="#E62429" />

      {/* Legs */}
      <path d="M115 235 Q100 270 90 305" stroke="#E62429" strokeWidth="16" strokeLinecap="round" fill="none" />
      <path d="M115 235 Q100 270 90 305" stroke="#B01C20" strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M145 235 Q158 272 165 306" stroke="#E62429" strokeWidth="16" strokeLinecap="round" fill="none" />
      <path d="M145 235 Q158 272 165 306" stroke="#B01C20" strokeWidth="10" strokeLinecap="round" fill="none" />

      {/* Boots */}
      <path d="M90 305 Q80 318 75 322 Q90 330 105 318" fill="#1565C0" />
      <path d="M165 306 Q175 319 180 322 Q165 330 150 318" fill="#1565C0" />

      {/* Glow aura */}
      <ellipse cx="130" cy="185" rx="50" ry="65" fill="none" stroke="rgba(230,36,41,0.12)" strokeWidth="20" />
    </svg>
  );
}
