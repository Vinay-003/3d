// Adapted from skills/roblox/template.html, copyright Artem Novitckii, MIT. See LICENSE.
const lerp=(a,b,k)=>a+(b-a)*k
const REST = { x: 0, y: 0, z: 0, yaw: 0, tilt: 0, side: 0, lean: 0, twist: 0, roll: 0, sq: 1, air: false, armL: [0, 5, 6], armR: [0, 5, 6], legL: [0, 0, 0], legR: [0, 0, 0], head: [0, 0, 0], face: 'smile' };
function mix(a, b, k) {
  a = { ...REST, ...a }; b = { ...REST, ...b }; if (k <= 0) return a; if (k >= 1) return b;
  const o = {}; for (const q in a) o[q] = typeof a[q] === 'number' ? lerp(a[q], b[q], k) : Array.isArray(a[q]) ? a[q].map((v, i) => lerp(v, b[q][i], k)) : k < .5 ? a[q] : b[q]; return o;
}
