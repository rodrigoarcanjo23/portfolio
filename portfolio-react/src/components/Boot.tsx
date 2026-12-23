import { useEffect, useState } from 'react';

// Tela de entrada curta: digita a requisição, conta até 100 e some. Aparece uma vez por sessão,
// some com um clique ou tecla e não aparece com "reduzir movimento" ativado.
export function Boot() {
  const skip = typeof window === 'undefined' || sessionStorage.getItem('boot') === '1' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [show, setShow] = useState(!skip);
  const [pct, setPct] = useState(0);
  const cmd = 'GET /rodrigo-arcanjo';
  const typed = cmd.slice(0, Math.min(cmd.length, Math.round((pct / 60) * cmd.length)));

  useEffect(() => {
    if (!show) return;
    sessionStorage.setItem('boot', '1');
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(100, Math.round(((t - start) / 1500) * 100));
      setPct(p);
      if (p < 100) raf = requestAnimationFrame(tick);
      else window.setTimeout(() => setShow(false), 350);
    };
    raf = requestAnimationFrame(tick);
    const close = () => setShow(false);
    window.addEventListener('keydown', close);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('keydown', close); };
  }, [show]);

  if (!show) return null;
  return (
    <div className={`boot${pct >= 100 ? ' done' : ''}`} onClick={() => setShow(false)} aria-hidden="true">
      <div className="boot-cmd">
        <span className="boot-prompt">$</span> {typed}<i className="boot-cursor" />
        {pct >= 100 && <div className="boot-res">HTTP/1.1 <b>200 OK</b> · portfólio carregado</div>}
      </div>
      <div className="boot-pct">{pct}<small>%</small></div>
      <div className="boot-foot">Rodrigo Arcanjo · Portfólio 2026</div>
    </div>
  );
}
