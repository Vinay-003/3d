import * as T from 'three';

/**
 * Procedural seamless volcanic dragon-scale bump & roughness texture.
 * Gracefully returns null when executed outside a browser (e.g. Node checks).
 */
function createScaleTextures() {
  if (typeof document === 'undefined') return { bumpMap: null, roughnessMap: null };

  const size = 256;
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  bCtx.fillStyle = '#181818';
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#888888';
  rCtx.fillRect(0, 0, size, size);

  const cols = 10;
  const rows = 12;
  const cw = size / cols;
  const rh = size / rows;

  for (let row = -1; row <= rows + 1; row++) {
    const offsetX = (row % 2) * (cw * 0.5);
    for (let col = -1; col <= cols + 1; col++) {
      const cx = col * cw + offsetX;
      const cy = row * rh;
      const rx = cw * 0.56;
      const ry = rh * 0.72;

      const grad = bCtx.createRadialGradient(cx, cy - ry * 0.25, rx * 0.08, cx, cy, ry);
      grad.addColorStop(0, '#f2f2f2');
      grad.addColorStop(0.55, '#a8a8a8');
      grad.addColorStop(0.88, '#262626');
      grad.addColorStop(1, '#0c0c0c');

      bCtx.fillStyle = grad;
      bCtx.beginPath();
      bCtx.moveTo(cx - rx, cy - ry * 0.2);
      bCtx.quadraticCurveTo(cx, cy - ry * 0.75, cx + rx, cy - ry * 0.2);
      bCtx.quadraticCurveTo(cx + rx * 0.85, cy + ry * 0.78, cx, cy + ry);
      bCtx.quadraticCurveTo(cx - rx * 0.85, cy + ry * 0.78, cx - rx, cy - ry * 0.2);
      bCtx.closePath();
      bCtx.fill();

      // Central keel ridge for crisp obsidian highlights
      bCtx.strokeStyle = 'rgba(255,255,255,0.45)';
      bCtx.lineWidth = 1.4;
      bCtx.beginPath();
      bCtx.moveTo(cx, cy - ry * 0.45);
      bCtx.lineTo(cx, cy + ry * 0.85);
      bCtx.stroke();

      // Glossy scale centers, rougher seams
      const rGrad = rCtx.createRadialGradient(cx, cy - ry * 0.1, rx * 0.05, cx, cy, ry);
      rGrad.addColorStop(0, '#2e2e2e');
      rGrad.addColorStop(0.7, '#4a4a4a');
      rGrad.addColorStop(1, '#b8b8b8');

      rCtx.fillStyle = rGrad;
      rCtx.beginPath();
      rCtx.ellipse(cx, cy + ry * 0.1, rx * 0.92, ry * 0.85, 0, 0, Math.PI * 2);
      rCtx.fill();
    }
  }

  const setup = (canvas, repeatX, repeatY) => {
    const tex = new T.CanvasTexture(canvas);
    tex.wrapS = T.RepeatWrapping;
    tex.wrapT = T.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    return tex;
  };

  return {
    bumpMap: setup(bumpCanvas, 3, 4),
    roughnessMap: setup(roughCanvas, 3, 4),
  };
}

/**
 * Generates an organic lofted tubular BufferGeometry along a 3D curve
 * with custom elliptical cross-sections and dorsal/ventral sculpting.
 */
