import { useEffect, useRef } from 'react';

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const canvasRef = useRef(null);
  const points = useRef([]);
  const lastPoint = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener('resize', resize);

    const move = (e) => {
      const x = e.clientX, y = e.clientY;
      if (dotRef.current) { dotRef.current.style.left = x + 'px'; dotRef.current.style.top = y + 'px'; }
      if (ringRef.current) { ringRef.current.style.left = x + 'px'; ringRef.current.style.top = y + 'px'; }
      const dx = x - lastPoint.current.x, dy = y - lastPoint.current.y;
      if (Math.hypot(dx, dy) > 10) {
        points.current.push({ x, y, age: 0 });
        if (points.current.length > 70) points.current.shift();
        lastPoint.current = { x, y };
      }
    };
    window.addEventListener('mousemove', move);

    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const pts = points.current;
      for (let i = 1; i < pts.length; i++) {
        pts[i].age++;
        const alpha = Math.max(0, 1 - pts[i].age / 70);
        ctx.beginPath();
        ctx.moveTo(pts[i - 1].x, pts[i - 1].y);
        ctx.lineTo(pts[i].x, pts[i].y);
        ctx.strokeStyle = `rgba(230,36,41,${alpha * 0.8})`;
        ctx.lineWidth = Math.max(0.5, 2 * alpha);
        ctx.stroke();
        if (i % 7 === 0 && alpha > 0.25) {
          for (let b = 0; b < 2; b++) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            const ang = Math.PI * (0.3 + Math.random() * 0.4) * (b === 0 ? 1 : -1);
            const len = 15 + Math.random() * 10;
            const dx2 = pts[i].x - (i > 1 ? pts[i-2].x : pts[i].x);
            const dy2 = pts[i].y - (i > 1 ? pts[i-2].y : pts[i].y);
            const baseAng = Math.atan2(dy2, dx2);
            ctx.lineTo(pts[i].x + Math.cos(baseAng + ang) * len, pts[i].y + Math.sin(baseAng + ang) * len);
            ctx.strokeStyle = `rgba(230,36,41,${alpha * 0.25})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      points.current = pts.filter(p => p.age < 70);
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} style={{ position:'fixed', top:0, left:0, pointerEvents:'none', zIndex:9998, opacity:0.9 }} />
      <div ref={dotRef} style={{ position:'fixed', pointerEvents:'none', zIndex:9999, width:8, height:8, background:'#E62429', borderRadius:'50%', transform:'translate(-50%,-50%)', boxShadow:'0 0 8px #E62429' }} />
      <div ref={ringRef} style={{ position:'fixed', pointerEvents:'none', zIndex:9997, width:36, height:36, border:'1.5px solid rgba(230,36,41,0.5)', borderRadius:'50%', transform:'translate(-50%,-50%)', transition:'all 0.1s' }} />
    </>
  );
}
