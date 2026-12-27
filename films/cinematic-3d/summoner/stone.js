import * as T from "three";

// Deterministic vertex noise for organic, non-blocky sculpted rock forms.
function n3(x, y, z, seed) {
  const s = seed * 1.371;
  return (
    Math.sin(x * 2.13 + y * 1.71 + s) *
      Math.cos(z * 1.97 - x * 1.13 + s * 0.7) *
      0.55 +
    Math.sin(y * 3.41 - z * 2.63 + s * 1.3) *
      Math.cos(x * 2.89 + z * 1.47 - s * 0.5) *
      0.3 +
    Math.sin(z * 5.17 + x * 4.23 - y * 3.11 + s * 2.1) * 0.15
  );
}

function sculpt(geo, seed = 1, amp = 0.12, freq = 1.0, options = {}) {
  const pos = geo.attributes.position;
  const v = new T.Vector3();
  const { sx = 1, sy = 1, sz = 1, taperY = 0, flatBottom = false, floorY = null } = options;

  let minY = Infinity;
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const d = n3(v.x * freq, v.y * freq, v.z * freq, seed);
    const radial = 1 + d * amp;
    const t = taperY ? 1 + v.y * taperY : 1;
    v.x *= sx * radial * t;
    v.y *= sy * (1 + d * amp * 0.75);
    v.z *= sz * radial * t;
    if (v.y < minY) minY = v.y;
    pos.setXYZ(i, v.x, v.y, v.z);
  }

  if (flatBottom) {
    const cut = minY + 0.08;
    for (let i = 0; i < pos.count; i++) {
      let y = pos.getY(i);
      if (y < cut) y = minY;
      pos.setY(i, y);
    }
  }

  if (floorY !== null) {
    let curMin = Infinity;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      if (y < curMin) curMin = y;
    }
    const shift = floorY - curMin;
    for (let i = 0; i < pos.count; i++) {
      pos.setY(i, pos.getY(i) + shift);
    }
  }

  geo.computeVertexNormals();
  return geo;
}

function makeMesh(geo, mat, parent, opts = {}) {
  const m = new T.Mesh(geo, mat);
  if (opts.pos) m.position.set(opts.pos[0], opts.pos[1], opts.pos[2]);
  if (opts.rot) m.rotation.set(opts.rot[0], opts.rot[1], opts.rot[2]);
  if (opts.scale) m.scale.set(opts.scale[0], opts.scale[1], opts.scale[2]);
  if (opts.name) m.name = opts.name;
  const shadow = opts.shadow !== false;
  m.castShadow = shadow;
  m.receiveShadow = shadow;
  parent.add(m);
  return m;
}

function rockPlate(w, h, d, seed, amp = 0.16, taperY = 0) {
  const g = new T.IcosahedronGeometry(1, 2);
  return sculpt(g, seed, amp, 1.35, {
    sx: w * 0.5,
    sy: h * 0.5,
    sz: d * 0.5,
    taperY,
  });
}

function spireGeo(r, h, seed, amp = 0.22) {
  const g = new T.ConeGeometry(r, h, 7, 3);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const f = 1 + n3(x * 2.1, y * 1.4, z * 2.1, seed) * amp;
    const tipPinch = y > 0 ? 1 - (y / (h * 0.5)) * 0.25 : 1;
    pos.setXYZ(i, x * f * tipPinch, y + n3(x, y, z, seed + 9) * 0.04, z * f * 0.72 * tipPinch);
  }
  g.computeVertexNormals();
  return g;
}

function runeStrip(points, radius = 0.022) {
  const curve = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(p[0], p[1], p[2])));
  return new T.TubeGeometry(curve, 14, radius, 6, false);
}

