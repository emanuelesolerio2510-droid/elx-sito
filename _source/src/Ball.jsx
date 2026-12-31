import {useEffect, useRef, useState} from 'react';
import renderer from './ballGl.js';

// The blue glass ball: same raymarched WebGL shader as the original site.
// It wanders slowly across the hero; whatever part leaves one side shows on the other
// (a second 2D canvas mirrors the WebGL frame, placed one screen-width to the left).
export default function Ball() {
  const stage = useRef(null), main = useRef(null), ghost = useRef(null), cv = useRef(null), gh = useRef(null);
  const [noGl, setNoGl] = useState(false);

  useEffect(() => {
    const c = cv.current;
    // draw in a worker so the shader never blocks the page; same picture on the page itself where that is unsupported
    const offscreen = !!(c.transferControlToOffscreen && typeof OffscreenCanvas !== 'undefined' && new OffscreenCanvas(1, 1).getContext('webgl'));
    let worker = null, r = null, busy = false, onDrawn = () => {};
    if (offscreen) {
      worker = new Worker(new URL('./ball.worker.js', import.meta.url), {type: 'module'});
      worker.onmessage = ({data}) => { if (data.failed) setNoGl(true); else { busy = false; onDrawn(data.ms); } };
      const canvas = c.transferControlToOffscreen(), ghostCanvas = gh.current.transferControlToOffscreen();
      worker.postMessage({canvas, ghost: ghostCanvas}, [canvas, ghostCanvas]);
    } else {
      r = renderer(c, gh.current);
      if (!r) { setNoGl(true); return; }
    }
    const size = (w) => { if (worker) worker.postMessage({size: w}); else r.size(w); };
    const draw = (t, ghostOn) => {
      if (worker) { busy = true; worker.postMessage({t, ghost: ghostOn}); return; }
      const i0 = performance.now(); r.draw(t, ghostOn); onDrawn(performance.now() - i0);
    };
    let q = 1, W = 0, H = 0, S = 0, P = 0, mobile = false;
    const resize = () => {
      W = stage.current.clientWidth; H = stage.current.clientHeight; S = main.current.offsetWidth;
      mobile = innerWidth <= 760;
      const k = Math.min(devicePixelRatio || 1, 2) * q; const w = Math.max(200, Math.min(1000, Math.round(S * k)));
      if (P !== w) { P = w; size(w); }
    };
    // x is the ball's left edge, kept in [0, W): the main ball spans x..x+S, the ghost x-W..x-W+S.
    let x = 0;
    const place = (t) => {
      const yc = mobile ? H - S * 1.04 : H * .46 - S / 2;
      const amp = mobile ? H * .035 : Math.min(H * .14, 110);
      const y = yc + amp * (Math.sin(t * .07) + .55 * Math.sin(t * .15 + 1.3) + .3 * Math.sin(t * .27 + 4));
      const xx = ((x % W) + W) % W;
      main.current.style.transform = `translate3d(${xx}px,${y}px,0)`;
      ghost.current.style.transform = `translate3d(${xx - W}px,${y}px,0)`;
      return xx + S > W; // ghost on screen
    };

    // while the search bar is in use the ball shows inside it: the same frame, copied small
    const slot = stage.current.closest('.hero')?.querySelector('.search-blob');
    const copy = (to = slot) => {
      const s = c.width * .66, o = (c.width - s) / 2, g = to.getContext('2d'); // the middle of the frame, where the ball is
      g.clearRect(0, 0, to.width, to.height);
      g.drawImage(c, o, o, s, s, 0, 0, to.width, to.height);
      to.dataset.live = '';
    };
    // a second blob on the "what we do" screens: the pointer only says where it drifts to (not over the dock)
    let blob = null, over = false, until = 0, mx = 0, my = 0, bx = null, by = 0;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const follow = (e) => {
      const desk = e.type === 'pointermove' && e.pointerType === 'mouse' && !e.target.closest('.dock') && e.target.closest('.desk');
      over = !!desk;
      if (!over) return blob?.removeAttribute('data-on');
      const next = desk.querySelector('.screen-blob'), r = desk.getBoundingClientRect();
      if (next !== blob) { blob?.removeAttribute('data-on'); blob = next; bx = null; }
      mx = e.clientX - r.left; my = e.clientY - r.top;
      // the hero blob scaled by screen width / hero width; .66 is the part of the frame that copy() keeps
      const d = S * .66 * r.width / W;
      blob.style.width = blob.style.height = `${d}px`; blob.style.margin = `${-d / 2}px 0 0 ${-d / 2}px`;
    };
    const leave = (e) => { if (!e.relatedTarget) follow(e); }; // mouse left the window
    if (!still) { addEventListener('pointermove', follow); addEventListener('pointerout', leave); }
    const stop = () => { removeEventListener('resize', resize); removeEventListener('pointermove', follow); removeEventListener('pointerout', leave); worker?.terminate(); };
    resize(); addEventListener('resize', resize);
    x = mobile ? (W - S) / 2 : W * .66;
    if (still) {
      place(0); draw(4.0, false);
      const id = setTimeout(() => slot && copy(), 500); // one still frame
      return () => { clearTimeout(id); stop(); };
    }

    let visible = true, last = 0, n = 0, slow = 0, raf = 0, prev = performance.now();
    const t0 = performance.now();
    const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; }); io.observe(stage.current);
    onDrawn = (ms) => {
      slow += ms > 40 ? 1 : 0;
      if (++n === 24) { if (slow > 14 && q > .6) { q *= .8; resize(); } n = 0; slow = 0; }
    };
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min((now - prev) / 1000, .1); prev = now;
      const mini = document.querySelector('.desk .search.active .search-blob'); // the screen's search bar
      if (over || mini) until = now + 1000; // keep drawing while the screen blob animates out
      if ((!visible && now >= until) || document.hidden) return;
      if (slot?.closest('.search.active')) copy();
      if (mini) copy(mini);
      const t = (now - t0) / 1000;
      if (blob && now < until) {
        // the hero's own wander, trailing the pointer
        const wave = (p) => Math.sin(t * .07 + p) + .55 * Math.sin(t * .15 + 1.3 + p) + .3 * Math.sin(t * .27 + 4 + p);
        const tx = mx + 120 * wave(2), ty = my + 70 * wave(0), k = 1 - Math.exp(-dt);
        if (bx === null) [bx, by] = [tx, ty];
        bx += (tx - bx) * k; by += (ty - by) * k;
        blob.style.translate = `${bx}px ${by}px`;
        // only once the hero's blob has scrolled away
        blob.toggleAttribute('data-on', over && main.current.getBoundingClientRect().bottom < S * .17);
        copy(blob);
      }
      // slow wander: drifts right on average, speeds up, slows down, sometimes drifts back
      const vx = W * (.006 + .011 * Math.sin(t * .04) + .006 * Math.sin(t * .1 + 2));
      x += vx * dt;
      if (busy || now - last < 33) return; // busy: the worker is still on the last frame
      draw(t + 3, place(t));
      last = now;
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); stop(); };
  }, []);

  if (noGl) return <div className="ball-stage" aria-hidden="true"><div key="fallback" className="ball-fallback" /></div>;
  return (
    <div className="ball-stage" ref={stage} aria-hidden="true">
      <div className="ball" ref={main}><canvas ref={cv} /></div>
      <div className="ball" ref={ghost}><canvas ref={gh} /></div>
    </div>
  );
}
