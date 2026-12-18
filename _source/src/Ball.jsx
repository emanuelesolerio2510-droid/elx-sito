import {useEffect, useRef, useState} from 'react';
import {FS} from './shader.js';

// The blue glass ball: same raymarched WebGL shader as the original site.
// It wanders slowly across the hero; whatever part leaves one side shows on the other
// (a second 2D canvas mirrors the WebGL frame, placed one screen-width to the left).
export default function Ball() {
  const stage = useRef(null), main = useRef(null), ghost = useRef(null), cv = useRef(null), gh = useRef(null);
  const [noGl, setNoGl] = useState(false);

  useEffect(() => {
    const c = cv.current;
    const gl = c.getContext('webgl', {alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance'});
    if (!gl) { setNoGl(true); return; }
    const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    const sh = (type, src) => { const x = gl.createShader(type); gl.shaderSource(x, src); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(x)); return null; } return x; };
    const vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
    if (!vs || !fs) { setNoGl(true); return; }
    const pr = gl.createProgram();
    gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { setNoGl(true); return; }
    gl.useProgram(pr);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(pr, 'uRes'), uTime = gl.getUniformLocation(pr, 'uTime');
    gl.clearColor(0, 0, 0, 0);
    const g2 = gh.current.getContext('2d');

    let q = 1, W = 0, H = 0, S = 0, mobile = false;
    const resize = () => {
      W = stage.current.clientWidth; H = stage.current.clientHeight; S = main.current.offsetWidth;
      mobile = innerWidth <= 760;
      const k = Math.min(devicePixelRatio || 1, 2) * q; const w = Math.max(200, Math.min(1000, Math.round(S * k)));
      if (c.width !== w) { c.width = w; c.height = w; gh.current.width = w; gh.current.height = w; }
      gl.viewport(0, 0, c.width, c.height);
    };
    const draw = (t) => { gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(uRes, c.width, c.height); gl.uniform1f(uTime, t); gl.drawArrays(gl.TRIANGLES, 0, 3); };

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

    resize(); addEventListener('resize', resize);
    x = mobile ? (W - S) / 2 : W * .66;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { place(0); draw(4.0); return () => removeEventListener('resize', resize); }

    let visible = true, last = 0, n = 0, slow = 0, raf = 0, prev = performance.now();
    const t0 = performance.now();
    const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; }); io.observe(stage.current);
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min((now - prev) / 1000, .1); prev = now;
      if (!visible || document.hidden) return;
      const t = (now - t0) / 1000;
      // slow wander: drifts right on average, speeds up, slows down, sometimes drifts back
      const vx = W * (.006 + .011 * Math.sin(t * .04) + .006 * Math.sin(t * .1 + 2));
      x += vx * dt;
      if (now - last < 33) return;
      const showGhost = place(t);
      const i0 = performance.now(); draw(t + 3);
      if (showGhost) { g2.clearRect(0, 0, gh.current.width, gh.current.height); g2.drawImage(c, 0, 0); }
      slow += (performance.now() - i0) > 40 ? 1 : 0;
      if (++n === 24) { if (slow > 14 && q > .6) { q *= .8; resize(); } n = 0; slow = 0; }
      last = now;
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', resize); };
  }, []);

  if (noGl) return <div className="ball-stage" aria-hidden="true"><div className="ball-fallback" /></div>;
  return (
    <div className="ball-stage" ref={stage} aria-hidden="true">
      <div className="ball" ref={main}><canvas ref={cv} /></div>
      <div className="ball" ref={ghost}><canvas ref={gh} /></div>
    </div>
  );
}
