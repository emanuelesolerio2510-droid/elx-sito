// The ball's WebGL drawing, run in ball.worker.js (or on the page where OffscreenCanvas is missing).
import {FS} from './shader.js';
const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

export default function renderer(c, gh) {
  const gl = c.getContext('webgl', {alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance'});
  if (!gl) return null;
  const sh = (type, src) => { const x = gl.createShader(type); gl.shaderSource(x, src); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(x)); return null; } return x; };
  const vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) return null;
  const pr = gl.createProgram();
  gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uRes = gl.getUniformLocation(pr, 'uRes'), uTime = gl.getUniformLocation(pr, 'uTime');
  gl.clearColor(0, 0, 0, 0);
  const g2 = gh.getContext('2d');
  return {
    size(w) { c.width = w; c.height = w; gh.width = w; gh.height = w; gl.viewport(0, 0, w, w); },
    draw(t, ghost) {
      gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(uRes, c.width, c.height); gl.uniform1f(uTime, t); gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (ghost) { g2.clearRect(0, 0, gh.width, gh.height); g2.drawImage(c, 0, 0); }
    },
  };
}
