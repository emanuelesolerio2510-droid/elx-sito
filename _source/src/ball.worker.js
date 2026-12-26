import renderer from './ballGl.js';
let r;
onmessage = ({data}) => {
  if (data.canvas) { r = renderer(data.canvas, data.ghost); if (!r) postMessage({failed: true}); return; }
  if (!r) return;
  if (data.size) { r.size(data.size); return; }
  const start = performance.now();
  r.draw(data.t, data.ghost);
  postMessage({ms: performance.now() - start});
};