export function giant() {
  const root = new T.Group();
  root.name = "stone_giant";

  // Palette: layered grey stone, deep obsidian core, glowing cyan runes, antique gold trim.
  const stoneCore = new T.MeshStandardMaterial({
    color: 0x20262e,
    roughness: 0.94,
    metalness: 0.08,
    flatShading: true,
  });
  const stoneDark = new T.MeshStandardMaterial({
    color: 0x3f464f,
    roughness: 0.9,
    metalness: 0.06,
    flatShading: true,
  });
  const stoneMid = new T.MeshStandardMaterial({
    color: 0x626a74,
    roughness: 0.84,
    metalness: 0.08,
    flatShading: true,
  });
  const stoneLight = new T.MeshStandardMaterial({
    color: 0x89929c,
    roughness: 0.76,
    metalness: 0.1,
    flatShading: true,
  });
  const runeCyan = new T.MeshStandardMaterial({
    color: 0x64f7ff,
    emissive: 0x18e0ff,
    emissiveIntensity: 2.35,
    roughness: 0.2,
    metalness: 0.05,
  });
  const gold = new T.MeshStandardMaterial({
    color: 0xd8a845,
    roughness: 0.28,
    metalness: 0.86,
  });

  // ---------------------------------------------------------------------------
  // PELVIS / HIPS (root, y ~ 1.45 .. 1.90)
  // ---------------------------------------------------------------------------
  makeMesh(rockPlate(1.22, 0.54, 0.82, 11, 0.15, -0.18), stoneCore, root, {
    pos: [0, 1.66, -0.02],
  });
  makeMesh(rockPlate(0.62, 0.56, 0.44, 12, 0.14, -0.25), stoneMid, root, {
    pos: [0, 1.54, 0.34],
    rot: [0.14, 0, 0],
  });
  makeMesh(rockPlate(0.66, 0.46, 0.52, 13, 0.16, -0.15), stoneDark, root, {
    pos: [0, 1.62, -0.34],
    rot: [-0.2, 0, 0],
  });
  // Hip tassets (layered grey armor skirts)
  for (const side of [-1, 1]) {
    makeMesh(rockPlate(0.56, 0.62, 0.66, 20 + side, 0.17, -0.22), stoneLight, root, {
      pos: [side * 0.64, 1.58, 0.04],
      rot: [0.06, side * 0.18, -side * 0.26],
    });
    makeMesh(
      new T.TorusGeometry(0.11, 0.026, 6, 12),
      gold,
      root,
      { pos: [side * 0.56, 1.76, 0.34], rot: [0, side * 0.3, 0] }
    );
  }
  // Gold waist clasp & cyan pelvic runes
  makeMesh(
    sculpt(new T.OctahedronGeometry(0.18, 1), 17, 0.1, 1.8, { sx: 1.35, sy: 0.9, sz: 0.55 }),
    gold,
    root,
    { pos: [0, 1.75, 0.46] }
  );
  makeMesh(
    runeStrip(
      [
        [-0.46, 1.72, 0.36],
        [-0.22, 1.66, 0.47],
        [0, 1.56, 0.51],
        [0.22, 1.66, 0.47],
        [0.46, 1.72, 0.36],
      ],
      0.022
    ),
    runeCyan,
    root,
    { shadow: false }
  );

  // ---------------------------------------------------------------------------
  // CHEST PIVOT (exact y = 1.68)
  // ---------------------------------------------------------------------------
  const chest = new T.Group();
  chest.name = "chest";
  chest.position.set(0, 1.68, 0);
  root.add(chest);

  // Inner dark abdomen & massive upper torso core
  makeMesh(rockPlate(1.06, 0.96, 0.78, 31, 0.16, 0.28), stoneCore, chest, {
    pos: [0, 0.44, 0],
  });
  makeMesh(rockPlate(1.96, 1.18, 1.16, 32, 0.16, 0.14), stoneDark, chest, {
    pos: [0, 1.18, -0.02],
  });
  makeMesh(rockPlate(1.38, 0.56, 0.88, 33, 0.15, -0.18), stoneMid, chest, {
    pos: [0, 1.76, -0.08],
  });

  // Layered grey stone abdomen & chest armor plates
  makeMesh(rockPlate(0.68, 0.42, 0.38, 34, 0.14, 0.1), stoneMid, chest, {
    pos: [0, 0.42, 0.38],
    rot: [-0.08, 0, 0],
  });
  makeMesh(rockPlate(0.84, 0.44, 0.42, 35, 0.14, 0.12), stoneLight, chest, {
    pos: [0, 0.78, 0.44],
    rot: [-0.06, 0, 0],
  });
  // Pectoral layered plates (L / R)
  for (const side of [-1, 1]) {
    makeMesh(rockPlate(0.92, 0.74, 0.56, 40 + side, 0.16, 0.08), stoneLight, chest, {
      pos: [side * 0.5, 1.28, 0.46],
      rot: [-0.14, -side * 0.26, side * 0.12],
    });
    makeMesh(rockPlate(0.64, 0.52, 0.44, 44 + side, 0.15, -0.1), stoneMid, chest, {
      pos: [side * 0.66, 1.56, 0.26],
      rot: [-0.22, -side * 0.35, -side * 0.18],
    });
    // Side rib armor
    makeMesh(rockPlate(0.52, 0.72, 0.78, 48 + side, 0.18, 0.14), stoneMid, chest, {
      pos: [side * 0.76, 0.9, 0.04],
      rot: [0, 0, -side * 0.2],
    });
  }

  // Glowing cyan heart core & branching chest rune lines
  makeMesh(
    sculpt(new T.OctahedronGeometry(0.24, 1), 51, 0.08, 2.0, { sx: 0.85, sy: 1.3, sz: 0.65 }),
    runeCyan,
    chest,
    { pos: [0, 1.26, 0.62], shadow: false }
  );
  // Sternum gold cradle around cyan core
  makeMesh(new T.TorusGeometry(0.25, 0.036, 7, 6), gold, chest, {
    pos: [0, 1.26, 0.64],
    rot: [0, 0, Math.PI / 6],
  });
  for (const side of [-1, 1]) {
    // Upper pectoral cyan runes
    makeMesh(
      runeStrip(
        [
          [side * 0.16, 1.36, 0.69],
          [side * 0.44, 1.44, 0.69],
          [side * 0.76, 1.34, 0.5],
          [side * 0.92, 1.18, 0.22],
        ],
        0.025
      ),
      runeCyan,
      chest,
      { shadow: false }
    );
    // Lower rib cyan runes
    makeMesh(
      runeStrip(
        [
          [side * 0.14, 1.12, 0.67],
          [side * 0.38, 0.96, 0.62],
          [side * 0.62, 0.74, 0.42],
          [side * 0.46, 0.44, 0.4],
        ],
        0.02
      ),
      runeCyan,
      chest,
      { shadow: false }
    );
    // Gold collar arcs & shoulder clasps
    makeMesh(
      runeStrip(
        [
          [side * 0.2, 1.78, 0.38],
          [side * 0.54, 1.72, 0.36],
          [side * 0.86, 1.56, 0.12],
        ],
        0.036
      ),
      gold,
      chest
    );
    makeMesh(
      sculpt(new T.OctahedronGeometry(0.11, 0), 55 + side, 0.06, 1.2, { sx: 1.2, sy: 0.9, sz: 0.7 }),
      gold,
      chest,
      { pos: [side * 0.66, 1.02, 0.58] }
    );
  }
  // Vertical spine-to-sternum cyan seam
  makeMesh(
    runeStrip(
      [
        [0, 1.02, 0.64],
        [0, 0.64, 0.58],
        [0, 0.22, 0.46],
      ],
      0.024
    ),
    runeCyan,
    chest,
    { shadow: false }
  );
  // Gold collar emblem
  makeMesh(
    sculpt(new T.OctahedronGeometry(0.15, 1), 58, 0.08, 1.6, { sx: 1.4, sy: 0.8, sz: 0.6 }),
    gold,
    chest,
    { pos: [0, 1.74, 0.44] }
  );

  // Jagged back spires & layered dorsal stone plates
  const spineDefs = [
    { pos: [0, 1.98, -0.58], rot: [-0.42, 0, 0], r: 0.22, h: 1.32, mat: stoneLight, seed: 61 }, // peaks ~y=4.26+
    { pos: [0, 1.48, -0.68], rot: [-0.56, 0, 0], r: 0.24, h: 1.08, mat: stoneMid, seed: 62 },
    { pos: [0, 0.96, -0.64], rot: [-0.66, 0, 0], r: 0.2, h: 0.84, mat: stoneDark, seed: 63 },
    { pos: [0, 0.48, -0.52], rot: [-0.74, 0, 0], r: 0.16, h: 0.62, mat: stoneDark, seed: 64 },
  ];
  for (const s of spineDefs) {
    makeMesh(spireGeo(s.r, s.h, s.seed), s.mat, chest, { pos: s.pos, rot: s.rot });
  }
  for (const side of [-1, 1]) {
    // Tall sweeping shoulder-blade spires (reaching high for heroic silhouette)
    makeMesh(spireGeo(0.24, 1.24, 70 + side), stoneLight, chest, {
      pos: [side * 0.56, 1.88, -0.54],
      rot: [-0.4, -side * 0.18, -side * 0.34],
    });
    makeMesh(spireGeo(0.2, 0.96, 74 + side), stoneMid, chest, {
      pos: [side * 0.88, 1.56, -0.46],
      rot: [-0.48, -side * 0.28, -side * 0.52],
    });
    makeMesh(spireGeo(0.18, 0.78, 78 + side), stoneDark, chest, {
      pos: [side * 0.5, 1.18, -0.6],
      rot: [-0.62, -side * 0.18, -side * 0.28],
    });
    // Gold rune clasp on upper back shoulder plate
    makeMesh(new T.BoxGeometry(0.18, 0.08, 0.1), gold, chest, {
      pos: [side * 0.48, 1.52, -0.64],
      rot: [-0.3, 0, -side * 0.35],
    });
    // Glowing cyan fissure running up the back between spines
    makeMesh(
      runeStrip(
        [
          [side * 0.14, 0.36, -0.48],
          [side * 0.28, 0.92, -0.64],
          [side * 0.34, 1.48, -0.66],
          [side * 0.54, 1.88, -0.58],
        ],
        0.022
      ),
      runeCyan,
      chest,
      { shadow: false }
    );
  }
  // Neck boulder mound connecting chest to head
  makeMesh(rockPlate(0.68, 0.46, 0.62, 82, 0.16, -0.1), stoneCore, chest, {
    pos: [0, 1.96, 0.02],
  });

  // ---------------------------------------------------------------------------
  // HEAD PIVOT (on chest, exact y = 2.04 => world y = 3.72; center ~4.0, top ~4.6)
  // ---------------------------------------------------------------------------
  const head = new T.Group();
  head.name = "head";
  head.position.set(0, 2.04, 0.06);
  chest.add(head);

  // Main cranium sculpted around local y = 0.28 (world y = 4.00)
  makeMesh(rockPlate(0.68, 0.68, 0.68, 91, 0.16, 0.06), stoneCore, head, {
    pos: [0, 0.28, 0],
  });
  // Layered grey brow & cheek plates
  makeMesh(rockPlate(0.76, 0.24, 0.46, 92, 0.15, 0.04), stoneLight, head, {
    pos: [0, 0.42, 0.18],
    rot: [0.16, 0, 0],
  });
  // Heavy stone jaw / chin
  makeMesh(rockPlate(0.56, 0.32, 0.46, 93, 0.16, -0.22), stoneMid, head, {
    pos: [0, 0.06, 0.16],
    rot: [-0.08, 0, 0],
  });
  for (const side of [-1, 1]) {
    makeMesh(rockPlate(0.28, 0.38, 0.42, 95 + side, 0.15, -0.1), stoneLight, head, {
      pos: [side * 0.28, 0.22, 0.1],
      rot: [0, side * 0.26, -side * 0.1],
    });
  }
  // Jagged crown spires (central tip reaches local y = 0.88 => world y = 4.60)
  makeMesh(spireGeo(0.16, 0.56, 101, 0.18), stoneLight, head, {
    pos: [0, 0.62, -0.08],
    rot: [-0.22, 0, 0],
  });
  for (const side of [-1, 1]) {
    makeMesh(spireGeo(0.13, 0.46, 103 + side, 0.2), stoneMid, head, {
      pos: [side * 0.22, 0.56, -0.08],
      rot: [-0.28, side * 0.18, -side * 0.32],
    });
    makeMesh(spireGeo(0.1, 0.34, 107 + side, 0.2), stoneDark, head, {
      pos: [side * 0.32, 0.42, -0.18],
      rot: [-0.52, side * 0.25, -side * 0.48],
    });
  }
  // Glowing cyan eyes & forehead rune diamond
  for (const side of [-1, 1]) {
    makeMesh(
      sculpt(new T.OctahedronGeometry(0.068, 0), 110 + side, 0.05, 1.0, {
        sx: 1.55,
        sy: 0.62,
        sz: 0.7,
      }),
      runeCyan,
      head,
      { pos: [side * 0.15, 0.3, 0.31], rot: [0, 0, -side * 0.2], shadow: false }
    );
  }
  makeMesh(
    sculpt(new T.OctahedronGeometry(0.065, 0), 113, 0.04, 1.0, { sx: 0.72, sy: 1.45, sz: 0.6 }),
    runeCyan,
    head,
    { pos: [0, 0.48, 0.36], shadow: false }
  );
  // Gold brow circlet & chin inlay
  makeMesh(
    runeStrip(
      [
        [-0.3, 0.43, 0.18],
        [-0.14, 0.47, 0.34],
        [0, 0.49, 0.37],
        [0.14, 0.47, 0.34],
        [0.3, 0.43, 0.18],
      ],
      0.022
    ),
    gold,
    head
  );
  makeMesh(
    sculpt(new T.OctahedronGeometry(0.075, 0), 115, 0.05, 1.0, { sx: 1.25, sy: 0.75, sz: 0.55 }),
    gold,
    head,
    { pos: [0, 0.0, 0.34] }
  );

  // ---------------------------------------------------------------------------
  // ARMS (armL / armR on chest at exact y = 1.33, left is negative x)
  // Hang naturally down along -Y.
  // ---------------------------------------------------------------------------
  function buildArm(side) {
    const arm = new T.Group();
    arm.name = side < 0 ? "armL" : "armR";
    arm.position.set(side * 1.06, 1.33, 0);
    chest.add(arm);

    const s = side < 0 ? 120 : 140;

    // Massive layered pauldron
    makeMesh(rockPlate(0.84, 0.66, 0.86, s + 1, 0.18, -0.14), stoneLight, arm, {
      pos: [side * 0.18, 0.16, 0],
      rot: [0, 0, -side * 0.24],
    });
    makeMesh(rockPlate(0.68, 0.42, 0.72, s + 2, 0.16, -0.18), stoneMid, arm, {
      pos: [side * 0.32, -0.06, 0.02],
      rot: [0, 0, -side * 0.36],
    });
    makeMesh(spireGeo(0.14, 0.46, s + 3, 0.2), stoneLight, arm, {
      pos: [side * 0.34, 0.46, -0.08],
      rot: [-0.24, 0, -side * 0.58],
    });
    // Gold pauldron rim arc
    makeMesh(
      runeStrip(
        [
          [side * 0.04, 0.26, 0.36],
          [side * 0.36, 0.18, 0.34],
          [side * 0.52, 0.08, 0.02],
          [side * 0.36, 0.18, -0.34],
        ],
        0.028
      ),
      gold,
      arm
    );
    // Cyan shoulder rune arc
    makeMesh(
      runeStrip(
        [
          [side * 0.16, 0.34, 0.26],
          [side * 0.36, 0.22, 0.2],
          [side * 0.42, -0.02, 0.12],
        ],
        0.021
      ),
      runeCyan,
      arm,
      { shadow: false }
    );

    // Upper arm hanging naturally down
    makeMesh(rockPlate(0.54, 0.88, 0.54, s + 4, 0.16, -0.08), stoneCore, arm, {
      pos: [side * 0.18, -0.44, 0],
    });
    makeMesh(rockPlate(0.46, 0.64, 0.48, s + 5, 0.17, -0.06), stoneDark, arm, {
      pos: [side * 0.26, -0.46, 0.08],
      rot: [0, 0, -side * 0.08],
    });
    // Elbow rocky guard
    makeMesh(rockPlate(0.48, 0.38, 0.52, s + 6, 0.18, 0), stoneMid, arm, {
      pos: [side * 0.22, -0.88, -0.06],
    });

    // Heavy layered forearm gauntlet
    makeMesh(rockPlate(0.62, 0.94, 0.64, s + 7, 0.17, 0.14), stoneCore, arm, {
      pos: [side * 0.2, -1.32, 0.06],
      rot: [-0.08, 0, 0],
    });
    makeMesh(rockPlate(0.54, 0.78, 0.48, s + 8, 0.16, 0.18), stoneLight, arm, {
      pos: [side * 0.32, -1.32, 0.12],
      rot: [-0.08, 0, -side * 0.06],
    });
    // Glowing cyan forearm rune vein
    makeMesh(
      runeStrip(
        [
          [side * 0.34, -0.52, 0.22],
          [side * 0.36, -0.88, 0.18],
          [side * 0.44, -1.28, 0.26],
          [side * 0.4, -1.66, 0.28],
        ],
        0.022
      ),
      runeCyan,
      arm,
      { shadow: false }
    );
    // Gold wrist cuff band
    makeMesh(new T.TorusGeometry(0.28, 0.032, 7, 14), gold, arm, {
      pos: [side * 0.2, -1.7, 0.09],
      rot: [Math.PI / 2 - 0.08, 0, 0],
    });

    // Heavy sculpted rocky fist
    makeMesh(rockPlate(0.56, 0.5, 0.52, s + 9, 0.17, -0.1), stoneDark, arm, {
      pos: [side * 0.2, -1.96, 0.12],
    });
    makeMesh(rockPlate(0.42, 0.28, 0.26, s + 10, 0.14, 0), stoneMid, arm, {
      pos: [side * 0.24, -2.02, 0.32],
    });
    makeMesh(rockPlate(0.22, 0.28, 0.26, s + 11, 0.15, 0), stoneMid, arm, {
      pos: [side * 0.02, -1.92, 0.3],
      rot: [0, side * 0.3, side * 0.4],
    });
    // Knuckle cyan rune ember
    makeMesh(
      runeStrip(
        [
          [side * 0.12, -1.94, 0.41],
          [side * 0.26, -1.96, 0.42],
          [side * 0.38, -1.94, 0.38],
        ],
        0.018
      ),
      runeCyan,
      arm,
      { shadow: false }
    );

    return arm;
  }

  buildArm(-1);
  buildArm(1);

  // ---------------------------------------------------------------------------
  // LEGS (legL / legR on root at exact y = 1.68; kneeL / kneeR at y = -0.78)
  // Feet rest cleanly at world y = 0.0.
  // ---------------------------------------------------------------------------
  function buildLeg(side) {
    const leg = new T.Group();
    leg.name = side < 0 ? "legL" : "legR";
    leg.position.set(side * 0.5, 1.68, 0);
    root.add(leg);

    const s = side < 0 ? 160 : 180;

    // Thigh core & layered grey armor plates
    makeMesh(rockPlate(0.62, 0.88, 0.64, s + 1, 0.16, -0.14), stoneCore, leg, {
      pos: [side * 0.04, -0.4, 0],
    });
    makeMesh(rockPlate(0.56, 0.68, 0.44, s + 2, 0.15, -0.16), stoneMid, leg, {
      pos: [side * 0.06, -0.38, 0.22],
      rot: [-0.08, 0, 0],
    });
    makeMesh(rockPlate(0.38, 0.64, 0.56, s + 3, 0.17, -0.12), stoneLight, leg, {
      pos: [side * 0.26, -0.36, 0.02],
      rot: [0, 0, -side * 0.1],
    });
    // Thigh cyan rune line
    makeMesh(
      runeStrip(
        [
          [side * 0.14, -0.14, 0.34],
          [side * 0.22, -0.42, 0.36],
          [side * 0.16, -0.68, 0.34],
        ],
        0.02
      ),
      runeCyan,
      leg,
      { shadow: false }
    );

    // Knee pivot strictly 0.78 below leg pivot (world y = 0.90)
    const knee = new T.Group();
    knee.name = side < 0 ? "kneeL" : "kneeR";
    knee.position.set(0, -0.78, 0);
    leg.add(knee);

    // Kneecap armor + gold band
    makeMesh(rockPlate(0.52, 0.42, 0.46, s + 4, 0.16, -0.12), stoneLight, knee, {
      pos: [side * 0.04, 0.0, 0.24],
    });
    makeMesh(
      runeStrip(
        [
          [-0.22, 0.02, 0.34],
          [0, 0.08, 0.42],
          [0.22, 0.02, 0.34],
        ],
        0.025
      ),
      gold,
      knee,
      { pos: [side * 0.04, 0.0, 0.02] }
    );

    // Shin & calf sculpted boulder mass
    makeMesh(rockPlate(0.58, 0.76, 0.62, s + 5, 0.17, 0.14), stoneCore, knee, {
      pos: [side * 0.04, -0.38, -0.02],
    });
    makeMesh(rockPlate(0.5, 0.64, 0.42, s + 6, 0.16, 0.18), stoneMid, knee, {
      pos: [side * 0.06, -0.4, 0.2],
    });
    // Shin cyan rune line
    makeMesh(
      runeStrip(
        [
          [side * 0.06, -0.16, 0.38],
          [side * 0.12, -0.44, 0.4],
          [side * 0.08, -0.68, 0.38],
        ],
        0.02
      ),
      runeCyan,
      knee,
      { shadow: false }
    );

    // Grounded heavy rocky foot (bottom locked flush at knee local y = -0.90 => world y = 0.0)
    const footGeo = sculpt(new T.IcosahedronGeometry(1, 2), s + 7, 0.15, 1.4, {
      sx: 0.34,
      sy: 0.18,
      sz: 0.46,
      flatBottom: true,
      floorY: -0.9,
    });
    makeMesh(footGeo, stoneDark, knee, {
      pos: [side * 0.05, 0, 0.12],
    });
    // Layered armored toe cap + gold toe trim
    makeMesh(rockPlate(0.54, 0.22, 0.4, s + 8, 0.14, -0.16), stoneLight, knee, {
      pos: [side * 0.05, -0.76, 0.32],
      rot: [0.18, 0, 0],
    });
    makeMesh(
      runeStrip(
        [
          [-0.2, -0.78, 0.44],
          [0, -0.74, 0.5],
          [0.2, -0.78, 0.44],
        ],
        0.022
      ),
      gold,
      knee,
      { pos: [side * 0.05, 0, 0] }
    );

    return leg;
  }

  buildLeg(-1);
  buildLeg(1);

  return root;
}
