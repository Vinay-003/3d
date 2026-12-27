import * as T from 'three';

function mkRng(seed = 42) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function makePlankMaps() {
  if (typeof document === 'undefined') return {};
  const size = 512, rng = mkRng(1337);
  const cCol = document.createElement('canvas');
  const cRgh = document.createElement('canvas');
  cCol.width = cRgh.width = size;
  cCol.height = cRgh.height = size;
  const gC = cCol.getContext('2d');
  const gR = cRgh.getContext('2d');

  const cols = 10, pw = size / cols;
  for (let i = 0; i < cols; i++) {
    const x = i * pw;
    const tone = 0.78 + rng() * 0.36;
    const r = Math.round(78 * tone), g = Math.round(49 * tone), b = Math.round(31 * tone);
    gC.fillStyle = `rgb(${r},${g},${b})`;
    gC.fillRect(x, 0, pw, size);
    const rv = Math.round(72 + rng() * 70);
    gR.fillStyle = `rgb(${rv},${rv},${rv})`;
    gR.fillRect(x, 0, pw, size);

    // Grain streaks
    for (let s = 0; s < 16; s++) {
      const gx = x + rng() * pw;
      const a = 0.06 + rng() * 0.14;
      gC.fillStyle = rng() > 0.5 ? `rgba(28,16,9,${a})` : `rgba(140,92,52,${a})`;
      gC.fillRect(gx, 0, 1 + rng() * 2, size);
      const gv = Math.round(45 + rng() * 115);
      gR.fillStyle = `rgba(${gv},${gv},${gv},0.22)`;
      gR.fillRect(gx, 0, 1 + rng() * 2, size);
    }

    // Horizontal staggered plank joints
    for (let j = 0; j < 3; j++) {
      const jy = ((j / 3) + rng() * 0.25) * size;
      gC.fillStyle = 'rgba(18,10,6,0.85)';
      gC.fillRect(x, jy, pw, 2);
      gR.fillStyle = 'rgb(210,210,210)';
      gR.fillRect(x, jy, pw, 3);
    }

    // Vertical seam
    gC.fillStyle = 'rgba(14,8,5,0.92)';
    gC.fillRect(x, 0, 2, size);
    gR.fillStyle = 'rgb(220,220,220)';
    gR.fillRect(x, 0, 3, size);
  }

  // Worn glossy polish lane down center
  const grad = gR.createLinearGradient(0, 0, size, 0);
  grad.addColorStop(0, 'rgba(180,180,180,0.35)');
  grad.addColorStop(0.5, 'rgba(35,35,35,0.55)');
  grad.addColorStop(1, 'rgba(180,180,180,0.35)');
  gR.fillStyle = grad;
  gR.fillRect(0, 0, size, size);

  const map = new T.CanvasTexture(cCol);
  const roughnessMap = new T.CanvasTexture(cRgh);
  for (const tex of [map, roughnessMap]) {
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    tex.repeat.set(3, 5);
  }
  map.colorSpace = T.SRGBColorSpace;
  return { map, roughnessMap };
}

