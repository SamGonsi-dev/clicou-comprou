'use client';

import { useEffect, useRef } from 'react';
import { SLEIGH_HTML } from './xmasMarkup';

const COLS = ['#FFC93C', '#E8333A', '#3FA9F5', '#FFFFFF', '#FF7AB8'];

function bulb(color: string, delay: number) {
  return `<g class="b" style="color:${color};animation-delay:${delay.toFixed(2)}s"><rect x="-3.5" y="-1" width="7" height="7" rx="1.5" fill="#0B3D27"/><ellipse cx="0" cy="13" rx="5.5" ry="8.5" fill="currentColor"/><ellipse cx="-1.8" cy="10" rx="1.6" ry="3" fill="#fff" opacity=".55"/></g>`;
}

export default function Xmas() {
  const sleighRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* pisca-pisca serpenteando nas dobras entre as seções */
    (() => {
      const folds: { f: HTMLDivElement; k: number; ph: number }[] = [];
      document.querySelectorAll('main > section, main > footer').forEach((s, i) => {
        const f = document.createElement('div');
        f.className = 'fold';
        f.setAttribute('aria-hidden', 'true');
        s.parentNode?.insertBefore(f, s);
        folds.push({ f, k: i * 7, ph: i * 1.7 });
      });
      const draw = (o: { f: HTMLDivElement; k: number; ph: number }) => {
        const w = o.f.clientWidth;
        if (!w) return;
        const H = 52, mid = H / 2, A = 8, P = Math.max(150, Math.min(260, w / 5));
        const n = Math.max(6, Math.round(w / 46));
        let d = '', b = '';
        for (let x = 0; x <= w + 4; x += 4) d += (x ? 'L' : 'M') + x + ',' + (mid + A * Math.sin((2 * Math.PI * x) / P + o.ph)).toFixed(1);
        for (let i = 0; i < n; i++) {
          const bx = ((i + 0.5) * w) / n, ang = (2 * Math.PI * bx) / P + o.ph, by = mid + A * Math.sin(ang);
          const rot = Math.atan(((A * 2 * Math.PI) / P) * Math.cos(ang)) * 57.3 + (i % 2 ? 180 : 0), kk = o.k + i;
          b += `<g transform="translate(${bx.toFixed(1)} ${by.toFixed(1)}) rotate(${rot.toFixed(0)}) scale(.7)">${bulb(COLS[kk % COLS.length], (kk * 0.37) % 1.4)}</g>`;
        }
        o.f.innerHTML = `<svg width="${w}" height="${H}"><path d="${d}" fill="none" stroke="#0B3D27" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>${b}</svg>`;
      };
      const all = () => folds.forEach(draw);
      all();
      if (typeof ResizeObserver !== 'undefined') {
        const ro = new ResizeObserver(all);
        folds.forEach((o) => ro.observe(o.f));
        cleanups.push(() => ro.disconnect());
      } else {
        window.addEventListener('resize', all);
        cleanups.push(() => window.removeEventListener('resize', all));
      }
      cleanups.push(() => folds.forEach((o) => o.f.remove()));
    })();

    /* pisca-pisca no topo do hero */
    (() => {
      const h = document.querySelector<HTMLElement>('.hero');
      const box = h?.querySelector<HTMLElement>('.lights');
      if (!h || !box) return;
      const draw = () => {
        const w = h.clientWidth, n = Math.max(3, Math.round(w / 130)), sw = w / n, top = 4, sag = 20;
        let d = 'M0,' + top, b = '', k = 0;
        for (let i = 0; i < n; i++) {
          const x0 = i * sw, cx = x0 + sw / 2, cy = top + sag * 2, x2 = x0 + sw;
          d += ' Q' + cx.toFixed(1) + ',' + cy + ' ' + x2.toFixed(1) + ',' + top;
          [0.2, 0.5, 0.8].forEach((t) => {
            const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x2;
            const y = (1 - t) * (1 - t) * top + 2 * (1 - t) * t * cy + t * t * top;
            b += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((t - 0.5) * -30).toFixed(0)})">${bulb(COLS[k % COLS.length], (k * 0.37) % 1.4)}</g>`;
            k++;
          });
        }
        box.innerHTML = `<svg width="${w}" height="64"><path d="${d}" fill="none" stroke="#0B3D27" stroke-width="2.2" stroke-linecap="round"/>${b}</svg>`;
      };
      draw();
      window.addEventListener('resize', draw);
      cleanups.push(() => { window.removeEventListener('resize', draw); box.innerHTML = ''; });
    })();

    /* neve acumulando no pé do hero */
    (() => {
      const h = document.querySelector<HTMLElement>('.hero');
      if (!h) return;
      const dr = document.createElement('div');
      dr.className = 'drift';
      dr.setAttribute('aria-hidden', 'true');
      h.appendChild(dr);
      cleanups.push(() => dr.remove());
      const seed = Array.from({ length: 80 }, () => Math.random());
      const path = (w: number, H: number, lift: number, k: number) => {
        const step = 90, n = Math.ceil(w / step) + 1, pts: number[][] = [];
        for (let i = 0; i <= n; i++) pts.push([i * step, lift + seed[(i + k) % seed.length] * (H * 0.45 - lift * 0.3)]);
        let d = 'M0,' + H + 'L0,' + pts[0][1].toFixed(1);
        for (let j = 0; j < pts.length - 1; j++) {
          const mx = (pts[j][0] + pts[j + 1][0]) / 2, my = (pts[j][1] + pts[j + 1][1]) / 2;
          d += 'Q' + pts[j][0] + ',' + pts[j][1].toFixed(1) + ' ' + mx + ',' + my.toFixed(1);
        }
        return d + 'L' + w + ',' + H + 'Z';
      };
      const draw = () => {
        const w = h.clientWidth, H = 48;
        if (!w) return;
        dr.innerHTML = `<svg viewBox="0 0 ${w} ${H}" preserveAspectRatio="none"><path d="${path(w, H, 2, 7)}" fill="#fff" opacity=".75"/><path d="${path(w, H, 10, 0)}" fill="#F6FCF8"/></svg>`;
      };
      draw();
      window.addEventListener('resize', draw);
      cleanups.push(() => window.removeEventListener('resize', draw));
      if (reduced) { dr.style.setProperty('--sn', '.5'); return; }
      const t0 = performance.now(), FULL = 120000;
      let timer: ReturnType<typeof setTimeout>;
      const grow = () => {
        const t = Math.min(1, (performance.now() - t0) / FULL);
        dr.style.setProperty('--sn', (0.04 + 0.96 * Math.sqrt(t)).toFixed(3));
        if (t < 1) timer = setTimeout(grow, 1500);
      };
      grow();
      cleanups.push(() => clearTimeout(timer));
    })();

    if (!reduced) {
      /* neve caindo no cenário final e no hero */
      const flakes: HTMLElement[] = [];
      const addFlakes = (host: HTMLElement | null, count: number, extra: string, delayMax: number, topClass: boolean) => {
        if (!host) return;
        for (let i = 0; i < count; i++) {
          const s = document.createElement('span');
          const z = 3 + Math.random() * 5;
          s.className = 'flake' + (topClass && Math.random() < 0.3 ? ' f' : '');
          s.setAttribute('aria-hidden', 'true');
          s.style.cssText = `left:${(Math.random() * 100).toFixed(1)}%;width:${z.toFixed(1)}px;height:${z.toFixed(1)}px;opacity:${(0.45 + Math.random() * 0.5).toFixed(2)};${extra}--dx:${((Math.random() * 2 - 1) * 60).toFixed(0)}px;animation-duration:${(7 + Math.random() * 7).toFixed(1)}s;animation-delay:-${(Math.random() * delayMax).toFixed(1)}s`;
          host.appendChild(s);
          flakes.push(s);
        }
      };
      const hero = document.querySelector<HTMLElement>('.hero');
      addFlakes(document.querySelector<HTMLElement>('.final'), 46, '', 14, true);
      addFlakes(hero, 40, `--fy:${(hero?.offsetHeight ?? 700) + 24}px;`, 15, false);
      cleanups.push(() => flakes.forEach((f) => f.remove()));

      /* trenó: voos aleatórios soltando cupons */
      const s = sleighRef.current;
      if (s) {
        const labels = ['-10%', '-20%', '-30%', '-50%', 'CUPOM', 'FRETE GRÁTIS', 'BUG!', 'R$ 20 OFF'];
        let raf = 0, timer: ReturnType<typeof setTimeout>, dead = false;
        const gift = (x: number, y: number) => {
          const g = document.createElement('span');
          g.className = 'gift' + (Math.random() < 0.35 ? ' r' : '');
          g.textContent = labels[Math.floor(Math.random() * labels.length)];
          g.setAttribute('aria-hidden', 'true');
          document.body.appendChild(g);
          const dx = (Math.random() * 2 - 1) * 60, dy = innerHeight * (0.45 + Math.random() * 0.3);
          const r0 = (Math.random() * 2 - 1) * 15, r1 = r0 + (Math.random() * 2 - 1) * 120;
          const a = g.animate(
            [
              { transform: `translate(${x}px,${y}px) rotate(${r0}deg) scale(.4)`, opacity: 0 },
              { transform: `translate(${x + dx * 0.15}px,${y + 20}px) rotate(${r0}deg) scale(1)`, opacity: 1, offset: 0.12 },
              { transform: `translate(${x + dx}px,${y + dy}px) rotate(${r1}deg) scale(.9)`, opacity: 0 },
            ],
            { duration: 2600 + Math.random() * 1200, easing: 'cubic-bezier(.4,.1,.7,1)' }
          );
          a.onfinish = () => g.remove();
        };
        const fly = () => {
          if (dead) return;
          const vw = innerWidth, vh = innerHeight, w = s.offsetWidth, h = s.offsetHeight, ltr = Math.random() < 0.5;
          const y0 = vh * (0.05 + Math.random() * 0.45), y1 = vh * (0.05 + Math.random() * 0.45);
          const amp = (Math.random() * 2 - 1) * vh * 0.12, waves = 1 + Math.random() * 1.5;
          const x0 = ltr ? -w - 40 : vw + 40, x1 = ltr ? vw + 40 : -w - 40, sc = ltr ? 1 : -1;
          const dur = 7000 + Math.random() * 6000, t0 = performance.now();
          let next = t0 + 600 + Math.random() * 800;
          const pos = (p: number) => ({ x: x0 + (x1 - x0) * p, y: y0 + (y1 - y0) * p + Math.sin(p * Math.PI * 2 * waves) * amp });
          const step = (now: number) => {
            if (dead) return;
            const p = Math.min(1, (now - t0) / dur), a = pos(p), b = pos(Math.min(1, p + 0.01));
            const tilt = Math.max(-12, Math.min(12, Math.atan((b.y - a.y) / (b.x - a.x || 1)) * 57.3));
            s.style.transform = `translate(${a.x.toFixed(1)}px,${a.y.toFixed(1)}px) rotate(${tilt.toFixed(1)}deg) scaleX(${sc})`;
            const sx = ltr ? a.x + w * 0.2 : a.x + w * 0.8;
            if (now > next && sx > 10 && sx < vw - 10) { gift(sx - 30, a.y + h * 0.7); next = now + 700 + Math.random() * 1400; }
            if (p < 1) raf = requestAnimationFrame(step);
            else timer = setTimeout(fly, 1500 + Math.random() * 4500);
          };
          raf = requestAnimationFrame(step);
        };
        timer = setTimeout(fly, 1500);
        cleanups.push(() => { dead = true; cancelAnimationFrame(raf); clearTimeout(timer); });
      }
    }

    return () => cleanups.forEach((c) => c());
  }, []);

  return <div ref={sleighRef} className="sleigh" aria-hidden="true" dangerouslySetInnerHTML={{ __html: SLEIGH_HTML }} />;
}
