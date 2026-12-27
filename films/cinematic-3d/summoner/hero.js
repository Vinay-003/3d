import * as T from "three";

// ---------------------------------------------------------------------------
// Procedural Canvas Textures (gracefully returns null if no DOM canvas)
// ---------------------------------------------------------------------------

function makeCanvas(w, h) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

function makeFabricTexture({ base, accent, stripe, runeColor, pattern = "embroidery" }) {
  const c = makeCanvas(256, 256);
  if (!c) return null;
  const ctx = c.getContext("2d");

  // Base cloth tone + subtle weave
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 256, 256);
  ctx.globalAlpha = 0.08;
  for (let i = 0; i < 256; i += 4) {
    ctx.fillStyle = i % 8 === 0 ? "#ffffff" : "#000000";
    ctx.fillRect(0, i, 256, 1);
    ctx.fillRect(i, 0, 1, 256);
  }
  ctx.globalAlpha = 1;

  // Vertical shadow pleats
  const grad = ctx.createLinearGradient(0, 0, 256, 0);
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    grad.addColorStop(t, i % 2 === 0 ? "rgba(0,0,0,0.16)" : "rgba(255,255,255,0.06)");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  if (pattern === "embroidery") {
    // Bottom embroidered celestial band
    ctx.fillStyle = stripe;
    ctx.fillRect(0, 206, 256, 6);
    ctx.fillRect(0, 240, 256, 10);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = 0; x <= 256; x += 32) {
      ctx.moveTo(x, 224);
      ctx.lineTo(x + 16, 212);
      ctx.lineTo(x + 32, 224);
      ctx.lineTo(x + 16, 236);
      ctx.closePath();
    }
    ctx.stroke();

    // Subtle diamond constellations
    ctx.fillStyle = runeColor || accent;
    ctx.globalAlpha = 0.65;
    for (let x = 16; x < 256; x += 32) {
      ctx.beginPath();
      ctx.arc(x, 224, 2.5, 0, Math.PI * 2);
      ctx.fill();
      if ((x / 16) % 2 === 1) {
        ctx.beginPath();
        ctx.arc(x, 180, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  } else if (pattern === "duelist") {
    // Crisp academy double pinstripe & hem trim
    ctx.fillStyle = accent;
    ctx.fillRect(0, 218, 256, 10);
    ctx.fillStyle = stripe;
    ctx.fillRect(0, 232, 256, 4);
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = accent;
    for (let x = 16; x < 256; x += 32) {
      ctx.fillRect(x, 0, 2, 218);
    }
    ctx.globalAlpha = 1;
  } else if (pattern === "wizard") {
    // Woven arcane border with geometric sigils
    ctx.fillStyle = stripe;
    ctx.fillRect(0, 200, 256, 8);
    ctx.fillRect(0, 236, 256, 8);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.5;
    for (let x = 16; x < 256; x += 32) {
      ctx.beginPath();
      ctx.arc(x, 222, 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x - 6, 222);
      ctx.lineTo(x + 6, 222);
      ctx.moveTo(x, 214);
      ctx.lineTo(x, 230);
      ctx.stroke();
    }
  }

  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  tex.wrapS = T.RepeatWrapping;
  tex.wrapT = T.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

function makeEyeTexture({ irisTop, irisMid, irisGlow, pupilColor = "#0a0c16", lashColor = "#141018" }) {
  const c = makeCanvas(128, 128);
  if (!c) return null;
  const ctx = c.getContext("2d");

  // Warm white sclera
  const sclera = ctx.createRadialGradient(64, 62, 16, 64, 64, 62);
  sclera.addColorStop(0, "#faf8f4");
  sclera.addColorStop(0.75, "#ece6dc");
  sclera.addColorStop(1, "#cbbdb3");
  ctx.fillStyle = sclera;
  ctx.fillRect(0, 0, 128, 128);

  // Subtle upper eyelid shadow
  const topShade = ctx.createLinearGradient(0, 0, 0, 48);
  topShade.addColorStop(0, "rgba(25,18,32,0.42)");
  topShade.addColorStop(1, "rgba(25,18,32,0)");
  ctx.fillStyle = topShade;
  ctx.fillRect(0, 0, 128, 48);

  // Iris
  const ix = 64, iy = 66, ir = 31;
  ctx.save();
  ctx.beginPath();
  ctx.arc(ix, iy, ir, 0, Math.PI * 2);
  ctx.clip();

  const irisGrad = ctx.createLinearGradient(ix, iy - ir, ix, iy + ir);
  irisGrad.addColorStop(0, irisTop);
  irisGrad.addColorStop(0.55, irisMid);
  irisGrad.addColorStop(1, irisGlow);
  ctx.fillStyle = irisGrad;
  ctx.fillRect(ix - ir, iy - ir, ir * 2, ir * 2);

  // Radial iris striations
  ctx.strokeStyle = "rgba(255,255,255,0.22)";
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(ix + Math.cos(a) * 11, iy + Math.sin(a) * 11);
    ctx.lineTo(ix + Math.cos(a) * 29, iy + Math.sin(a) * 29);
    ctx.stroke();
  }

  // Lower luminous crescent
  ctx.fillStyle = irisGlow;
  ctx.globalAlpha = 0.65;
  ctx.beginPath();
  ctx.ellipse(ix, iy + 14, 17, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Pupil
  ctx.fillStyle = pupilColor;
  ctx.beginPath();
  ctx.ellipse(ix, iy - 1, 11.5, 13.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  // Dark limbal ring
  ctx.strokeStyle = lashColor;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(ix, iy, ir, 0, Math.PI * 2);
  ctx.stroke();

  // Crisp anime/stylized specular catchlights
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.ellipse(ix - 11, iy - 11, 7.5, 5.5, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(ix + 10, iy + 8, 3.2, 0, Math.PI * 2);
  ctx.fill();

  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function makeMouthTexture(lipColor = "#b56d63", innerColor = "#4e1d20") {
  const c = makeCanvas(128, 64);
  if (!c) return null;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 128, 64);

  // Inner soft shadow line
  ctx.strokeStyle = innerColor;
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(22, 34);
  ctx.quadraticCurveTo(64, 42, 106, 32);
  ctx.stroke();

  // Upper lip tint
  ctx.strokeStyle = lipColor;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(26, 30);
  ctx.quadraticCurveTo(50, 24, 64, 30);
  ctx.quadraticCurveTo(78, 24, 102, 29);
  ctx.stroke();

  // Subtle lower lip highlight
  ctx.strokeStyle = "rgba(255,215,205,0.45)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(46, 44);
  ctx.quadraticCurveTo(64, 49, 82, 43);
  ctx.stroke();

  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// ---------------------------------------------------------------------------
// Geometry Helpers (all smooth, non-blocky, organic stylized shapes)
// ---------------------------------------------------------------------------

function lathe(points, segments = 20, phiStart = 0, phiLength = Math.PI * 2) {
  const v = points.map(([r, y]) => new T.Vector2(Math.max(0.0005, r), y));
  const geo = new T.LatheGeometry(v, segments, phiStart, phiLength);
  geo.computeVertexNormals();
  return geo;
}

function strand(pts, r0, r1, tubular = 12, radial = 7) {
  const curve = new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(p[0], p[1], p[2])));
  const geo = new T.TubeGeometry(curve, tubular, 1, radial, false);
  const pos = geo.attributes.position;
  const ringVerts = radial + 1;
  const center = new T.Vector3();
  const vert = new T.Vector3();

  for (let i = 0; i <= tubular; i++) {
    const t = i / tubular;
    curve.getPointAt(t, center);
    const radius = r0 + (r1 - r0) * t * (1 - 0.15 * Math.sin(t * Math.PI));
    for (let j = 0; j < ringVerts; j++) {
      const idx = i * ringVerts + j;
      vert.fromBufferAttribute(pos, idx).sub(center).multiplyScalar(radius).add(center);
      pos.setXYZ(idx, vert.x, vert.y, vert.z);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

function makeHeadGeometry() {
  const geo = new T.SphereGeometry(0.285, 28, 22);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Elongate head slightly vertically for stylized heroic proportions
    y *= 1.18;
    // Taper lower jaw & chin smoothly
    if (y < 0) {
      const t = Math.min(1, -y / 0.34);
      x *= 1 - 0.30 * Math.pow(t, 1.35);
      if (z > 0) {
        z *= 1 - 0.08 * t;
        // Subtle chin prominence
        z += 0.025 * Math.pow(t, 2) * (1 - Math.min(1, Math.abs(x) / 0.16));
      } else {
        z *= 1 - 0.22 * t;
      }
    }
    // Slight cranial fullness at back
    if (y > 0.08 && z < 0) {
      z *= 1.07;
    }
    // Gentle cheekbone fullness
    if (y > -0.05 && y < 0.08 && z > 0.08) {
      x *= 1.03;
    }
    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

function makeDrapedPanelGeometry({
  topW = 0.72,
  botW = 1.28,
  height = 2.0,
  topZ = -0.18,
  botZ = -0.52,
  curveX = 0.26,
  pleats = 5,
  pleatAmp = 0.045,
  segX = 18,
  segY = 14,
  scallop = 0.0,
}) {
  const geo = new T.BufferGeometry();
  const verts = [];
  const uvs = [];
  const indices = [];

  for (let iy = 0; iy <= segY; iy++) {
    const v = iy / segY; // 0 top, 1 bottom
    const w = topW + (botW - topW) * Math.pow(v, 0.88);
    const zBase = topZ + (botZ - topZ) * Math.pow(v, 1.15);
    const yBase = -height * v;

    for (let ix = 0; ix <= segX; ix++) {
      const u = ix / segX; // 0 left, 1 right
      const s = (u - 0.5) * 2; // -1..1
      const x = s * w * 0.5;
      const wrap = curveX * (s * s) * (1 - v * 0.45);
      const fold = Math.sin(u * Math.PI * pleats) * pleatAmp * (0.25 + 0.75 * v);
      const yScallop = scallop * Math.abs(Math.sin(u * Math.PI * (pleats * 0.5))) * Math.pow(v, 2);
      verts.push(x, yBase + yScallop, zBase + wrap + fold);
      uvs.push(u, 1 - v);
    }
  }

  for (let iy = 0; iy < segY; iy++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iy * (segX + 1) + ix;
      const b = a + 1;
      const c = a + (segX + 1);
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  geo.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
  geo.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function makeBootFootGeometry(toeExtend = 0.30, heelBack = -0.10, width = 0.135) {
  const shape = new T.Shape();
  shape.moveTo(-width * 0.72, heelBack);
  shape.quadraticCurveTo(-width, heelBack + 0.12, -width * 0.92, toeExtend * 0.45);
  shape.quadraticCurveTo(-width * 0.78, toeExtend * 0.92, 0, toeExtend);
  shape.quadraticCurveTo(width * 0.78, toeExtend * 0.92, width * 0.92, toeExtend * 0.45);
  shape.quadraticCurveTo(width, heelBack + 0.12, width * 0.72, heelBack);
  shape.quadraticCurveTo(0, heelBack - 0.03, -width * 0.72, heelBack);

  const geo = new T.ExtrudeGeometry(shape, {
    depth: 0.11,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.018,
    bevelSegments: 3,
    curveSegments: 10,
  });
  // Rotate so shape lies flat in XZ plane, depth grows upward along +Y
  geo.rotateX(-Math.PI / 2);
  // Note: rotating -PI/2 maps +Y(shape) -> -Z, so mirror Z to put toe at +Z
  geo.scale(1, 1, -1);
  // Correct triangle winding after mirror
  const idx = geo.index;
  if (idx) {
    for (let i = 0; i < idx.count; i += 3) {
      const tmp = idx.getX(i + 1);
      idx.setX(i + 1, idx.getX(i + 2));
      idx.setX(i + 2, tmp);
    }
  } else {
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i += 3) {
      for (const attr of ["position", "normal", "uv"]) {
        const a = geo.attributes[attr];
        if (!a) continue;
        const size = a.itemSize;
        for (let k = 0; k < size; k++) {
          const v1 = a.array[(i + 1) * size + k];
          a.array[(i + 1) * size + k] = a.array[(i + 2) * size + k];
          a.array[(i + 2) * size + k] = v1;
        }
      }
    }
  }
  geo.computeBoundingBox();
  const minY = geo.boundingBox.min.y;
  geo.translate(0, -0.10 - minY, 0); // Flat sole rests EXACTLY at world y = 0
  geo.computeVertexNormals();
  return geo;
}

function makePauldronGeometry(radius = 0.22) {
  const geo = new T.SphereGeometry(radius, 18, 12, 0, Math.PI * 1.15, 0, Math.PI * 0.56);
  geo.scale(1.15, 0.78, 1.05);
  geo.computeVertexNormals();
  return geo;
}

function makeSculptedHand(mat, side) {
  const hand = new T.Group();
  // Palm
  const palmGeo = new T.SphereGeometry(0.078, 12, 10);
  palmGeo.scale(0.62, 1.35, 1.02);
  const palm = new T.Mesh(palmGeo, mat);
  palm.position.set(0, -0.09, 0.01);
  palm.castShadow = true;
  hand.add(palm);

  // Curled fingers cluster (non-blocky tapered mitt + index separation)
  const fingerGeo = new T.CapsuleGeometry(0.032, 0.095, 4, 8);
  fingerGeo.scale(0.85, 1.0, 1.45);
  const fingers = new T.Mesh(fingerGeo, mat);
  fingers.position.set(side * 0.012, -0.21, 0.018);
  fingers.rotation.z = side * -0.12;
  fingers.castShadow = true;
  hand.add(fingers);

  // Sculpted thumb
  const thumbGeo = new T.CapsuleGeometry(0.024, 0.068, 4, 8);
  const thumb = new T.Mesh(thumbGeo, mat);
  thumb.position.set(-side * 0.03, -0.125, 0.088);
  thumb.rotation.x = 0.52;
  thumb.rotation.z = side * 0.22;
  thumb.castShadow = true;
  hand.add(thumb);

  return hand;
}

function addMesh(parent, geo, mat, name, pos, rot, scale) {
  const m = new T.Mesh(geo, mat);
  if (name) m.name = name;
  if (pos) m.position.set(pos[0], pos[1], pos[2]);
  if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
  if (scale) m.scale.set(scale[0], scale[1], scale[2]);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

// ---------------------------------------------------------------------------
// Role Palettes
// ---------------------------------------------------------------------------

const PALETTES = {
  hero: {
    primary: 0x131b34,
    primaryHex: "#131b34",
    secondary: 0x0b0f1e,
    lining: 0x263563,
    trim: 0xd9ba6c,
    trimHex: "#d9ba6c",
    metal: 0xcbd5e8,
    accent: 0x4b74d9,
    boot: 0x12131d,
    skin: 0xefc7ac,
    hair: 0x15192b,
    eyeTop: "#1c2463",
    eyeMid: "#436ce6",
    eyeGlow: "#88c8ff",
    lip: "#bc746b",
    pants: 0x151826,
    glove: 0x181c2e,
    pattern: "embroidery",
  },
  rival: {
    primary: 0x911927,
    primaryHex: "#911927",
    secondary: 0x520d17,
    lining: 0xf1e6d2,
    trim: 0xe3b64f,
    trimHex: "#e3b64f",
    metal: 0xf0c965,
    accent: 0xc82634,
    boot: 0x221a1e,
    skin: 0xe4b594,
    hair: 0x3b1514,
    eyeTop: "#5e2408",
    eyeMid: "#d4761c",
    eyeGlow: "#ffe070",
    lip: "#b36559",
    pants: 0x241f28,
    glove: 0x2a1a1c,
    pattern: "duelist",
  },
  teacher: {
    primary: 0xefe6d2,
    primaryHex: "#efe6d2",
    secondary: 0xdfd3b9,
    lining: 0x2d5b59,
    trim: 0xc89e48,
    trimHex: "#c89e48",
    metal: 0xd4aa54,
    accent: 0x3e7e7a,
    boot: 0x574330,
    skin: 0xe1b99d,
    hair: 0xeae8e3,
    eyeTop: "#365068",
    eyeMid: "#6ea4c4",
    eyeGlow: "#d0f0ff",
    lip: "#b58476",
    pants: 0xd9cdb4,
    glove: 0xe1b99d,
    pattern: "wizard",
  },
};

// ---------------------------------------------------------------------------
// Main Rig Builder
// ---------------------------------------------------------------------------

export function human(role = "hero") {
  const rKey = PALETTES[role] ? role : "hero";
  const pal = PALETTES[rKey];
  const isHero = rKey === "hero";
  const isRival = rKey === "rival";
  const isTeacher = rKey === "teacher";

  const root = new T.Group();
  root.name = rKey;

  // Materials
  const fabricTex = makeFabricTexture({
    base: pal.primaryHex,
    accent: pal.trimHex,
    stripe: isTeacher ? "#2d5b59" : isRival ? "#f4ead5" : "#4b74d9",
    runeColor: isHero ? "#96c2ff" : pal.trimHex,
    pattern: pal.pattern,
  });

  const matPrimary = new T.MeshStandardMaterial({
    color: pal.primary,
    roughness: isTeacher ? 0.78 : 0.62,
    metalness: isHero ? 0.14 : 0.08,
  });
  const matCloak = new T.MeshStandardMaterial({
    color: fabricTex ? 0xffffff : pal.primary,
    map: fabricTex || null,
    roughness: 0.72,
    metalness: isHero ? 0.12 : 0.06,
    side: T.DoubleSide,
  });
  const matSecondary = new T.MeshStandardMaterial({
    color: pal.secondary,
    roughness: 0.70,
    metalness: 0.1,
  });
  const matLining = new T.MeshStandardMaterial({
    color: pal.lining,
    roughness: 0.68,
    metalness: 0.08,
    side: T.DoubleSide,
  });
  const matTrim = new T.MeshStandardMaterial({
    color: pal.trim,
    roughness: 0.32,
    metalness: 0.78,
  });
  const matMetal = new T.MeshStandardMaterial({
    color: pal.metal,
    roughness: 0.25,
    metalness: 0.88,
  });
  const matAccent = new T.MeshStandardMaterial({
    color: pal.accent,
    roughness: 0.28,
    metalness: 0.25,
    emissive: isHero ? 0x162b68 : isTeacher ? 0x143330 : 0x3b090c,
    emissiveIntensity: 0.35,
  });
  const matSkin = new T.MeshStandardMaterial({
    color: pal.skin,
    roughness: 0.56,
    metalness: 0.02,
  });
  const matHair = new T.MeshStandardMaterial({
    color: pal.hair,
    roughness: isTeacher ? 0.62 : 0.44,
    metalness: isHero ? 0.18 : 0.08,
  });
  const matPants = new T.MeshStandardMaterial({
    color: pal.pants,
    roughness: 0.78,
    metalness: 0.05,
  });
  const matBoot = new T.MeshStandardMaterial({
    color: pal.boot,
    roughness: 0.42,
    metalness: 0.2,
  });
  const matGlove = new T.MeshStandardMaterial({
    color: pal.glove,
    roughness: isTeacher ? 0.56 : 0.48,
    metalness: isTeacher ? 0.02 : 0.16,
  });

  // -------------------------------------------------------------------------
  // HIPS (required pivot at y = 1.68)
  // -------------------------------------------------------------------------
  const hips = new T.Group();
  hips.name = "hips";
  hips.position.set(0, 1.68, 0);
  root.add(hips);

  // Sculpted pelvis
  const pelvisGeo = lathe([
    [0.01, -0.22],
    [0.24, -0.18],
    [0.33, -0.05],
    [0.34, 0.12],
    [0.29, 0.24],
    [0.01, 0.26],
  ], 22);
  addMesh(hips, pelvisGeo, matPants, "pelvis", [0, 0.02, 0], null, [1.06, 1.0, 0.78]);

  // Sculpted leather/gold belt around waist
  const beltGeo = lathe([
    [0.31, -0.07],
    [0.335, -0.05],
    [0.34, 0.06],
    [0.315, 0.085],
  ], 24);
  addMesh(hips, beltGeo, isTeacher ? matLining : matBoot, "belt", [0, 0.19, 0], null, [1.06, 1.0, 0.80]);

  // Ornate belt buckle
  const buckleGeo = new T.OctahedronGeometry(0.085, 0);
  buckleGeo.scale(1.15, 0.92, 0.45);
  addMesh(hips, buckleGeo, matTrim, "beltBuckle", [0, 0.19, 0.275]);
  addMesh(hips, new T.OctahedronGeometry(0.042, 0), matAccent, "beltGem", [0, 0.19, 0.30], null, [0.9, 1.1, 0.45]);

  // Lower skirt / coat tails / robe panels hanging from hips (avoid clipping legs)
  if (isTeacher) {
    // Full layered wizard robe skirt
    const robeSkirt = lathe([
      [0.33, 0.12],
      [0.39, -0.22],
      [0.49, -0.78],
      [0.58, -1.42],
      [0.62, -1.56],
    ], 24, 0, Math.PI * 2);
    addMesh(hips, robeSkirt, matCloak, "robeSkirt", [0, 0.08, -0.02], null, [1.02, 1.0, 0.86]);

    // Front arcane stole end
    const stoleLower = makeDrapedPanelGeometry({
      topW: 0.26, botW: 0.32, height: 1.38, topZ: 0.26, botZ: 0.36, curveX: -0.06, pleats: 3, pleatAmp: 0.015, segX: 10, segY: 8,
    });
    addMesh(hips, stoleLower, matLining, "stoleLower", [0, 0.18, 0]);
    addMesh(hips, new T.BoxGeometry(0.28, 0.055, 0.03), matTrim, "stoleFringe", [0, -1.20, 0.36]);
  } else {
    // Back split coat tail / royal tabard
    const backTail = makeDrapedPanelGeometry({
      topW: isHero ? 0.66 : 0.58,
      botW: isHero ? 0.96 : 0.82,
      height: isHero ? 1.12 : 0.86,
      topZ: -0.22,
      botZ: -0.44,
      curveX: 0.18,
      pleats: 4,
      pleatAmp: 0.032,
      scallop: isHero ? 0.06 : 0.02,
    });
    addMesh(hips, backTail, matCloak, "backCoatTail", [0, 0.14, 0]);

    // Twin side tassets framing the thighs
    for (const side of [-1, 1]) {
      const tasset = makeDrapedPanelGeometry({
        topW: 0.24,
        botW: 0.34,
        height: isHero ? 0.88 : 0.62,
        topZ: 0.06,
        botZ: -0.04,
        curveX: 0.08,
        pleats: 2,
        pleatAmp: 0.018,
        segX: 8,
        segY: 8,
      });
      addMesh(hips, tasset, matCloak, side < 0 ? "tassetL" : "tassetR", [side * 0.29, 0.15, 0], [0, side * -Math.PI * 0.42, side * 0.12]);
      // Gold edge strip
      addMesh(hips, strand([[0, 0.14, 0.16], [side * 0.08, -0.35, 0.18], [side * 0.12, isHero ? -0.72 : -0.46, 0.15]], 0.014, 0.01, 8, 5), matTrim, null, [side * 0.22, 0, 0]);
    }
  }

  // -------------------------------------------------------------------------
  // LEGS (legL negative X, legR positive X; knee -0.80; ankle -0.78)
  // -------------------------------------------------------------------------
  for (const side of [-1, 1]) {
    const suffix = side < 0 ? "L" : "R";
    const leg = new T.Group();
    leg.name = "leg" + suffix;
    leg.position.set(side * 0.195, 0, 0);
    hips.add(leg);

    // Sculpted thigh
    const thighGeo = lathe([
      [0.01, -0.82],
      [0.112, -0.78],
      [0.132, -0.55],
      [0.158, -0.25],
      [0.165, -0.04],
      [0.12, 0.08],
      [0.01, 0.10],
    ], 18);
    addMesh(leg, thighGeo, matPants, "thigh" + suffix, [0, 0, 0], null, [1.0, 1.0, 0.94]);

    // Optional thigh strap (hero / rival)
    if (!isTeacher) {
      const strapGeo = new T.TorusGeometry(0.145, 0.016, 8, 18);
      addMesh(leg, strapGeo, matBoot, "thighStrap" + suffix, [0, -0.42, 0], [Math.PI / 2, 0, 0]);
      addMesh(leg, new T.BoxGeometry(0.036, 0.042, 0.03), matTrim, "thighBuckle" + suffix, [side * 0.142, -0.42, 0.04]);
    }

    // KNEE (0.80 below hip)
    const knee = new T.Group();
    knee.name = "knee" + suffix;
    knee.position.set(0, -0.80, 0);
    leg.add(knee);

    // Sculpted knee joint / guard
    const kneeCapGeo = new T.SphereGeometry(0.115, 14, 12);
    kneeCapGeo.scale(0.95, 1.08, 0.92);
    addMesh(knee, kneeCapGeo, isTeacher ? matPants : matBoot, "kneeCap" + suffix, [0, 0, 0.01]);
    if (!isTeacher) {
      const guardGeo = new T.SphereGeometry(0.095, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.58);
      addMesh(knee, guardGeo, matTrim, "kneeTrim" + suffix, [0, 0.02, 0.06], [Math.PI * 0.42, 0, 0], [0.95, 1.1, 0.55]);
    }

    // Sculpted calf / boot shaft
    const calfGeo = lathe([
      [0.088, -0.78],
      [0.105, -0.58],
      [0.132, -0.32],
      [0.130, -0.14],
      [0.116, -0.02],
    ], 18);
    addMesh(knee, calfGeo, isTeacher ? matPants : matBoot, "calf" + suffix, [0, 0, -0.01], null, [0.98, 1.0, 1.04]);

    // Boot cuff flare
    if (!isTeacher) {
      const cuffGeo = lathe([
        [0.125, -0.16],
        [0.148, -0.06],
        [0.156, 0.04],
        [0.142, 0.08],
      ], 18);
      addMesh(knee, cuffGeo, isRival ? matSecondary : matSecondary, "bootCuff" + suffix, [0, -0.06, 0]);
      addMesh(knee, new T.TorusGeometry(0.148, 0.014, 8, 20), matTrim, "bootTrim" + suffix, [0, 0.00, 0], [Math.PI / 2, 0, 0]);
    }

    // ANKLE (0.78 below knee -> world y = 0.10)
    const ankle = new T.Group();
    ankle.name = "ankle" + suffix;
    ankle.position.set(0, -0.78, 0);
    knee.add(ankle);

    // Sculpted boot foot with flat sole resting at world y = 0.0
    const footGeo = makeBootFootGeometry(0.31, -0.10, isTeacher ? 0.12 : 0.128);
    addMesh(ankle, footGeo, matBoot, "foot" + suffix, [0, 0, 0]);

    // Toe cap accent
    const toeCapGeo = new T.SphereGeometry(0.095, 12, 8);
    toeCapGeo.scale(1.06, 0.56, 1.15);
    addMesh(ankle, toeCapGeo, isTeacher ? matBoot : matSecondary, "toeCap" + suffix, [0, -0.015, 0.21]);

    // Ankle strap
    const ankleStrap = new T.TorusGeometry(0.098, 0.014, 6, 16);
    addMesh(ankle, ankleStrap, matTrim, "ankleStrap" + suffix, [0, 0.04, 0.02], [Math.PI / 2 - 0.12, 0, 0]);
  }

  // -------------------------------------------------------------------------
  // CHEST (required pivot child of hips at local y = 0, world y = 1.68)
  // -------------------------------------------------------------------------
  const chest = new T.Group();
  chest.name = "chest";
  chest.position.set(0, 0, 0);
  hips.add(chest);

  // Tapered athletic/regal torso
  const torsoGeo = lathe([
    [0.29, 0.18],
    [0.275, 0.42],
    [0.31, 0.72],
    [0.385, 1.05],
    [0.42, 1.28],
    [0.36, 1.42],
    [0.16, 1.50],
    [0.01, 1.52],
  ], 24);
  addMesh(chest, torsoGeo, matPrimary, "torso", [0, 0, 0], null, [1.08, 1.0, 0.74]);

  // Subtle sculpted chest plate / vest overlay
  if (isHero) {
    const vestGeo = lathe([
      [0.30, 0.56],
      [0.36, 0.85],
      [0.41, 1.18],
      [0.37, 1.38],
      [0.18, 1.46],
    ], 20, -Math.PI * 0.42, Math.PI * 0.84);
    addMesh(chest, vestGeo, matSecondary, "heroChestOverlay", [0, 0.02, 0.03], [0, Math.PI / 2, 0], [0.76, 1.0, 1.08]);

    // Gold embroidered V-chevrons across front tunic
    for (let i = 0; i < 3; i++) {
      const yOff = 0.78 + i * 0.22;
      const w = 0.18 + i * 0.06;
      const chev = strand([[-w, yOff + 0.09, 0.26], [0, yOff - 0.04, 0.305 + i * 0.008], [w, yOff + 0.09, 0.26]], 0.012, 0.012, 10, 6);
      addMesh(chest, chev, matTrim, "heroChevron" + i);
    }

    // Center royal sapphire brooch
    addMesh(chest, new T.OctahedronGeometry(0.062, 0), matMetal, "heroBroochFrame", [0, 1.29, 0.31], null, [0.95, 1.25, 0.42]);
    addMesh(chest, new T.OctahedronGeometry(0.038, 0), matAccent, "heroBroochGem", [0, 1.29, 0.335], null, [0.85, 1.2, 0.45]);
  } else if (isRival) {
    // Crisp ivory dress shirt V at throat + cravat
    const cravatGeo = new T.ConeGeometry(0.11, 0.42, 10);
    cravatGeo.scale(1.1, 1.0, 0.42);
    addMesh(chest, cravatGeo, matLining, "rivalCravat", [0, 1.24, 0.29], [Math.PI, 0, 0]);
    addMesh(chest, new T.OctahedronGeometry(0.048, 0), matTrim, "rivalPin", [0, 1.32, 0.325], null, [1, 1, 0.45]);

    // Double-breasted gold academy buttons
    for (const sx of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        addMesh(chest, new T.SphereGeometry(0.024, 8, 8), matMetal, null, [sx * 0.115, 0.56 + i * 0.19, 0.292 - i * 0.002], null, [1, 1, 0.65]);
      }
      // Diagonal jacket lapel
      const lapel = strand([[sx * 0.04, 0.62, 0.29], [sx * 0.14, 1.02, 0.31], [sx * 0.19, 1.39, 0.23]], 0.015, 0.013, 10, 5);
      addMesh(chest, lapel, matTrim, "rivalLapel" + (sx < 0 ? "L" : "R"));
    }

    // Gold sash across chest
    const sash = strand([[-0.34, 1.38, 0.18], [-0.08, 0.92, 0.32], [0.24, 0.36, 0.24], [0.30, 0.26, -0.05]], 0.048, 0.042, 16, 8);
    addMesh(chest, sash, matTrim, "rivalSash");
  } else {
    // Wizard upper teal & gold arcane stole
    for (const sx of [-1, 1]) {
      const stole = strand([
        [sx * 0.18, 1.44, 0.10],
        [sx * 0.16, 1.15, 0.285],
        [sx * 0.12, 0.72, 0.295],
        [sx * 0.10, 0.22, 0.265],
      ], 0.068, 0.062, 14, 8);
      addMesh(chest, stole, matLining, "wizardStole" + (sx < 0 ? "L" : "R"), null, null, [1.0, 1.0, 0.42]);
      const stoleTrim = strand([
        [sx * 0.18, 1.44, 0.12],
        [sx * 0.16, 1.15, 0.305],
        [sx * 0.12, 0.72, 0.315],
        [sx * 0.10, 0.22, 0.285],
      ], 0.014, 0.014, 14, 5);
      addMesh(chest, stoleTrim, matTrim, null);
    }
    // Arcane bronze medallion
    addMesh(chest, new T.TorusGeometry(0.095, 0.016, 8, 20), matTrim, "wizardMedallionRing", [0, 1.16, 0.31]);
    addMesh(chest, new T.OctahedronGeometry(0.052, 0), matAccent, "wizardMedallionGem", [0, 1.16, 0.315], null, [1, 1, 0.45]);
  }

  // Sculpted high collar framing the neck
  const collarGeo = lathe([
    [0.19, 1.42],
    [0.245, 1.54],
    [0.265, 1.66],
    [0.25, 1.68],
  ], 20, -Math.PI * 0.72, Math.PI * 1.44);
  addMesh(chest, collarGeo, isTeacher ? matLining : matSecondary, "collar", [0, -0.02, -0.02], [0, Math.PI, 0]);
  addMesh(chest, strand([[-0.22, 1.56, 0.06], [0, 1.63, -0.26], [0.22, 1.56, 0.06]], 0.014, 0.014, 16, 5), matTrim, "collarTrim");

  // Smooth sculpted neck (connects torso to head at local y = 2.04)
  const neckGeo = lathe([
    [0.145, 1.42],
    [0.122, 1.65],
    [0.118, 1.88],
    [0.132, 2.02],
  ], 18);
  addMesh(chest, neckGeo, matSkin, "neck");

  // Cloak / Capelet / Wizard Mantle
  if (isHero) {
    // Full flowing embroidered midnight prince cloak
    const cloak = makeDrapedPanelGeometry({
      topW: 0.94,
      botW: 1.68,
      height: 2.68,
      topZ: -0.14,
      botZ: -0.58,
      curveX: 0.34,
      pleats: 7,
      pleatAmp: 0.062,
      segX: 22,
      segY: 16,
      scallop: 0.08,
    });
    addMesh(chest, cloak, matCloak, "heroCloak", [0, 1.42, 0]);

    // Shoulder mantle / royal cape wrap
    const mantle = makeDrapedPanelGeometry({
      topW: 0.72,
      botW: 1.24,
      height: 0.52,
      topZ: -0.04,
      botZ: -0.28,
      curveX: 0.38,
      pleats: 5,
      pleatAmp: 0.028,
      segX: 16,
      segY: 8,
    });
    addMesh(chest, mantle, matSecondary, "heroMantle", [0, 1.48, 0]);

    // Ornate cloak clasp chain across upper chest
    const chain = strand([[-0.26, 1.36, 0.22], [0, 1.24, 0.33], [0.26, 1.36, 0.22]], 0.013, 0.013, 14, 6);
    addMesh(chest, chain, matTrim, "cloakChain");
  } else if (isRival) {
    // Stylish asymmetric red-gold duelist shoulder capelet
    const capelet = makeDrapedPanelGeometry({
      topW: 0.80,
      botW: 1.22,
      height: 1.56,
      topZ: -0.14,
      botZ: -0.48,
      curveX: 0.30,
      pleats: 5,
      pleatAmp: 0.046,
      segX: 16,
      segY: 12,
    });
    addMesh(chest, capelet, matCloak, "rivalCape", [-0.12, 1.44, 0], [0, -0.22, 0.08]);

    // Gold braided aiguillette cord
    const cord = strand([[-0.38, 1.40, 0.14], [-0.18, 1.12, 0.30], [0.06, 1.28, 0.30]], 0.016, 0.012, 12, 6);
    addMesh(chest, cord, matMetal, "rivalCord");
  } else {
    // Draped ivory wizard shoulder mantle with sage-gold border
    const wizMantle = makeDrapedPanelGeometry({
      topW: 0.92,
      botW: 1.44,
      height: 0.84,
      topZ: -0.06,
      botZ: -0.34,
      curveX: 0.34,
      pleats: 6,
      pleatAmp: 0.04,
      segX: 18,
      segY: 10,
      scallop: 0.04,
    });
    addMesh(chest, wizMantle, matCloak, "wizardMantle", [0, 1.46, 0]);
  }

  // -------------------------------------------------------------------------
  // ARMS (required pivots armL, armR children of chest at y = 1.33;
  //       elbowL, elbowR children of arm at y = -0.78)
  // -------------------------------------------------------------------------
  for (const side of [-1, 1]) {
    const suffix = side < 0 ? "L" : "R";
    const arm = new T.Group();
    arm.name = "arm" + suffix;
    arm.position.set(side * 0.46, 1.33, 0);
    chest.add(arm);

    // Sculpted pauldron / shoulder pad
    const pauldronGeo = makePauldronGeometry(isTeacher ? 0.21 : 0.23);
    addMesh(
      arm,
      pauldronGeo,
      isRival ? matTrim : isHero ? matSecondary : matLining,
      "pauldron" + suffix,
      [side * 0.02, 0.05, 0],
      [0, side > 0 ? -Math.PI * 0.06 : Math.PI * 0.94, side * -0.26]
    );
    if (!isTeacher) {
      addMesh(arm, new T.TorusGeometry(0.165, 0.015, 6, 18, Math.PI * 1.1), matTrim, null, [side * 0.03, 0.01, 0], [0, Math.PI / 2, side * -0.3]);
    }

    // Upper arm / sleeve (hangs straight down along -Y so rotation.x = -1.5 lifts forward)
    const upperArmGeo = lathe([
      [0.095, -0.78],
      [0.108, -0.52],
      [0.125, -0.24],
      [0.132, -0.04],
      [0.08, 0.06],
      [0.01, 0.08],
    ], 16);
    addMesh(arm, upperArmGeo, matPrimary, "upperArm" + suffix, [0, 0, 0]);

    // ELBOW (0.78 below shoulder)
    const elbow = new T.Group();
    elbow.name = "elbow" + suffix;
    elbow.position.set(0, -0.78, 0);
    arm.add(elbow);

    // Forearm / bracer / flared wizard sleeve
    if (isTeacher) {
      const sleeveGeo = lathe([
        [0.185, -0.56],
        [0.16, -0.36],
        [0.122, -0.14],
        [0.096, 0.02],
      ], 18);
      addMesh(elbow, sleeveGeo, matCloak, "sleeve" + suffix, [0, 0, -0.02]);
      addMesh(elbow, new T.TorusGeometry(0.18, 0.015, 6, 20), matTrim, "sleeveTrim" + suffix, [0, -0.54, -0.02], [Math.PI / 2, 0, 0]);
      // Inner wrist
      const wristGeo = lathe([[0.068, -0.60], [0.078, -0.40], [0.085, -0.18]], 12);
      addMesh(elbow, wristGeo, matSkin, "wrist" + suffix, [0, 0, 0]);
    } else {
      const forearmGeo = lathe([
        [0.074, -0.58],
        [0.092, -0.38],
        [0.108, -0.15],
        [0.098, 0.02],
      ], 16);
      addMesh(elbow, forearmGeo, isHero ? matSecondary : matGlove, "forearm" + suffix, [0, 0, 0]);
      // Ornate cuff ring
      const cuffGeo = lathe([
        [0.098, -0.18],
        [0.118, -0.08],
        [0.112, 0.00],
      ], 16);
      addMesh(elbow, cuffGeo, isRival ? matLining : matTrim, "cuff" + suffix, [0, -0.36, 0]);
      addMesh(elbow, new T.TorusGeometry(0.104, 0.012, 6, 16), matMetal, null, [0, -0.10, 0], [Math.PI / 2, 0, 0]);
    }

    // Sculpted non-blocky hand
    const hand = makeSculptedHand(matGlove, side);
    hand.name = "hand" + suffix;
    hand.position.set(0, -0.56, 0);
    elbow.add(hand);
  }

  // -------------------------------------------------------------------------
  // HEAD (required pivot child of chest at y = 2.04 -> world y = 3.72)
  // Eyes MUST sit at world y = 3.85 -> local y = 0.13 inside head!
  // Top MUST reach y = 4.55 -> local y = 0.83 inside head!
  // -------------------------------------------------------------------------
  const head = new T.Group();
  head.name = "head";
  head.position.set(0, 2.04, 0);
  chest.add(head);

  // Sculpted stylized face & cranium
  addMesh(head, makeHeadGeometry(), matSkin, "faceBase", [0, 0.14, 0]);

  // Subtle sculpted nose
  const noseGeo = new T.ConeGeometry(0.032, 0.098, 8);
  noseGeo.scale(0.82, 1.0, 1.15);
  addMesh(head, noseGeo, matSkin, "nose", [0, 0.058, 0.285], [0.28, 0, 0]);

  // Ears
  for (const side of [-1, 1]) {
    const earGeo = new T.SphereGeometry(0.055, 10, 8);
    earGeo.scale(0.38, 1.25, 0.72);
    addMesh(head, earGeo, matSkin, side < 0 ? "earL" : "earR", [side * 0.282, 0.11, -0.02], [0, side * 0.28, side * -0.18]);
  }

  // Expressive Eyes — named EXACTLY eyeL, eyeR at world y = 3.85 (local y = 0.13)
  const eyeTex = makeEyeTexture({
    irisTop: pal.eyeTop,
    irisMid: pal.eyeMid,
    irisGlow: pal.eyeGlow,
  });
  const matEye = new T.MeshStandardMaterial({
    color: eyeTex ? 0xffffff : pal.accent,
    map: eyeTex || null,
    roughness: 0.14,
    metalness: 0.06,
    emissive: isHero ? 0x162b6b : isRival ? 0x3b1a04 : 0x1a3040,
    emissiveIntensity: 0.28,
  });

  for (const side of [-1, 1]) {
    const suffix = side < 0 ? "L" : "R";
    const eyeGeo = new T.SphereGeometry(0.062, 16, 14);
    // Orient sphere so texture front faces +Z directly
    eyeGeo.rotateY(-Math.PI / 2);
    eyeGeo.scale(1.06, 0.94, 0.54);
    const eye = new T.Mesh(eyeGeo, matEye);
    eye.name = "eye" + suffix;
    eye.position.set(side * 0.104, 0.13, 0.244); // world y = 3.72 + 0.13 = 3.85 EXACT
    eye.rotation.y = side * 0.18;
    head.add(eye);

    // Sculpted upper eyelash arc
    const lash = strand([
      [side * -0.064, 0.028, 0.008],
      [0, 0.056, 0.032],
      [side * 0.068, 0.026, 0.006],
    ], 0.011, 0.006, 8, 5);
    addMesh(head, lash, matHair, "lash" + suffix, [side * 0.104, 0.13, 0.244], [0, side * 0.18, 0]);

    // Expressive eyebrow
    const browTilt = isRival ? -0.22 : isTeacher ? 0.12 : -0.08;
    const brow = strand([
      [side * -0.055, isRival ? -0.015 : 0.0, 0.0],
      [side * 0.008, 0.018, 0.018],
      [side * 0.072, isRival ? 0.014 : -0.008, -0.006],
    ], isTeacher ? 0.018 : 0.012, isTeacher ? 0.011 : 0.007, 8, 5);
    addMesh(head, brow, matHair, "brow" + suffix, [side * 0.106, 0.215, 0.246], [0, side * 0.18, side * browTilt]);
  }

  // Expressive Mouth — named EXACTLY mouth
  const mouthTex = makeMouthTexture(pal.lip, "#4c1a1f");
  const matMouth = new T.MeshStandardMaterial({
    color: mouthTex ? 0xffffff : pal.lip,
    map: mouthTex || null,
    transparent: !!mouthTex,
    roughness: 0.45,
    metalness: 0.05,
  });
  const mouthGeo = new T.PlaneGeometry(0.115, 0.056, 4, 2);
  // Gently curve mouth across the face
  const mp = mouthGeo.attributes.position;
  for (let i = 0; i < mp.count; i++) {
    const mx = mp.getX(i);
    mp.setZ(i, -mx * mx * 2.8);
  }
  mouthGeo.computeVertexNormals();
  const mouth = new T.Mesh(mouthGeo, matMouth);
  mouth.name = "mouth";
  mouth.position.set(0, -0.045, 0.264);
  head.add(mouth);

  // -------------------------------------------------------------------------
  // Role-Specific Hair, Hood, Beard, and Headwear (top capped EXACTLY at y = 4.55)
  // In head local space: 4.55 - 3.72 = 0.83
  // -------------------------------------------------------------------------
  if (isHero) {
    // Rich dark swept-back prince hair framing the visible face & glowing eyes
    const hairCap = new T.SphereGeometry(0.305, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.60);
    hairCap.scale(1.02, 1.12, 1.06);
    addMesh(head, hairCap, matHair, "heroHairCrown", [0, 0.16, -0.025], [-0.14, 0, 0]);

    // Swept parted bangs (leave both eyes clearly visible and striking!)
    const locks = [
      [[-0.02, 0.44, 0.16], [-0.11, 0.34, 0.28], [-0.21, 0.14, 0.26]],
      [[0.02, 0.44, 0.16], [0.12, 0.34, 0.28], [0.22, 0.13, 0.26]],
      [[-0.14, 0.40, 0.14], [-0.25, 0.22, 0.20], [-0.27, -0.04, 0.16]],
      [[0.14, 0.40, 0.14], [0.25, 0.22, 0.20], [0.27, -0.04, 0.16]],
      [[-0.08, 0.44, 0.18], [-0.04, 0.30, 0.30], [-0.09, 0.21, 0.29]],
      [[0.08, 0.44, 0.18], [0.17, 0.28, 0.29], [0.20, 0.19, 0.27]],
      // Back hair cascade
      [[0, 0.38, -0.22], [0, 0.10, -0.31], [0, -0.18, -0.28]],
      [[-0.16, 0.34, -0.20], [-0.20, 0.06, -0.28], [-0.16, -0.20, -0.24]],
      [[0.16, 0.34, -0.20], [0.20, 0.06, -0.28], [0.16, -0.20, -0.24]],
    ];
    locks.forEach((pts, i) => {
      addMesh(head, strand(pts, 0.065, 0.018, 12, 7), matHair, "heroLock" + i);
    });

    // Ornate midnight prince hood — swept gracefully back so face & eyes are fully visible!
    const hoodGeo = new T.SphereGeometry(0.41, 24, 18, 0, Math.PI * 1.48, 0, Math.PI * 0.68);
    hoodGeo.scale(1.04, 1.12, 1.24);
    addMesh(head, hoodGeo, matCloak, "heroHood", [0, 0.22, -0.10], [0.18, -Math.PI * 0.24, 0]);

    // Embroidered gold-silver rim framing the hood opening
    const hoodRim = strand([
      [-0.32, -0.14, 0.12],
      [-0.37, 0.22, 0.16],
      [-0.20, 0.56, 0.14],
      [0, 0.64, 0.10],
      [0.20, 0.56, 0.14],
      [0.37, 0.22, 0.16],
      [0.32, -0.14, 0.12],
    ], 0.022, 0.022, 20, 7);
    addMesh(head, hoodRim, matTrim, "heroHoodRim");

    // Subtle royal hood tip reaching cleanly up to world y = 4.55 (local y ≈ 0.83)
    const hoodTip = new T.ConeGeometry(0.18, 0.42, 12);
    hoodTip.scale(0.85, 1.0, 1.15);
    addMesh(head, hoodTip, matCloak, "heroHoodPeak", [0, 0.64, -0.26], [-0.52, 0, 0]);
  } else if (isRival) {
    // Dynamic spiky swept-back duelist hair
    const hairBase = new T.SphereGeometry(0.302, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.58);
    hairBase.scale(1.02, 1.12, 1.08);
    addMesh(head, hairBase, matHair, "rivalHairCrown", [0, 0.17, -0.02], [-0.15, 0, 0]);

    const spikes = [
      [[0, 0.46, 0.12], [0.05, 0.64, 0.02], [0.08, 0.78, -0.16]],
      [[-0.12, 0.44, 0.14], [-0.22, 0.56, -0.04], [-0.24, 0.64, -0.28]],
      [[0.12, 0.44, 0.14], [0.24, 0.58, -0.04], [0.28, 0.66, -0.26]],
      [[-0.08, 0.46, 0.18], [-0.18, 0.34, 0.28], [-0.24, 0.14, 0.24]],
      [[0.08, 0.46, 0.18], [0.20, 0.34, 0.27], [0.25, 0.16, 0.22]],
      [[0, 0.36, -0.24], [0, 0.18, -0.38], [0, -0.06, -0.44]],
      [[-0.18, 0.32, -0.20], [-0.28, 0.12, -0.34], [-0.26, -0.08, -0.34]],
      [[0.18, 0.32, -0.20], [0.28, 0.12, -0.34], [0.26, -0.08, -0.34]],
    ];
    spikes.forEach((pts, i) => {
      addMesh(head, strand(pts, 0.072, 0.012, 10, 6), matHair, "rivalSpike" + i);
    });

    // Gold academy hair circlet / crest band
    const band = new T.TorusGeometry(0.285, 0.016, 8, 22, Math.PI * 1.15);
    addMesh(head, band, matTrim, "rivalHeadband", [0, 0.32, 0.02], [Math.PI / 2 - 0.16, 0, -Math.PI * 0.08]);
  } else {
    // Ivory Elderly Bearded Wizard: long flowing silver hair, beard, mustache, pointed hat
    const hairCrown = new T.SphereGeometry(0.30, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.56);
    hairCrown.scale(1.02, 1.08, 1.06);
    addMesh(head, hairCrown, matHair, "wizardHairCrown", [0, 0.16, -0.02]);

    // Flowing silver side & back hair
    const wizHair = [
      [[-0.24, 0.22, 0.06], [-0.30, -0.08, 0.02], [-0.26, -0.42, -0.02]],
      [[0.24, 0.22, 0.06], [0.30, -0.08, 0.02], [0.26, -0.42, -0.02]],
      [[0, 0.26, -0.24], [0, -0.10, -0.32], [0, -0.52, -0.28]],
      [[-0.16, 0.22, -0.22], [-0.20, -0.12, -0.29], [-0.16, -0.48, -0.24]],
      [[0.16, 0.22, -0.22], [0.20, -0.12, -0.29], [0.16, -0.48, -0.24]],
    ];
    wizHair.forEach((pts, i) => {
      addMesh(head, strand(pts, 0.075, 0.032, 10, 7), matHair, "wizardHair" + i);
    });

    // Sculpted mustache
    for (const side of [-1, 1]) {
      const stache = strand([
        [0, -0.005, 0.288],
        [side * 0.085, -0.032, 0.275],
        [side * 0.145, -0.11, 0.235],
      ], 0.032, 0.012, 8, 6);
      addMesh(head, stache, matHair, "mustache" + (side < 0 ? "L" : "R"));
    }

    // Long flowing multi-layered wizard beard
    const beardCore = strand([
      [0, -0.14, 0.22],
      [0, -0.42, 0.28],
      [0, -0.78, 0.26],
      [0, -1.04, 0.18],
    ], 0.135, 0.026, 12, 8);
    addMesh(head, beardCore, matHair, "wizardBeardCore");
    for (const side of [-1, 1]) {
      const beardSide = strand([
        [side * 0.11, -0.10, 0.19],
        [side * 0.12, -0.36, 0.23],
        [side * 0.06, -0.68, 0.22],
        [side * 0.02, -0.92, 0.16],
      ], 0.088, 0.02, 10, 7);
      addMesh(head, beardSide, matHair, "wizardBeardSide" + (side < 0 ? "L" : "R"));
    }
    // Gold beard clasp ring
    addMesh(head, new T.TorusGeometry(0.066, 0.014, 6, 14), matTrim, "beardClasp", [0, -0.66, 0.26], [Math.PI / 2 - 0.12, 0, 0]);

    // Iconic Ivory Pointed Wizard Hat — wide brim, gentle arcane curve peaking at world y = 4.55 (local y = 0.83)
    const brimGeo = lathe([
      [0.29, 0.0],
      [0.44, -0.02],
      [0.58, -0.05],
      [0.62, -0.07],
      [0.58, -0.085],
    ], 26);
    addMesh(head, brimGeo, matPrimary, "wizardHatBrim", [0, 0.36, -0.01], [-0.08, 0, 0]);
    addMesh(head, new T.TorusGeometry(0.325, 0.032, 8, 24), matLining, "wizardHatBand", [0, 0.37, -0.01], [Math.PI / 2 - 0.08, 0, 0]);
    addMesh(head, new T.TorusGeometry(0.342, 0.012, 6, 24), matTrim, "wizardHatTrim", [0, 0.35, -0.01], [Math.PI / 2 - 0.08, 0, 0]);

    // Gently curved spire peaking cleanly at local y = 0.83 (world y = 4.55)
    const spire = strand([
      [0, 0.36, -0.01],
      [0, 0.56, -0.05],
      [0.02, 0.72, -0.14],
      [0.04, 0.825, -0.26],
    ], 0.28, 0.022, 12, 14);
    addMesh(head, spire, matPrimary, "wizardHatSpire");
  }

  // Final safeguard: ensure cast/receive shadow flags are cleanly set on all meshes
  root.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });

  return root;
}