function makeGlowTex() {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(0.35, 'rgba(255,255,255,0.55)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  return new T.CanvasTexture(c);
}

function gothicArchShape(w, h) {
  const hw = w * 0.5, spring = h * 0.58;
  const s = new T.Shape();
  s.moveTo(-hw, 0);
  s.lineTo(-hw, spring);
  s.quadraticCurveTo(-hw, h * 0.88, 0, h);
  s.quadraticCurveTo(hw, h * 0.88, hw, spring);
  s.lineTo(hw, 0);
  s.closePath();
  return s;
}

export function hall(scene) {
  scene.background = new T.Color('#080d18');
  scene.fog = new T.FogExp2('#0a101d', 0.022);

  const root = new T.Group();
  root.name = 'artifact_guildhall';
  scene.add(root);

  const mats = {
    floor: new T.MeshStandardMaterial({
      color: '#b88b62',
      roughness: 0.48,
      metalness: 0.08,
      ...makePlankMaps(),
    }),
    timber: new T.MeshStandardMaterial({ color: '#2b1c14', roughness: 0.62, metalness: 0.06 }),
    timberWarm: new T.MeshStandardMaterial({ color: '#42291a', roughness: 0.52, metalness: 0.06 }),
    wall: new T.MeshStandardMaterial({ color: '#171d29', roughness: 0.86, metalness: 0.05 }),
    stone: new T.MeshStandardMaterial({ color: '#222836', roughness: 0.78, metalness: 0.08 }),
    gold: new T.MeshStandardMaterial({ color: '#d4a64a', roughness: 0.28, metalness: 0.88 }),
    iron: new T.MeshStandardMaterial({ color: '#151820', roughness: 0.45, metalness: 0.75 }),
    amberGlow: new T.MeshStandardMaterial({
      color: '#ffcf86', emissive: '#ff8a24', emissiveIntensity: 3.4, roughness: 0.2,
    }),
    cyanGlow: new T.MeshStandardMaterial({
      color: '#b8fbff', emissive: '#1fdfff', emissiveIntensity: 3.1, roughness: 0.18,
    }),
    glassCyan: new T.MeshStandardMaterial({
      color: '#4f8fc4', emissive: '#26689e', emissiveIntensity: 1.55, roughness: 0.12, metalness: 0.1,
    }),
    moon: new T.MeshStandardMaterial({
      color: '#e8f4ff', emissive: '#a8d8ff', emissiveIntensity: 2.2, roughness: 0.8,
    }),
  };

  const addBox = (w, h, d, x, y, z, mat, rx = 0, ry = 0, rz = 0) => {
    const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    root.add(m);
    return m;
  };

  // Floor (y=0, x: -7..7, z: -12..12)
  const floor = new T.Mesh(new T.PlaneGeometry(14, 24), mats.floor);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  root.add(floor);

  // Central aisle gold inlay runners leading to rear dais
  for (const sx of [-1.7, 1.7]) {
    addBox(0.09, 0.015, 21.5, sx, 0.008, 0.8, mats.gold);
    addBox(0.28, 0.01, 21.5, sx + Math.sign(sx) * 0.24, 0.005, 0.8, mats.timber);
  }

  // Rear stepped dais
  addBox(12.2, 0.18, 3.0, 0, 0.09, -10.5, mats.stone);
  addBox(10.6, 0.02, 0.08, 0, 0.185, -9.02, mats.gold);
  addBox(8.6, 0.18, 1.9, 0, 0.27, -11.05, mats.timberWarm);
  addBox(8.6, 0.02, 0.06, 0, 0.365, -10.12, mats.gold);

  // Shell walls
  addBox(0.4, 8.2, 24.4, -7.2, 4.1, 0, mats.wall);
  addBox(0.4, 8.2, 24.4, 7.2, 4.1, 0, mats.wall);
  addBox(14.8, 11.2, 0.4, 0, 5.6, -12.2, mats.wall);
  addBox(14.8, 11.2, 0.4, 0, 5.6, 12.2, mats.wall);

  // Wainscoting + gold trim rails
  for (const side of [-1, 1]) {
    addBox(0.14, 2.35, 24, side * 6.93, 1.175, 0, mats.timberWarm);
    addBox(0.22, 0.1, 24, side * 6.9, 2.38, 0, mats.gold);
    addBox(0.22, 0.22, 24, side * 6.9, 0.11, 0, mats.timber);
  }
  addBox(14, 2.35, 0.14, 0, 1.175, -11.93, mats.timberWarm);
  addBox(14, 0.1, 0.22, 0, 2.38, -11.9, mats.gold);

  // Tall timber structural columns & gold trims + amber sconces
  const colZ = [-9, -4.5, 0, 4.5, 9];
  for (const z of colZ) {
    for (const side of [-1, 1]) {
      const cx = side * 5.4;
      addBox(0.92, 0.48, 0.92, cx, 0.24, z, mats.stone);
      addBox(0.76, 0.16, 0.76, cx, 0.56, z, mats.gold);
      addBox(0.58, 6.7, 0.58, cx, 3.98, z, mats.timber);
      // Nave-facing gold inlay strip & collar bands
      addBox(0.05, 5.9, 0.14, cx - side * 0.29, 3.9, z, mats.gold);
      for (const cy of [1.8, 4.6, 7.1]) {
        addBox(0.68, 0.11, 0.68, cx, cy, z, mats.gold);
      }
      // Corbel arch brace toward roof beam
      addBox(0.28, 2.3, 0.28, cx - side * 0.82, 6.95, z, mats.timberWarm, 0, 0, side * 0.72);
      addBox(0.32, 0.08, 0.32, cx - side * 1.48, 7.62, z, mats.gold);

      // Amber wall sconce lantern facing nave
      const sx = cx - side * 0.46;
      addBox(0.32, 0.06, 0.08, sx + side * 0.1, 3.0, z, mats.iron);
      addBox(0.18, 0.06, 0.18, sx, 2.86, z, mats.gold);
      addBox(0.18, 0.06, 0.18, sx, 3.24, z, mats.gold);
      addBox(0.13, 0.3, 0.13, sx, 3.05, z, mats.amberGlow);
      // Corner iron cage bars
      for (const ox of [-0.075, 0.075]) {
        for (const oz of [-0.075, 0.075]) {
          addBox(0.02, 0.36, 0.02, sx + ox, 3.05, z + oz, mats.iron);
        }
      }
    }

    // Overhead roof truss beam + pitched rafters
    addBox(12.2, 0.46, 0.44, 0, 7.6, z, mats.timber);
    addBox(1.1, 0.12, 0.5, 0, 7.6, z, mats.gold);
    addBox(8.2, 0.38, 0.34, -3.55, 9.15, z, mats.timber, 0, 0, 0.42);
    addBox(8.2, 0.38, 0.34, 3.55, 9.15, z, mats.timber, 0, 0, -0.42);
    addBox(0.28, 2.75, 0.28, 0, 9.1, z, mats.timberWarm);
    addBox(0.36, 0.12, 0.36, 0, 10.25, z, mats.gold);
  }

  // Pitched dark roof deck + ridge beam & purlins
  const roofGeo = new T.PlaneGeometry(8.5, 24.4);
  const roofL = new T.Mesh(roofGeo, mats.timber);
  roofL.rotation.set(Math.PI / 2, 0.42, 0);
  roofL.position.set(-3.6, 9.35, 0);
  root.add(roofL);
  const roofR = new T.Mesh(roofGeo, mats.timber);
  roofR.rotation.set(Math.PI / 2, -0.42, 0);
  roofR.position.set(3.6, 9.35, 0);
  root.add(roofR);
  addBox(0.42, 0.42, 24.2, 0, 10.65, 0, mats.timber);
  for (const px of [-3.4, 3.4]) addBox(0.26, 0.26, 24.2, px, 9.15, 0, mats.timberWarm);

  // Grand Rear Gothic Arched Window + Moon
  const rearArchGeo = new T.ShapeGeometry(gothicArchShape(4.8, 7.2), 20);
  const rearGlass = new T.Mesh(rearArchGeo, mats.glassCyan);
  rearGlass.position.set(0, 1.35, -11.96);
  root.add(rearGlass);

  // Deep frame & mullions
  const frameGeo = new T.ShapeGeometry(gothicArchShape(5.25, 7.55), 20);
  const frameBack = new T.Mesh(frameGeo, mats.stone);
  frameBack.position.set(0, 1.2, -11.98);
  root.add(frameBack);

  for (const mx of [-1.2, 0, 1.2]) {
    const mh = mx === 0 ? 7.1 : 5.7;
    addBox(0.11, mh, 0.16, mx, 1.35 + mh / 2, -11.88, mats.timber);
  }
  for (const my of [3.2, 5.1]) {
    addBox(4.75, 0.11, 0.16, 0, my, -11.88, mats.timber);
  }
  const roseRing = new T.Mesh(new T.TorusGeometry(0.92, 0.075, 10, 28), mats.gold);
  roseRing.position.set(0, 6.25, -11.84);
  root.add(roseRing);

  // Luminous Moon framed behind upper rear arch
  const moonMesh = new T.Mesh(new T.CircleGeometry(0.76, 32), mats.moon);
  moonMesh.position.set(-0.35, 6.38, -11.93);
  root.add(moonMesh);

  // Side gothic arched windows on left & right walls
  const sideWinGeo = new T.ShapeGeometry(gothicArchShape(1.85, 4.1), 16);
  for (const z of [-6.75, -2.25, 2.25, 6.75]) {
    for (const side of [-1, 1]) {
      const wMesh = new T.Mesh(sideWinGeo, mats.glassCyan);
      wMesh.position.set(side * 6.96, 2.85, z);
      wMesh.rotation.y = side === -1 ? Math.PI / 2 : -Math.PI / 2;
      root.add(wMesh);
      addBox(0.14, 3.85, 0.09, side * 6.9, 4.78, z, mats.timber);
      addBox(0.14, 0.09, 1.85, side * 6.9, 4.2, z, mats.timber);
      addBox(0.18, 0.1, 2.05, side * 6.9, 2.82, z, mats.gold);
    }
  }

  // Cyan arcane floor-pedestal practical lights (low, framing the nave)
  const prismGeo = new T.OctahedronGeometry(0.24, 0);
  const cyanPositions = [[-2.95, -8.35], [2.95, -8.35], [-2.95, -2.1], [2.95, -2.1]];
  for (const [x, z] of cyanPositions) {
    addBox(0.62, 0.18, 0.62, x, 0.09, z, mats.stone);
    addBox(0.38, 0.95, 0.38, x, 0.65, z, mats.timber);
    addBox(0.46, 0.07, 0.46, x, 1.15, z, mats.gold);
    const prism = new T.Mesh(prismGeo, mats.cyanGlow);
    prism.position.set(x, 1.56, z);
    prism.scale.set(0.85, 1.45, 0.85);
    root.add(prism);
  }

  // Soft volumetric moonlight shaft from rear arch across planks
  const shaftMat = new T.MeshBasicMaterial({
    color: '#6ecbff', transparent: true, opacity: 0.065,
    depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide,
  });
  const shaft = new T.Mesh(new T.ConeGeometry(4.6, 15, 24, 1, true), shaftMat);
  shaft.position.set(-0.2, 3.6, -6.2);
  shaft.rotation.set(-1.18, 0, -0.06);
  root.add(shaft);

  // Levitating dust motes (static Points)
  const rng = mkRng(2026);
  const count = 420;
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  const cCyan = new T.Color('#8eeeff');
  const cAmber = new T.Color('#ffbe70');
  const tmp = new T.Color();
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (rng() - 0.5) * 11.4;
    pos[i * 3 + 1] = 0.45 + rng() * 7.8;
    pos[i * 3 + 2] = -11.2 + rng() * 20.5;
    const warm = Math.abs(pos[i * 3]) > 3.1 && rng() > 0.35;
    tmp.copy(warm ? cAmber : cCyan).lerp(new T.Color('#ffffff'), rng() * 0.28);
    col[i * 3] = tmp.r;
    col[i * 3 + 1] = tmp.g;
    col[i * 3 + 2] = tmp.b;
  }
  const dGeo = new T.BufferGeometry();
  dGeo.setAttribute('position', new T.BufferAttribute(pos, 3));
  dGeo.setAttribute('color', new T.BufferAttribute(col, 3));
  const dust = new T.Points(dGeo, new T.PointsMaterial({
    size: 0.036, map: makeGlowTex(), vertexColors: true,
    transparent: true, opacity: 0.72, depthWrite: false, blending: T.AdditiveBlending,
  }));
  root.add(dust);

  // Lighting rig: cool moon key + opposing amber vs cyan pools
  scene.add(new T.HemisphereLight('#4b73ad', '#3e2715', 0.52));

  const moonKey = new T.DirectionalLight('#ffce97', 2.1);
  moonKey.position.set(-2.5, 9.5, -11.5);
  moonKey.target.position.set(0.4, 0, -1.5);
  moonKey.castShadow = true;
  scene.add(moonKey, moonKey.target);

  // Amber sconce pools
  for (const [x, z, intensity] of [
    [-4.8, 4.5, 11], [4.8, 4.5, 11],
    [-4.8, 0, 14], [4.8, 0, 14],
    [-4.8, -4.5, 12], [4.8, -4.5, 12],
  ]) {
    const pl = new T.PointLight('#ff9330', intensity*5, 13, 1.85);
    pl.position.set(x, 3.05, z);
    root.add(pl);
  }

  // Cyan arcane / window pools
  for (const [x, y, z, intensity] of [
    [0, 5.2, -10.4, 24],
    [-2.95, 1.65, -8.35, 12], [2.95, 1.65, -8.35, 12],
    [-2.95, 1.65, -2.1, 9], [2.95, 1.65, -2.1, 9],
  ]) {
    const cl = new T.PointLight('#2ee6ff', intensity*.16, 14, 1.8);
    cl.position.set(x, y, z);
    root.add(cl);
  }

  return root;
}
