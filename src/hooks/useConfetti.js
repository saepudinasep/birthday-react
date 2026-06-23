import { useEffect, useRef, useCallback } from "react";

const CONFETTI_COLORS = ["#FF5C8A", "#FFC940", "#5CE1E6", "#7C5CFF", "#FF8FAE", "#FFD968"];

/**
 * Hook yang mengelola canvas confetti.
 * Mengembalikan { canvasRef, burst } — panggil burst(jumlahPartikel) untuk memicu ledakan confetti.
 */
export function useConfetti() {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animatingRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const particles = particlesRef.current;
    const gravity = 0.18;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let stillAlive = false;

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life++;
      p.vy += gravity;
      p.vx *= 0.992;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.vr;

      if (p.life > p.maxLife || p.y > canvas.height + 40) {
        particles.splice(i, 1);
        continue;
      }
      stillAlive = true;

      const alpha = 1 - Math.max(0, (p.life - p.maxLife * 0.7) / (p.maxLife * 0.3));
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      if (p.shape === "rect") {
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.6);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (stillAlive) {
      requestAnimationFrame(animate);
    } else {
      animatingRef.current = false;
    }
  }, []);

  const burst = useCallback(
    (n) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const originX = canvas.width / 2;
      const originY = canvas.height * 0.45;

      for (let i = 0; i < n; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 3 + Math.random() * 9;
        particlesRef.current.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 4,
          size: 5 + Math.random() * 5,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.3,
          life: 0,
          maxLife: 90 + Math.random() * 40,
          shape: Math.random() > 0.5 ? "rect" : "circle",
        });
      }

      if (!animatingRef.current) {
        animatingRef.current = true;
        requestAnimationFrame(animate);
      }
    },
    [animate]
  );

  return { canvasRef, burst };
}
