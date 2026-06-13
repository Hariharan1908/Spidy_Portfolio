import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import WebBg from "../components/WebBg";
import Resume from "../assets/Hariharan_Resume.pdf"; // Rename your PDF to avoid spaces if possible

const traits = [
  {
    icon: "⚡",
    label: "Fast",
    desc: "Lightning-fast load times, optimized to the millisecond",
  },
  {
    icon: "🕷",
    label: "Precise",
    desc: "Clean, maintainable code with spidey-sense precision",
  },
  {
    icon: "🌐",
    label: "Connected",
    desc: "Full-stack bridges between front-end and back-end",
  },
  {
    icon: "🛡",
    label: "Secure",
    desc: "Battle-tested patterns to protect every application",
  },
];

export default function About() {
  const ref = useRef(null);

  const inView = useInView(ref, {
    once: true,
    margin: "-100px",
  });

  return (
    <section
      id="about"
      ref={ref}
      style={{
        minHeight: "100vh",
        background: "var(--black2)",
        position: "relative",
        display: "flex",
        alignItems: "center",
        padding: "100px 6vw",
        overflow: "hidden",
      }}
    >
      <WebBg opacity={0.06} corner="bottom-right" size={500} />

      {/* Red Accent Bar */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{
          duration: 1,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          position: "absolute",
          left: 0,
          top: "50%",
          width: 4,
          height: "60%",
          background:
            "linear-gradient(180deg, transparent, #E62429, transparent)",
          transformOrigin: "top",
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "80px",
          width: "100%",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* Left Side */}
        <div>
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 20,
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 2,
                  background: "#E62429",
                }}
              />
              <span
                style={{
                  fontFamily: "Rajdhani",
                  fontWeight: 700,
                  fontSize: 12,
                  letterSpacing: 4,
                  color: "#E62429",
                  textTransform: "uppercase",
                }}
              >
                Origin Story
              </span>
            </div>

            <h2
              style={{
                fontFamily: "Bangers",
                fontSize: "clamp(48px,5vw,80px)",
                lineHeight: 0.95,
                letterSpacing: 3,
                color: "var(--white)",
                marginBottom: 28,
              }}
            >
              Not Bitten
              <br />
              <span style={{ color: "#E62429" }}>
                By a Spider
              </span>
              <br />— Just Code
            </h2>
          </motion.div>

          <motion.p
            initial={{ x: -40, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            style={{
              fontSize: 16,
              lineHeight: 1.8,
              color: "rgba(240,240,255,0.6)",
              marginBottom: 16,
            }}
          >
            Hey there! I'm Hariharan — a DevOps Engineer who
            swings between React frontends and Node.js backends
            with the same grace Spider-Man swings between
            skyscrapers.
          </motion.p>

          <motion.p
            initial={{ x: -40, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            style={{
              fontSize: 16,
              lineHeight: 1.8,
              color: "rgba(240,240,255,0.6)",
              marginBottom: 36,
            }}
          >
            I build products that are fast, accessible, and
            memorable — because with great power (computing),
            comes great responsibility.
          </motion.p>

          <motion.a
            href={Resume}
            download="Hariharan_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
            whileHover={{
              scale: 1.04,
              boxShadow:
                "0 0 20px rgba(230,36,41,0.4)",
            }}
            style={{
              display: "inline-block",
              background: "transparent",
              border: "1.5px solid #E62429",
              borderRadius: 4,
              padding: "12px 32px",
              fontFamily: "Rajdhani",
              fontWeight: 700,
              fontSize: 14,
              letterSpacing: 3,
              color: "#E62429",
              textDecoration: "none",
              cursor: "pointer",
              textTransform: "uppercase",
            }}
          >
            Download Resume
          </motion.a>
        </div>

        {/* Right Side */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
          }}
        >
          {traits.map((t, i) => (
            <motion.div
              key={t.label}
              initial={{ y: 40, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.2 + i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -6,
                boxShadow:
                  "0 16px 40px rgba(230,36,41,0.15)",
                borderColor: "rgba(230,36,41,0.4)",
              }}
              style={{
                background: "rgba(255,255,255,0.03)",
                border:
                  "1px solid rgba(255,255,255,0.07)",
                borderRadius: 8,
                padding: "28px 22px",
                cursor: "default",
                transition: "all 0.3s",
              }}
            >
              <div
                style={{
                  fontSize: 32,
                  marginBottom: 14,
                }}
              >
                {t.icon}
              </div>

              <div
                style={{
                  fontFamily: "Bangers",
                  fontSize: 22,
                  letterSpacing: 2,
                  color: "#E62429",
                  marginBottom: 8,
                }}
              >
                {t.label}
              </div>

              <div
                style={{
                  fontSize: 13,
                  lineHeight: 1.6,
                  color: "rgba(240,240,255,0.5)",
                }}
              >
                {t.desc}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
