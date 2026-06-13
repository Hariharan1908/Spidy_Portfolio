import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import WebBg from '../components/WebBg';
import emailjs from '@emailjs/browser';

const socials = [
  { name: 'LinkedIn', icon: '💼', url: 'https://www.linkedin.com/in/hariharan-palani/', desc: 'Connect with me' },
  { name: 'GitHub', icon: '⌨️', url: 'https://github.com/Hariharan1908', desc: 'See my code' },
  { name: 'Email', icon: '📧', url: 'mailto:harishps1219@gmail.com', desc: 'harishps1219@gmail.com' },
  { name: 'Contact', icon: '📞', url: 'tel:+918489911622', desc: '+91 8489911622' }
];

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          reply_to: form.email,
        },
        PUBLIC_KEY
      );

      setSent(true);
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      console.error('Email Error:', err);
      setError('Failed to send message (or) Please contact me directly at harishps1219@gmail.com');
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: '100%', background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)', borderRadius: 6,
    padding: '14px 18px', color: 'var(--white)',
    fontFamily: 'Inter', fontSize: 15, outline: 'none',
    transition: 'border-color 0.2s',
  };

  return (
    <section id="contact" ref={ref} style={{
      minHeight: '100vh', background: 'var(--black)', position: 'relative',
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      padding: '100px 6vw', overflow: 'hidden',
    }}>
      <WebBg opacity={0.07} corner="bottom-left" size={500} />
      <WebBg opacity={0.05} corner="top-right" size={350} />

      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.7 }}
        style={{ textAlign: 'center', marginBottom: 70 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, marginBottom: 16 }}>
          <div style={{ width: 50, height: 1.5, background: 'linear-gradient(90deg, transparent, #E62429)' }} />
          <span style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 12, letterSpacing: 4, color: '#E62429', textTransform: 'uppercase' }}>Signal the Spider</span>
          <div style={{ width: 50, height: 1.5, background: 'linear-gradient(90deg, #E62429, transparent)' }} />
        </div>
        <h2 style={{ fontFamily: 'Bangers', fontSize: 'clamp(50px, 6vw, 90px)', letterSpacing: 4, color: 'var(--white)', lineHeight: 0.95 }}>
          Shoot Me a<br /><span style={{ color: '#E62429' }}>Web</span>
        </h2>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', maxWidth: 1100, margin: '0 auto', width: '100%' }}>

        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={inView ? { x: 0, opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p style={{ fontSize: 17, lineHeight: 1.8, color: 'rgba(240,240,255,0.6)', marginBottom: 40 }}>
            Whether you have a project idea, a job offer, or just want to say hey — I'm friendly! Send me a signal and I'll swing over.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {socials.map((s, i) => (
              <motion.a
                key={s.name}
                href={s.url}
                initial={{ x: -30, opacity: 0 }}
                animate={inView ? { x: 0, opacity: 1 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                whileHover={{ x: 8, borderColor: 'rgba(230,36,41,0.4)' }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 16,
                  padding: '14px 20px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 8, textDecoration: 'none',
                  transition: 'all 0.2s',
                }}
              >
                <span style={{ fontSize: 24 }}>{s.icon}</span>
                <div>
                  <div style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 15, letterSpacing: 1, color: 'var(--white)' }}>{s.name}</div>
                  <div style={{ fontFamily: 'Inter', fontSize: 12, color: 'rgba(240,240,255,0.4)' }}>{s.desc}</div>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={inView ? { x: 0, opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <AnimatePresence mode="wait">
            {!sent ? (
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onSubmit={handleSubmit}
                style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
              >
                <div>
                  <label style={{ fontFamily: 'Rajdhani', fontWeight: 600, fontSize: 12, letterSpacing: 2, color: 'rgba(240,240,255,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Name</label>
                  <input
                    required
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = 'rgba(230,36,41,0.5)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </div>
                <div>
                  <label style={{ fontFamily: 'Rajdhani', fontWeight: 600, fontSize: 12, letterSpacing: 2, color: 'rgba(240,240,255,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Email</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = 'rgba(230,36,41,0.5)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </div>
                <div>
                  <label style={{ fontFamily: 'Rajdhani', fontWeight: 600, fontSize: 12, letterSpacing: 2, color: 'rgba(240,240,255,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Message</label>
                  <textarea
                    required
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="What do you need?"
                    rows={5}
                    style={{ ...inputStyle, resize: 'vertical', minHeight: 130 }}
                    onFocus={e => e.target.style.borderColor = 'rgba(230,36,41,0.5)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </div>

                {error && (
                  <div style={{ color: '#E62429', fontSize: 13, fontFamily: 'Inter' }}>{error}</div>
                )}

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: loading ? 1 : 1.03, boxShadow: '0 8px 30px rgba(230,36,41,0.4)' }}
                  whileTap={{ scale: loading ? 1 : 0.97 }}
                  style={{
                    background: 'linear-gradient(135deg, #E62429, #B01C20)',
                    border: 'none', borderRadius: 6, padding: '16px',
                    fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 15,
                    letterSpacing: 3, color: 'white',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    opacity: loading ? 0.7 : 1,
                    textTransform: 'uppercase',
                  }}
                >
                  {loading ? 'Sending...' : '🕷 Shoot the Web'}
                </motion.button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 200 }}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  height: '100%', textAlign: 'center', padding: '60px 20px',
                  background: 'rgba(230,36,41,0.05)', border: '1px solid rgba(230,36,41,0.2)',
                  borderRadius: 12,
                }}
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.8 }}
                  style={{ fontSize: 60, marginBottom: 20 }}
                >🕷️</motion.div>
                <div style={{ fontFamily: 'Bangers', fontSize: 36, letterSpacing: 3, color: '#E62429', marginBottom: 12 }}>Web Sent!</div>
                <div style={{ fontSize: 15, color: 'rgba(240,240,255,0.55)', lineHeight: 1.7 }}>
                  I'll swing over as soon as I catch it.<br />Usually within 24 hours!
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.9 }}
        style={{
          textAlign: 'center', marginTop: 80, paddingTop: 40,
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div style={{ fontFamily: 'Bangers', fontSize: 22, letterSpacing: 3, color: 'var(--white)', marginBottom: 8 }}>
          Hari.<span style={{ color: '#E62429' }}>dev</span>
        </div>
        <div style={{ fontFamily: 'Rajdhani', fontSize: 13, letterSpacing: 2, color: 'rgba(240,240,255,0.3)', textTransform: 'uppercase' }}>
          With great code comes great responsibility. © 2026
        </div>
      </motion.div>
    </section>
  );
}