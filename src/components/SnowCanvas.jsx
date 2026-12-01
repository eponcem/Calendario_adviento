import { useEffect, useRef } from 'react';

/**
 * Nieve suave en dos profundidades con copitos delicados sobre el cielo pastel.
 * Respeta automáticamente `prefers-reduced-motion`.
 */
export default function SnowCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = canvas.getContext('2d');
    let animId = null;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const cantidad = Math.min(72, Math.max(36, Math.floor(width / 20)));
    const copos = Array.from({ length: cantidad }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 3.1 + 1.1,
      speedY: Math.random() * 0.65 + 0.25,
      speedX: (Math.random() - 0.5) * 0.35,
      wobble: Math.random() * Math.PI * 2,
      opacity: Math.random() * 0.55 + 0.3,
      esEstrellita: Math.random() > 0.84,
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const c of copos) {
        c.wobble += 0.012;
        c.y += c.speedY;
        c.x += c.speedX + Math.sin(c.wobble) * 0.25;

        if (c.y > height + 8) {
          c.y = -8;
          c.x = Math.random() * width;
        }
        if (c.x > width + 8) c.x = -8;
        if (c.x < -8) c.x = width + 8;

        ctx.save();
        ctx.globalAlpha = c.opacity;
        ctx.fillStyle = '#ffffff';

        if (c.esEstrellita) {
          ctx.translate(c.x, c.y);
          ctx.beginPath();
          const s = c.r * 1.4;
          ctx.moveTo(0, -s);
          ctx.lineTo(s * 0.3, -s * 0.3);
          ctx.lineTo(s, 0);
          ctx.lineTo(s * 0.3, s * 0.3);
          ctx.lineTo(0, s);
          ctx.lineTo(-s * 0.3, s * 0.3);
          ctx.lineTo(-s, 0);
          ctx.lineTo(-s * 0.3, -s * 0.3);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', onResize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas ref={canvasRef} className="snow-canvas" aria-hidden="true" />;
}