function createLoftedTube(curve, tubularSegments, radialSegments, profileFn) {
  const frames = curve.computeFrenetFrames(tubularSegments, false);
  const positions = [];
  const uvs = [];
  const indices = [];

  const up = new T.Vector3(0, 1, 0);
  const tangent = new T.Vector3();
  const normal = new T.Vector3();
  const binormal = new T.Vector3();
  const pt = new T.Vector3();
  const v = new T.Vector3();

  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments;
    curve.getPointAt(t, pt);
    tangent.copy(frames.tangents[i]).normalize();

    // Stable world-up frame so dorsal/ventral always stay aligned cleanly
    binormal.crossVectors(up, tangent);
    if (binormal.lengthSq() < 1e-4) {
      binormal.copy(frames.binormals[i]).normalize();
    } else {
      binormal.normalize();
    }
    normal.crossVectors(tangent, binormal).normalize();

    for (let j = 0; j <= radialSegments; j++) {
      const s = j / radialSegments;
      const angle = s * Math.PI * 2;
      const ca = Math.cos(angle);
      const sa = Math.sin(angle);

      const { rx, ry, ridge = 0, flatBottom = 0 } = profileFn(t, angle, pt);
      let xOff = ca * rx;
      let yOff = sa * ry;

      // Subtle dorsal crest ridge along top (angle near pi/2)
      if (ridge > 0 && sa > 0.3) {
        yOff += Math.pow((sa - 0.3) / 0.7, 2.2) * ridge;
      }
      // Subtle ventral flattening for belly/sternum armor
      if (flatBottom > 0 && sa < -0.2) {
        yOff *= 1 - flatBottom * Math.pow((-sa - 0.2) / 0.8, 1.5);
      }

      v.copy(pt).addScaledVector(binormal, xOff).addScaledVector(normal, yOff);
      positions.push(v.x, v.y, v.z);
      uvs.push(s * 2, t * 3);
    }
  }

  const stride = radialSegments + 1;
  for (let i = 0; i < tubularSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates a curved organic tapered horn, claw, or dorsal spine along a CatmullRomCurve3.
 */
function createTaperedCurveGeo(points, tubularSegs, radialSegs, baseR, tipR = 0.008, fluteAmp = 0) {
  const curve = new T.CatmullRomCurve3(points);
  return createLoftedTube(curve, tubularSegs, radialSegs, (t, angle) => {
    const r = baseR * Math.pow(1 - t, 1.15) + tipR * t;
    const flute = fluteAmp > 0 ? 1 + fluteAmp * Math.cos(angle * 6 + t * 10) * (1 - t * 0.6) : 1;
    return { rx: r * flute, ry: r * flute };
  });
}

/**
 * Creates a scalloped organic bat-wing membrane panel spanning between two finger curves
 * with aerodynamic camber and subtle curved trailing edge.
 */
function createWingMembranePanel(curveA, curveB, segU = 14, segV = 8, scallopDepth = 0.22, camber = 0.14) {
  const positions = [];
  const uvs = [];
  const indices = [];

  const pA = new T.Vector3();
  const pB = new T.Vector3();
  const p = new T.Vector3();

  for (let i = 0; i <= segU; i++) {
    const u = i / segU; // 0 = wrist/root, 1 = wing tip/trailing edge
    curveA.getPointAt(u, pA);
    curveB.getPointAt(u, pB);

    for (let j = 0; j <= segV; j++) {
      const v = j / segV; // 0 = finger A, 1 = finger B
      p.lerpVectors(pA, pB, v);

      const arch = Math.sin(v * Math.PI);
      // Scallop inward near the trailing edge (u -> 1)
      const scallop = Math.pow(u, 2.2) * arch * scallopDepth;
      p.y += scallop * 0.55;
      // Billow / camber along -Z and slight upward lift in center
      p.z -= arch * camber * Math.sin(u * Math.PI * 0.85);
      p.y += arch * camber * 0.35 * (1 - u);

      // Slight inward pull toward wrist on the scallop edge
      if (u > 0.35) {
        const pull = Math.pow((u - 0.35) / 0.65, 2) * arch * scallopDepth * 0.45;
        p.x -= Math.sign(p.x || 1) * pull * 0.3;
        p.z += pull * 0.65;
      }

      positions.push(p.x, p.y, p.z);
      uvs.push(v, u);
    }
  }

  const stride = segV + 1;
  for (let i = 0; i < segU; i++) {
    for (let j = 0; j < segV; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Helper to create a curved golden dorsal spine/fin plate.
 */
function createDorsalSpine(height, baseLen, thickness, curveBack, mat) {
  const pts = [
    new T.Vector3(0, -0.02, 0),
    new T.Vector3(0, height * 0.48, -curveBack * 0.32),
    new T.Vector3(0, height, -curveBack),
  ];
  const curve = new T.CatmullRomCurve3(pts);
  const geo = createLoftedTube(curve, 8, 6, (t) => ({
    rx: thickness * Math.pow(1 - t, 1.35) + 0.004,
    ry: baseLen * 0.5 * Math.pow(1 - t, 1.15) + 0.006,
  }));
  const mesh = new T.Mesh(geo, mat);
  mesh.castShadow = true;
  return mesh;
}

/**
 * Clamp helper.
 */
function clamp01(x) {
  return x < 0 ? 0 : x > 1 ? 1 : x;
}

function smoothstep(x) {
  const c = clamp01(x);
  return c * c * (3 - 2 * c);
}

/**
 * Builds an original, cinematic, organic black obsidian & gold ancient dragon.
 * Dimensions at rest (t=0, bow=0, roar=0):
 *  - Feet planted on y = 0
 *  - Facing +Z, head centered near y = 5.0, muzzle reaching z ≈ 2.55
 *  - Wingspan = 12.0 (x: -6.0 to +6.0)
 *  - Height to wingtips = 7.0
 *
 * Returns THREE.Group with root.userData.animate = (t, bow, roar) => void
 */
export function dragon() {
  const root = new T.Group();
  root.name = 'ObsidianGoldDragon';

  const { bumpMap, roughnessMap } = createScaleTextures();

  // ---- Materials ----
  const obsidianMat = new T.MeshStandardMaterial({
    color: 0x0b0d12,
    metalness: 0.38,
    roughness: 0.28,
    bumpMap,
    bumpScale: bumpMap ? 0.035 : 0,
    roughnessMap,
  });

  const obsidianDarkMat = new T.MeshStandardMaterial({
    color: 0x07080b,
    metalness: 0.18,
    roughness: 0.56,
  });

  const goldMat = new T.MeshStandardMaterial({
    color: 0xd4a138,
    metalness: 0.94,
    roughness: 0.24,
    emissive: 0x261502,
    emissiveIntensity: 0.45,
  });

  const goldBrightMat = new T.MeshStandardMaterial({
    color: 0xf2cb68,
    metalness: 0.96,
    roughness: 0.18,
    emissive: 0x3b2204,
    emissiveIntensity: 0.38,
  });

  const membraneMat = new T.MeshStandardMaterial({
    color: 0x161015,
    metalness: 0.22,
    roughness: 0.44,
    emissive: 0x3e1c05,
    emissiveIntensity: 0.32,
    side: T.DoubleSide,
  });

  const eyeMat = new T.MeshStandardMaterial({
    color: 0xffb830,
    emissive: 0xff8c00,
    emissiveIntensity: 3.2,
    roughness: 0.06,
    metalness: 0.08,
  });

  const pupilMat = new T.MeshStandardMaterial({
    color: 0x050302,
    roughness: 0.1,
    metalness: 0.2,
  });

  const throatMat = new T.MeshStandardMaterial({
    color: 0x2e0b02,
    emissive: 0xff4800,
    emissiveIntensity: 0.15,
    roughness: 0.4,
    metalness: 0.1,
  });

  const toothMat = new T.MeshStandardMaterial({
    color: 0xefe3c6,
    roughness: 0.26,
    metalness: 0.06,
  });

  const clawMat = new T.MeshStandardMaterial({
    color: 0x1c1816,
    roughness: 0.16,
    metalness: 0.68,
  });

  // ---- Main Body Rig Pivot (lowers during bow) ----
  const bodyRoot = new T.Group();
  bodyRoot.name = 'bodyRoot';
  root.add(bodyRoot);

  // ---- Torso (barrel-chested, tapered waist, muscular haunches) ----
  const torsoCurve = new T.CatmullRomCurve3([
    new T.Vector3(0, 1.88, -1.62),
    new T.Vector3(0, 2.02, -0.95),
    new T.Vector3(0, 2.16, -0.15),
    new T.Vector3(0, 2.42, 0.62),
    new T.Vector3(0, 2.74, 1.05),
  ]);

  const torsoGeo = createLoftedTube(torsoCurve, 28, 18, (t) => {
    const chestSwell = Math.exp(-Math.pow((t - 0.72) / 0.26, 2)) * 0.34;
    const hipSwell = Math.exp(-Math.pow((t - 0.18) / 0.18, 2)) * 0.2;
    const waistDip = Math.exp(-Math.pow((t - 0.45) / 0.16, 2)) * 0.14;
    const base = 0.56 + chestSwell + hipSwell - waistDip;
    const endTaper = t < 0.1 ? 0.62 + (t / 0.1) * 0.38 : t > 0.9 ? 1 - ((t - 0.9) / 0.1) * 0.28 : 1;
    return {
      rx: base * 0.88 * endTaper,
      ry: base * 1.02 * endTaper,
      ridge: 0.14 * Math.sin(t * Math.PI),
      flatBottom: 0.22,
    };
  });
  const torso = new T.Mesh(torsoGeo, obsidianMat);
  torso.castShadow = true;
  torso.receiveShadow = true;
  bodyRoot.add(torso);

  // Ventral golden armored sternum plates overlapping along chest & belly
  for (let i = 0; i < 9; i++) {
    const t = 0.14 + (i / 8) * 0.76;
    const p = torsoCurve.getPointAt(t);
    const chest = Math.exp(-Math.pow((t - 0.72) / 0.28, 2));
    const plateW = 0.46 + chest * 0.3;
    const plateGeo = new T.SphereGeometry(plateW, 12, 6, 0, Math.PI * 2, Math.PI * 0.52, Math.PI * 0.48);
    plateGeo.scale(1.0, 0.34, 0.52);
    const plate = new T.Mesh(plateGeo, i % 2 === 0 ? goldMat : goldBrightMat);
    plate.position.set(0, p.y - (0.48 + chest * 0.26), p.z);
    plate.rotation.x = 0.22 - t * 0.48;
    plate.castShadow = true;
    bodyRoot.add(plate);
  }

  // Torso dorsal golden spines
  for (let i = 0; i < 8; i++) {
    const t = 0.12 + (i / 7) * 0.74;
    const p = torsoCurve.getPointAt(t);
    const isChestPeak = Math.exp(-Math.pow((t - 0.68) / 0.25, 2));
    const spine = createDorsalSpine(
      0.34 + isChestPeak * 0.24,
      0.16 + isChestPeak * 0.08,
      0.065,
      0.28 + isChestPeak * 0.14,
      i % 2 === 0 ? goldBrightMat : goldMat
    );
    spine.position.set(0, p.y + 0.56 + isChestPeak * 0.28, p.z - 0.02);
    spine.rotation.x = -0.35;
    bodyRoot.add(spine);
  }

  // Shoulder pauldrons (organic muscular obsidian caps with gold trim)
  for (const s of [-1, 1]) {
    const pauldronGeo = new T.SphereGeometry(0.46, 14, 10);
    pauldronGeo.scale(0.82, 0.96, 1.15);
    const pauldron = new T.Mesh(pauldronGeo, obsidianMat);
    pauldron.position.set(s * 0.76, 2.52, 0.62);
    pauldron.rotation.z = -s * 0.25;
    pauldron.rotation.x = 0.22;
    pauldron.castShadow = true;
    bodyRoot.add(pauldron);

    const trimCurve = new T.CatmullRomCurve3([
      new T.Vector3(s * 0.56, 2.86, 0.85),
      new T.Vector3(s * 0.95, 2.74, 0.55),
      new T.Vector3(s * 0.92, 2.48, 0.15),
    ]);
    const trim = new T.Mesh(createTaperedCurveGeo(trimCurve.points, 12, 7, 0.075, 0.02), goldMat);
    trim.castShadow = true;
    bodyRoot.add(trim);
  }

  // ---- Articulated S-Curved Neck & Head ----
  const neckPivot = new T.Group();
  neckPivot.name = 'neckPivot';
  neckPivot.position.set(0, 2.72, 0.96);
  bodyRoot.add(neckPivot);

  const lowerNeckCurve = new T.CatmullRomCurve3([
    new T.Vector3(0, -0.1, -0.08),
    new T.Vector3(0, 0.48, 0.28),
    new T.Vector3(0, 1.16, 0.42),
  ]);
  const lowerNeckGeo = createLoftedTube(lowerNeckCurve, 16, 14, (t) => ({
    rx: 0.44 - t * 0.12,
    ry: 0.48 - t * 0.13,
    ridge: 0.08,
    flatBottom: 0.18,
  }));
  const lowerNeck = new T.Mesh(lowerNeckGeo, obsidianMat);
  lowerNeck.castShadow = true;
  neckPivot.add(lowerNeck);

  // Lower neck ventral golden gorget plates + dorsal spines
  for (let i = 0; i < 4; i++) {
    const t = 0.16 + i * 0.24;
    const p = lowerNeckCurve.getPointAt(t);
    const gorgetGeo = new T.SphereGeometry(0.38 - t * 0.09, 10, 5, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5);
    gorgetGeo.scale(1.0, 0.38, 0.48);
    const gorget = new T.Mesh(gorgetGeo, i % 2 === 0 ? goldMat : goldBrightMat);
    gorget.position.set(0, p.y - 0.16, p.z + 0.26 - t * 0.08);
    gorget.rotation.x = 0.92;
    neckPivot.add(gorget);

    const nSpine = createDorsalSpine(0.34 - t * 0.05, 0.14, 0.05, 0.24, goldBrightMat);
    nSpine.position.set(0, p.y + 0.12, p.z - 0.28);
    nSpine.rotation.x = -0.95;
    neckPivot.add(nSpine);
  }

  // Upper neck pivot
  const neckUpperPivot = new T.Group();
  neckUpperPivot.name = 'neckUpperPivot';
  neckUpperPivot.position.set(0, 1.14, 0.40);
  neckPivot.add(neckUpperPivot);

  const upperNeckCurve = new T.CatmullRomCurve3([
    new T.Vector3(0, -0.06, -0.04),
    new T.Vector3(0, 0.58, 0.16),
    new T.Vector3(0, 1.12, 0.52),
  ]);
  const upperNeckGeo = createLoftedTube(upperNeckCurve, 14, 14, (t) => ({
    rx: 0.33 - t * 0.05,
    ry: 0.36 - t * 0.05,
    ridge: 0.07,
    flatBottom: 0.15,
  }));
  const upperNeck = new T.Mesh(upperNeckGeo, obsidianMat);
  upperNeck.castShadow = true;
  neckUpperPivot.add(upperNeck);

  for (let i = 0; i < 4; i++) {
    const t = 0.15 + i * 0.25;
    const p = upperNeckCurve.getPointAt(t);
    const gorgetGeo = new T.SphereGeometry(0.30 - t * 0.04, 10, 5, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5);
    gorgetGeo.scale(1.0, 0.36, 0.46);
    const gorget = new T.Mesh(gorgetGeo, i % 2 === 0 ? goldBrightMat : goldMat);
    gorget.position.set(0, p.y - 0.14, p.z + 0.22);
    gorget.rotation.x = 0.85;
    neckUpperPivot.add(gorget);

    const nSpine = createDorsalSpine(0.30 - t * 0.04, 0.13, 0.045, 0.22, goldMat);
    nSpine.position.set(0, p.y + 0.12, p.z - 0.24);
    nSpine.rotation.x = -0.82;
    neckUpperPivot.add(nSpine);
  }

  // ---- Sculpted Ancient Dragon Head (skull centered y ≈ 5.0, muzzle reaching z ≈ 2.55) ----
  // World offset from root at rest: neckPivot(0,2.72,0.96) + neckUpperPivot(0,1.14,0.40) + headPivot(0,1.10,0.52) = (0, 4.96, 1.88)
  const headPivot = new T.Group();
  headPivot.name = 'headPivot';
  headPivot.position.set(0, 1.10, 0.52);
  neckUpperPivot.add(headPivot);

  // Upper cranium & tapered aquiline snout
  const skullCurve = new T.CatmullRomCurve3([
    new T.Vector3(0, 0.04, -0.34),
    new T.Vector3(0, 0.12, 0.02),
    new T.Vector3(0, 0.05, 0.34),
    new T.Vector3(0, -0.02, 0.68),
    new T.Vector3(0, -0.04, 0.86),
  ]);
  const skullGeo = createLoftedTube(skullCurve, 18, 14, (t) => {
    const cranium = Math.exp(-Math.pow((t - 0.25) / 0.26, 2));
    const nostrilFlare = Math.exp(-Math.pow((t - 0.86) / 0.12, 2)) * 0.045;
    const tipTaper = t > 0.9 ? 1 - ((t - 0.9) / 0.1) * 0.45 : 1;
    return {
      rx: (0.14 + cranium * 0.19 + nostrilFlare) * tipTaper,
      ry: (0.11 + cranium * 0.15 + nostrilFlare * 0.5) * tipTaper,
      ridge: 0.05 * (1 - t * 0.35),
      flatBottom: 0.55,
    };
  });
  const skull = new T.Mesh(skullGeo, obsidianMat);
  skull.castShadow = true;
  headPivot.add(skull);

  // Sculpted golden nasal bridge crest
  const bridgeCurve = [
    new T.Vector3(0, 0.24, -0.10),
    new T.Vector3(0, 0.20, 0.26),
    new T.Vector3(0, 0.12, 0.62),
    new T.Vector3(0, 0.06, 0.82),
  ];
  const nasalBridge = new T.Mesh(createTaperedCurveGeo(bridgeCurve, 12, 6, 0.052, 0.018), goldBrightMat);
  headPivot.add(nasalBridge);

  // Regal curved nasal horn
  const nasalHorn = new T.Mesh(
    createTaperedCurveGeo(
      [
        new T.Vector3(0, 0.08, 0.72),
        new T.Vector3(0, 0.22, 0.76),
        new T.Vector3(0, 0.36, 0.64),
      ],
      8,
      8,
      0.042,
      0.008,
      0.12
    ),
    goldBrightMat
  );
  headPivot.add(nasalHorn);

  // Flared nostrils
  for (const s of [-1, 1]) {
    const nostrilGeo = new T.SphereGeometry(0.055, 8, 6);
    nostrilGeo.scale(0.85, 0.7, 1.3);
    const nostril = new T.Mesh(nostrilGeo, obsidianDarkMat);
    nostril.position.set(s * 0.10, 0.02, 0.76);
    headPivot.add(nostril);
  }

  // Glowing Amber Eyes + sculpted brow ridges + slit pupils + gold brow trim
  for (const s of [-1, 1]) {
    const browCurve = [
      new T.Vector3(s * 0.13, 0.22, 0.26),
      new T.Vector3(s * 0.28, 0.26, 0.08),
      new T.Vector3(s * 0.31, 0.20, -0.18),
    ];
    const brow = new T.Mesh(createTaperedCurveGeo(browCurve, 10, 7, 0.058, 0.026), obsidianMat);
    headPivot.add(brow);

    const browGold = new T.Mesh(
      createTaperedCurveGeo(
        browCurve.map((v) => new T.Vector3(v.x * 1.03, v.y + 0.032, v.z)),
        10,
        6,
        0.028,
        0.01
      ),
      goldBrightMat
    );
    headPivot.add(browGold);

    const eye = new T.Mesh(new T.SphereGeometry(0.068, 12, 10), eyeMat);
    eye.position.set(s * 0.215, 0.145, 0.155);
    eye.scale.set(0.82, 0.72, 1.05);
    headPivot.add(eye);

    const pupil = new T.Mesh(new T.BoxGeometry(0.022, 0.072, 0.026), pupilMat);
    pupil.position.set(s * 0.258, 0.145, 0.195);
    pupil.rotation.y = s * 0.32;
    headPivot.add(pupil);

    // Sweeping Grand Crown Horns (obsidian with gold base collars & golden tips)
    const hornPts = [
      new T.Vector3(s * 0.16, 0.24, -0.14),
      new T.Vector3(s * 0.38, 0.44, -0.46),
      new T.Vector3(s * 0.52, 0.68, -0.82),
      new T.Vector3(s * 0.46, 0.96, -1.16),
    ];
    const hornCurve = new T.CatmullRomCurve3(hornPts);
    const hornGeo = createTaperedCurveGeo(hornPts, 20, 10, 0.092, 0.012, 0.16);
    const horn = new T.Mesh(hornGeo, obsidianMat);
    horn.castShadow = true;
    headPivot.add(horn);

    // Decorative gold rings along each grand horn
    for (const rt of [0.12, 0.36, 0.62, 0.84]) {
      const rp = hornCurve.getPointAt(rt);
      const rTan = hornCurve.getTangentAt(rt);
      const ringR = 0.092 * Math.pow(1 - rt, 1.1) + 0.012;
      const ring = new T.Mesh(new T.TorusGeometry(ringR * 1.04, 0.018 * (1 - rt * 0.4), 8, 14), goldBrightMat);
      ring.position.copy(rp);
      ring.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), rTan);
      headPivot.add(ring);
    }

    // Cheek/jaw lateral sweeping horns
    const cheekPts = [
      new T.Vector3(s * 0.24, 0.02, -0.14),
      new T.Vector3(s * 0.46, 0.05, -0.38),
      new T.Vector3(s * 0.58, 0.16, -0.66),
    ];
    const cheekHorn = new T.Mesh(createTaperedCurveGeo(cheekPts, 10, 7, 0.055, 0.008, 0.1), goldMat);
    headPivot.add(cheekHorn);
  }

  // Inner glowing throat core (flares vividly when roar -> 1)
  const throatGlow = new T.Mesh(new T.SphereGeometry(0.16, 10, 8), throatMat);
  throatGlow.position.set(0, -0.02, 0.08);
  throatGlow.scale.set(0.85, 0.72, 1.4);
  headPivot.add(throatGlow);

  // Upper teeth (sharp curved ivory fangs)
  const toothGeo = new T.ConeGeometry(0.022, 0.11, 6);
  toothGeo.rotateX(Math.PI);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const u = i / 5;
      const tooth = new T.Mesh(toothGeo, toothMat);
      const isFang = i === 0 || i === 1;
      tooth.scale.set(isFang ? 1.35 : 0.85, isFang ? 1.45 : 0.75 + (1 - u) * 0.25, isFang ? 1.35 : 0.85);
      tooth.position.set(s * (0.12 - u * 0.03 + (isFang ? 0.015 : 0)), -0.075, 0.74 - u * 0.46);
      tooth.rotation.z = s * 0.12;
      tooth.rotation.x = 0.08;
      headPivot.add(tooth);
    }
  }

  // Articulated Lower Jaw
  const jawPivot = new T.Group();
  jawPivot.name = 'jawPivot';
  jawPivot.position.set(0, -0.04, 0.02);
  headPivot.add(jawPivot);

  const jawCurve = new T.CatmullRomCurve3([
    new T.Vector3(0, -0.04, -0.08),
    new T.Vector3(0, -0.09, 0.28),
    new T.Vector3(0, -0.09, 0.62),
    new T.Vector3(0, -0.06, 0.80),
  ]);
  const jawGeo = createLoftedTube(jawCurve, 14, 10, (t) => ({
    rx: 0.20 * (1 - t * 0.42),
    ry: 0.095 * (1 - t * 0.28),
    flatBottom: 0.35,
  }));
  const jaw = new T.Mesh(jawGeo, obsidianMat);
  jaw.castShadow = true;
  jawPivot.add(jaw);

  // Golden chin spike & trim
  const chinSpike = new T.Mesh(
    createTaperedCurveGeo(
      [
        new T.Vector3(0, -0.14, 0.62),
        new T.Vector3(0, -0.22, 0.56),
        new T.Vector3(0, -0.28, 0.46),
      ],
      6,
      6,
      0.036,
      0.006
    ),
    goldBrightMat
  );
  jawPivot.add(chinSpike);

  // Sculpted tongue
  const tongueCurve = new T.CatmullRomCurve3([
    new T.Vector3(0, -0.03, 0.06),
    new T.Vector3(0, -0.01, 0.38),
    new T.Vector3(0, -0.03, 0.64),
  ]);
  const tongue = new T.Mesh(
    createLoftedTube(tongueCurve, 8, 6, (t) => ({
      rx: 0.075 * (1 - t * 0.65),
      ry: 0.025 * (1 - t * 0.4),
    })),
    throatMat
  );
  jawPivot.add(tongue);

  // Lower teeth
  const lowerToothGeo = new T.ConeGeometry(0.019, 0.095, 6);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const u = i / 3;
      const tooth = new T.Mesh(lowerToothGeo, toothMat);
      const isFang = i === 0;
      tooth.scale.set(isFang ? 1.25 : 0.85, isFang ? 1.25 : 0.8, isFang ? 1.25 : 0.85);
      tooth.position.set(s * (0.095 + u * 0.03), -0.01, 0.72 - u * 0.42);
      tooth.rotation.z = -s * 0.1;
      jawPivot.add(tooth);
    }
  }

  // ---- Articulated Legs (feet planted squarely on y = 0) ----
  const legs = [];

  function buildFoot(s, isFront, footWorldPos) {
    const foot = new T.Group();
    foot.position.copy(footWorldPos);

    const padGeo = new T.SphereGeometry(isFront ? 0.24 : 0.23, 12, 8);
    padGeo.scale(1.12, 0.46, 1.25);
    const pad = new T.Mesh(padGeo, obsidianMat);
    pad.position.set(0, 0.09, 0.06);
    pad.castShadow = true;
    pad.receiveShadow = true;
    foot.add(pad);

    const angles = isFront ? [-0.52, -0.17, 0.17, 0.52] : [-0.42, 0, 0.42];
    for (const a of angles) {
      const toePts = [
        new T.Vector3(Math.sin(a) * 0.14, 0.10, 0.14),
        new T.Vector3(Math.sin(a) * 0.30, 0.11, 0.36),
        new T.Vector3(Math.sin(a) * 0.42, 0.012, 0.54),
      ];
      const toe = new T.Mesh(createTaperedCurveGeo(toePts, 8, 6, 0.062, 0.01), clawMat);
      toe.castShadow = true;
      foot.add(toe);

      const collar = new T.Mesh(new T.SphereGeometry(0.052, 6, 5), goldMat);
      collar.position.copy(toePts[1]);
      foot.add(collar);
    }

    // Rear spur talon
    const spur = new T.Mesh(
      createTaperedCurveGeo(
        [
          new T.Vector3(0, 0.11, -0.06),
          new T.Vector3(0, 0.09, -0.24),
          new T.Vector3(0, 0.015, -0.34),
        ],
        6,
        5,
        0.048,
        0.008
      ),
      clawMat
    );
    foot.add(spur);

    return foot;
  }

  for (const s of [-1, 1]) {
    // Front leg
    const fShoulder = new T.Vector3(s * 0.88, 2.28, 0.56);
    const fElbow = new T.Vector3(s * 1.12, 1.32, 0.24);
    const fWrist = new T.Vector3(s * 0.96, 0.24, 0.88);
    const fFootPos = new T.Vector3(s * 0.96, 0.0, 0.94);

    const fLegGroup = new T.Group();
    const fCurve = new T.CatmullRomCurve3([fShoulder, fElbow, fWrist]);
    const fGeo = createLoftedTube(fCurve, 20, 12, (t) => {
      const bicep = Math.exp(-Math.pow((t - 0.18) / 0.2, 2)) * 0.11;
      const forearm = Math.exp(-Math.pow((t - 0.62) / 0.22, 2)) * 0.06;
      const r = 0.26 - t * 0.11 + bicep + forearm;
      return { rx: r * 0.9, ry: r };
    });
    const fMesh = new T.Mesh(fGeo, obsidianMat);
    fMesh.castShadow = true;
    fMesh.receiveShadow = true;
    fLegGroup.add(fMesh);

    const elbowCap = new T.Mesh(new T.SphereGeometry(0.18, 10, 8), goldMat);
    elbowCap.position.copy(fElbow);
    elbowCap.scale.set(0.75, 0.9, 1.2);
    fLegGroup.add(elbowCap);

    const fFoot = buildFoot(s, true, fFootPos);
    root.add(fFoot);
    bodyRoot.add(fLegGroup);
    legs.push({ group: fLegGroup, isFront: true });

    // Hind leg (powerful digitigrade haunch)
    const hHip = new T.Vector3(s * 0.78, 1.98, -1.18);
    const hKnee = new T.Vector3(s * 1.10, 1.22, -0.52);
    const hHock = new T.Vector3(s * 0.94, 0.76, -1.46);
    const hAnkle = new T.Vector3(s * 0.92, 0.22, -1.06);
    const hFootPos = new T.Vector3(s * 0.92, 0.0, -1.00);

    const hLegGroup = new T.Group();
    const hCurve = new T.CatmullRomCurve3([hHip, hKnee, hHock, hAnkle]);
    const hGeo = createLoftedTube(hCurve, 24, 12, (t) => {
      const thigh = Math.exp(-Math.pow((t - 0.16) / 0.18, 2)) * 0.18;
      const calf = Math.exp(-Math.pow((t - 0.52) / 0.18, 2)) * 0.07;
      const r = 0.29 - t * 0.14 + thigh + calf;
      return { rx: r * 0.88, ry: r * 1.05 };
    });
    const hMesh = new T.Mesh(hGeo, obsidianMat);
    hMesh.castShadow = true;
    hMesh.receiveShadow = true;
    hLegGroup.add(hMesh);

    const hockCap = new T.Mesh(new T.SphereGeometry(0.14, 8, 6), goldMat);
    hockCap.position.copy(hHock);
    hockCap.scale.set(0.75, 1.0, 1.25);
    hLegGroup.add(hockCap);

    const hFoot = buildFoot(s, false, hFootPos);
    root.add(hFoot);
    bodyRoot.add(hLegGroup);
    legs.push({ group: hLegGroup, isFront: false });
  }

  // ---- Articulated Sweeping Tail (5 chained segments + ornate obsidian/gold spade) ----
  const tailSegments = [];
  const tailBase = new T.Group();
  tailBase.position.set(0, 1.84, -1.56);
  bodyRoot.add(tailBase);

  let parentSeg = tailBase;
  const segCount = 5;
  const segLengths = [0.95, 0.95, 0.92, 0.86, 0.82];
  const segRadii = [0.40, 0.31, 0.23, 0.16, 0.10];

  for (let i = 0; i < segCount; i++) {
    const seg = new T.Group();
    if (i > 0) {
      seg.position.set(0, -0.14 + i * 0.015, -segLengths[i - 1] * 0.92);
    }
    parentSeg.add(seg);

    const len = segLengths[i];
    const r0 = segRadii[i];
    const r1 = i < segCount - 1 ? segRadii[i + 1] : 0.045;
    const curve = new T.CatmullRomCurve3([
      new T.Vector3(0, 0, 0.08),
      new T.Vector3(0, -0.09 + i * 0.025, -len * 0.5),
      new T.Vector3(0, -0.15 + i * 0.04, -len),
    ]);
    const geo = createLoftedTube(curve, 10, 10, (t) => ({
      rx: r0 * (1 - t) + r1 * t,
      ry: (r0 * (1 - t) + r1 * t) * 1.05,
      ridge: 0.05 * (1 - i * 0.12),
    }));
    const mesh = new T.Mesh(geo, obsidianMat);
    mesh.castShadow = true;
    seg.add(mesh);

    // Golden ventral plate
    const vPlate = new T.Mesh(new T.SphereGeometry(r0 * 0.72, 8, 5), goldMat);
    vPlate.scale.set(0.95, 0.32, (len * 0.42) / (r0 * 0.72));
    vPlate.position.set(0, -r0 * 0.78, -len * 0.48);
    seg.add(vPlate);

    // Dorsal golden spine
    const tSpine = createDorsalSpine(0.28 - i * 0.032, 0.14 - i * 0.015, 0.045, 0.24, goldBrightMat);
    tSpine.position.set(0, r0 * 0.84 - 0.06, -len * 0.48);
    tSpine.rotation.x = -0.58;
    seg.add(tSpine);

    // Ornate obsidian-and-gold lance spade on final tail tip
    if (i === segCount - 1) {
      const bladeShape = new T.Shape();
      bladeShape.moveTo(0, 0);
      bladeShape.quadraticCurveTo(0.28, -0.25, 0.14, -0.62);
      bladeShape.lineTo(0, -1.05);
      bladeShape.lineTo(-0.14, -0.62);
      bladeShape.quadraticCurveTo(-0.28, -0.25, 0, 0);

      const bladeGeo = new T.ExtrudeGeometry(bladeShape, {
        depth: 0.04,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.02,
        bevelSegments: 2,
      });
      bladeGeo.rotateX(Math.PI / 2);
      bladeGeo.translate(0, 0.02, -len + 0.05);
      const blade = new T.Mesh(bladeGeo, goldBrightMat);
      blade.castShadow = true;
      seg.add(blade);
    }

    tailSegments.push(seg);
    parentSeg = seg;
  }

  // ---- Articulated Large Swept Bat Wings (Wingspan = 12.0, Height to Tips = 7.0) ----
  const wings = [];

  for (const s of [-1, 1]) {
    const wingShoulder = new T.Group();
    wingShoulder.name = s < 0 ? 'wingLeft' : 'wingRight';
    // Shoulder mount on upper back
    wingShoulder.position.set(s * 0.62, 2.88, 0.35);
    bodyRoot.add(wingShoulder);

    // Exact wing skeleton coordinates (local to shoulder)
    // Primary tip local: (s * 5.38, 4.12, -0.30) => World: (±6.00, 7.00, 0.05) -> wingspan 12.0, height 7.0!
    const pRoot = new T.Vector3(0, 0, 0);
    const pElbow = new T.Vector3(s * 1.15, 0.96, -0.34);
    const pWrist = new T.Vector3(s * 2.55, 2.52, 0.28);

    const pTip1 = new T.Vector3(s * 5.38, 4.12, -0.30); // Leading primary tip (exact ±6.0, 7.0)
    const pTip2 = new T.Vector3(s * 4.82, 2.54, -1.28);
    const pTip3 = new T.Vector3(s * 3.74, 0.88, -1.52);
    const pTip4 = new T.Vector3(s * 2.38, -0.58, -1.28);
    const pFlank = new T.Vector3(0, -0.92, -1.32);

    // Muscular shoulder cap
    const wCap = new T.Mesh(new T.SphereGeometry(0.32, 10, 8), obsidianMat);
    wCap.scale.set(0.9, 0.95, 1.15);
    wingShoulder.add(wCap);

    // Humerus (upper wing arm)
    const humerusCurve = new T.CatmullRomCurve3([
      pRoot,
      new T.Vector3(s * 0.56, 0.44, -0.22),
      pElbow,
    ]);
    const humerus = new T.Mesh(createTaperedCurveGeo(humerusCurve.points, 12, 8, 0.17, 0.13), obsidianMat);
    humerus.castShadow = true;
    wingShoulder.add(humerus);

    // Elbow golden guard spike
    const elbowGuard = new T.Mesh(new T.SphereGeometry(0.16, 8, 6), goldMat);
    elbowGuard.position.copy(pElbow);
    wingShoulder.add(elbowGuard);

    // Forearm pivot at elbow so wing can fold articulately during bow
    const wingForearm = new T.Group();
    wingForearm.position.copy(pElbow);
    wingShoulder.add(wingForearm);

    const toLocal = (v) => v.clone().sub(pElbow);
    const fWristLocal = toLocal(pWrist);

    const forearmPts = [
      new T.Vector3(0, 0, 0),
      new T.Vector3(fWristLocal.x * 0.5, fWristLocal.y * 0.54, fWristLocal.z * 0.42 + 0.08),
      fWristLocal,
    ];
    const forearm = new T.Mesh(createTaperedCurveGeo(forearmPts, 14, 8, 0.145, 0.11), obsidianMat);
    forearm.castShadow = true;
    wingForearm.add(forearm);

    // Golden spine trim along leading edge of forearm
    const forearmGold = new T.Mesh(
      createTaperedCurveGeo(
        forearmPts.map((v) => new T.Vector3(v.x, v.y + 0.08, v.z + 0.06)),
        12,
        6,
        0.048,
        0.025
      ),
      goldBrightMat
    );
    wingForearm.add(forearmGold);

    // Curved wrist thumb-spur claw
    const thumbClaw = new T.Mesh(
      createTaperedCurveGeo(
        [
          fWristLocal,
          fWristLocal.clone().add(new T.Vector3(s * 0.18, 0.46, 0.34)),
          fWristLocal.clone().add(new T.Vector3(s * 0.30, 0.82, 0.46)),
        ],
        10,
        7,
        0.078,
        0.01
      ),
      goldBrightMat
    );
    thumbClaw.castShadow = true;
    wingForearm.add(thumbClaw);

    // Inner propatagium / flank wing membrane
    const innerCurveA = new T.CatmullRomCurve3([
      new T.Vector3(0, 0, 0),
      fWristLocal.clone().multiplyScalar(0.5),
      fWristLocal,
    ]);
    const innerCurveB = new T.CatmullRomCurve3([
      toLocal(pFlank),
      new T.Vector3(s * 0.25, -0.58, -1.0),
      toLocal(pTip4).multiplyScalar(0.42).add(new T.Vector3(0, -0.45, -0.65)),
    ]);
    const innerMem = new T.Mesh(createWingMembranePanel(innerCurveA, innerCurveB, 10, 6, 0.18, 0.1), membraneMat);
    innerMem.castShadow = true;
    wingForearm.add(innerMem);

    // Wing Hand pivot at wrist fanning out 4 articulated finger spars & scalloped membranes
    const wingHand = new T.Group();
    wingHand.position.copy(fWristLocal);
    wingForearm.add(wingHand);

    const rel = (v) => v.clone().sub(pWrist);
    const fingerSpecs = [
      { tip: rel(pTip1), r0: 0.088, archY: 0.42, archZ: 0.14 },
      { tip: rel(pTip2), r0: 0.068, archY: 0.30, archZ: 0.10 },
      { tip: rel(pTip3), r0: 0.056, archY: 0.20, archZ: 0.06 },
      { tip: rel(pTip4), r0: 0.048, archY: 0.14, archZ: 0.04 },
    ];

    const fingerCurves = fingerSpecs.map((spec) => {
      const mid = spec.tip.clone().multiplyScalar(0.52);
      mid.y += spec.archY;
      mid.z += spec.archZ;
      return new T.CatmullRomCurve3([new T.Vector3(0, 0, 0), mid, spec.tip]);
    });

    fingerCurves.forEach((curve, idx) => {
      const spec = fingerSpecs[idx];
      const bone = new T.Mesh(createTaperedCurveGeo(curve.points, 14, 7, spec.r0, 0.012), obsidianMat);
      bone.castShadow = true;
      wingHand.add(bone);

      // Golden dorsal spine gleaming along each wing finger
      const spinePts = curve.points.map((pt, pIdx) =>
        pt.clone().add(new T.Vector3(0, pIdx === 0 ? 0.045 : 0.025, 0.035))
      );
      const goldSpine = new T.Mesh(createTaperedCurveGeo(spinePts, 12, 5, spec.r0 * 0.46, 0.008), goldBrightMat);
      wingHand.add(goldSpine);
    });

    // Scalloped membrane panels between finger pairs 1-2, 2-3, 3-4
    for (let i = 0; i < 3; i++) {
      const memGeo = createWingMembranePanel(
        fingerCurves[i],
        fingerCurves[i + 1],
        14,
        8,
        0.28 + i * 0.06,
        0.16 - i * 0.03
      );
      const mem = new T.Mesh(memGeo, membraneMat);
      mem.castShadow = true;
      wingHand.add(mem);
    }

    // Trailing membrane panel from Finger 4 to flank anchor
    const flankCurve = new T.CatmullRomCurve3([
      new T.Vector3(0, 0, 0),
      rel(pFlank).multiplyScalar(0.55).add(new T.Vector3(s * 0.3, -0.3, -0.2)),
      rel(pFlank),
    ]);
    const trailingMem = new T.Mesh(
      createWingMembranePanel(fingerCurves[3], flankCurve, 12, 7, 0.34, 0.12),
      membraneMat
    );
    trailingMem.castShadow = true;
    wingHand.add(trailingMem);

    wings.push({ s, wingShoulder, wingForearm, wingHand });
  }

  // ---- Deterministic Animation Function ----
  // t: seconds, bow: 0 (standing) -> 1 (kneeling, head down near ground, wings folding), roar: 0..1
  root.userData.animate = (t = 0, bow = 0, roar = 0) => {
    const b = smoothstep(clamp01(bow));
    const r = smoothstep(clamp01(roar));

    // Breathing rhythm
    const breath = Math.sin(t * 1.45);
    const breathSlow = Math.sin(t * 0.72 + 0.6);

    // Body lowers into a reverent kneel during bow while breathing gently
    bodyRoot.position.y = -b * 0.92 + breath * 0.042 * (1 - b * 0.4);
    bodyRoot.rotation.x = b * 0.34 - r * 0.06 + breath * 0.015;
    bodyRoot.rotation.z = breathSlow * 0.012;

    // Legs compress slightly into kneel visual via group Y offset counter/tuck
    for (const leg of legs) {
      const drop = leg.isFront ? b * 0.14 : b * 0.22;
      leg.group.position.y = drop;
      leg.group.scale.y = 1 - b * (leg.isFront ? 0.32 : 0.28);
    }

    // Neck curves majestically down toward ground during bow, rears up slightly during roar
    neckPivot.rotation.x = b * 0.88 - r * 0.14 + breath * 0.032;
    neckPivot.rotation.y = Math.sin(t * 0.55) * 0.04 * (1 - b * 0.7);
    neckUpperPivot.rotation.x = b * 0.52 - r * 0.18 + breath * 0.025;

    // Head stays regal when standing, dips low near ground on bow, tilts back on roar
    headPivot.rotation.x = -b * 0.24 - r * 0.22 + breath * 0.018;
    headPivot.rotation.z = Math.sin(t * 0.68) * 0.025 * (1 - b * 0.7);

    // Jaw opens smoothly with roar + subtle breathing part
    jawPivot.rotation.x = r * 0.76 + (breath * 0.5 + 0.5) * 0.04 * (1 - b);
    throatMat.emissiveIntensity = 0.15 + r * 3.1 + (breath * 0.5 + 0.5) * 0.18;
    eyeMat.emissiveIntensity = 3.0 + r * 1.4 + (breath * 0.5 + 0.5) * 0.35;

    // Articulated wings breathe slowly when standing and fold close on bow
    for (const { s, wingShoulder, wingForearm, wingHand } of wings) {
      const flap = breath * 0.055 * (1 - b * 0.75) + r * 0.09;
      wingShoulder.rotation.set(
        -b * 0.32 + breathSlow * 0.025,
        s * (b * 0.68 - r * 0.12),
        s * (-b * 0.38 + flap)
      );
      wingForearm.rotation.set(
        b * 0.22,
        s * (b * 0.42),
        s * (-b * 0.34 + flap * 0.6)
      );
      wingHand.rotation.set(
        b * 0.18,
        s * (b * 0.58),
        s * (-b * 0.26)
      );
    }

    // Organic traveling-wave tail motion
    for (let i = 0; i < tailSegments.length; i++) {
      const seg = tailSegments[i];
      const phase = t * 1.35 - i * 0.68;
      const amp = (0.08 + i * 0.055) * (1 - b * 0.55);
      seg.rotation.y = Math.sin(phase) * amp;
      seg.rotation.x = Math.cos(phase * 0.85) * (0.03 + i * 0.014) - b * 0.06;
    }
  };

  // Initialize exact rest pose (t=0, bow=0, roar=0)
  root.userData.animate(0, 0, 0);

  return root;
}
