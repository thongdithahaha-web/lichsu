/**
 * 3D Christmas Tree Scene (Three.js ES Module)
 * Ported directly from Lê Kim Lâm DEV's source code
 */
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const SEED_POLAROIDS = [
  { id: "cabin", caption: "Đêm tuyết", dateLabel: "24 · 12" },
  { id: "cocoa", caption: "Cacao nóng", dateLabel: "24 · 12" },
  { id: "forest", caption: "Rừng thông", dateLabel: "25 · 12" },
  { id: "gifts", caption: "Hộp quà", dateLabel: "25 · 12" },
  { id: "fireplace", caption: "Lửa hồng", dateLabel: "25 · 12" }
];

function drawSeedIllustration(ctx, sceneId, x, y, size) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, size, size);
  ctx.clip();

  if (sceneId === "cabin") {
    const sky = ctx.createLinearGradient(x, y, x, y + size * 0.72);
    sky.addColorStop(0, "#0c1c3e");
    sky.addColorStop(1, "#254378");
    ctx.fillStyle = sky;
    ctx.fillRect(x, y, size, size);

    ctx.fillStyle = "#fff4d2";
    ctx.beginPath();
    ctx.arc(x + size * 0.78, y + size * 0.22, size * 0.09, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#e7effa";
    ctx.beginPath();
    ctx.ellipse(x + size * 0.5, y + size * 0.96, size * 0.78, size * 0.34, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#6f3e26";
    ctx.fillRect(x + size * 0.24, y + size * 0.52, size * 0.52, size * 0.3);

    ctx.fillStyle = "#ffcf66";
    ctx.fillRect(x + size * 0.31, y + size * 0.6, size * 0.14, size * 0.13);
    ctx.fillRect(x + size * 0.55, y + size * 0.6, size * 0.14, size * 0.13);

    ctx.fillStyle = "#b93138";
    ctx.beginPath();
    ctx.moveTo(x + size * 0.17, y + size * 0.54);
    ctx.lineTo(x + size * 0.5, y + size * 0.3);
    ctx.lineTo(x + size * 0.83, y + size * 0.54);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = size * 0.032;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x + size * 0.19, y + size * 0.53);
    ctx.lineTo(x + size * 0.5, y + size * 0.3);
    ctx.lineTo(x + size * 0.81, y + size * 0.53);
    ctx.stroke();

    ctx.fillStyle = "rgba(255,255,255,0.85)";
    for (let i = 0; i < 24; i++) {
      const sx = x + ((i * 47 + 13) % 94) * (size / 100);
      const sy = y + ((i * 29 + 7) % 86) * (size / 100);
      ctx.beginPath();
      ctx.arc(sx, sy, size * (0.008 + (i % 3) * 0.004), 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (sceneId === "cocoa") {
    const bg = ctx.createLinearGradient(x, y, x, y + size);
    bg.addColorStop(0, "#2a1816");
    bg.addColorStop(1, "#5c2d1e");
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, size, size);

    const bokeh = [
      [0.2, 0.2, 0.09, "rgba(255,213,112,0.45)"],
      [0.45, 0.15, 0.06, "rgba(255,154,118,0.42)"],
      [0.76, 0.24, 0.1, "rgba(255,232,163,0.4)"],
      [0.82, 0.48, 0.07, "rgba(255,190,92,0.35)"],
      [0.18, 0.46, 0.06, "rgba(255,220,150,0.35)"]
    ];
    for (const [bx, by, br, col] of bokeh) {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(x + size * bx, y + size * by, size * br, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "#3c1f14";
    ctx.fillRect(x, y + size * 0.76, size, size * 0.24);

    ctx.strokeStyle = "#d43a40";
    ctx.lineWidth = size * 0.05;
    ctx.beginPath();
    ctx.arc(x + size * 0.72, y + size * 0.62, size * 0.1, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.stroke();

    ctx.fillStyle = "#c92e36";
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(x + size * 0.28, y + size * 0.44, size * 0.44, size * 0.38, size * 0.06);
    } else {
      ctx.rect(x + size * 0.28, y + size * 0.44, size * 0.44, size * 0.38);
    }
    ctx.fill();

    ctx.fillStyle = "#fff7ec";
    ctx.beginPath();
    ctx.ellipse(x + size * 0.5, y + size * 0.45, size * 0.2, size * 0.07, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(255,248,236,0.55)";
    ctx.lineWidth = size * 0.018;
    ctx.lineCap = "round";
    for (let s = 0; s < 3; s++) {
      const sx = x + size * (0.4 + s * 0.1);
      ctx.beginPath();
      ctx.moveTo(sx, y + size * 0.36);
      ctx.quadraticCurveTo(sx - size * 0.04, y + size * 0.28, sx + size * 0.02, y + size * 0.2);
      ctx.stroke();
    }
  } else if (sceneId === "forest") {
    const sky = ctx.createLinearGradient(x, y, x, y + size);
    sky.addColorStop(0, "#07142b");
    sky.addColorStop(0.55, "#123659");
    sky.addColorStop(1, "#1d5b68");
    ctx.fillStyle = sky;
    ctx.fillRect(x, y, size, size);

    ctx.fillStyle = "rgba(110, 231, 183, 0.22)";
    ctx.beginPath();
    ctx.moveTo(x, y + size * 0.34);
    ctx.quadraticCurveTo(x + size * 0.4, y + size * 0.15, x + size, y + size * 0.3);
    ctx.lineTo(x + size, y + size * 0.46);
    ctx.quadraticCurveTo(x + size * 0.45, y + size * 0.3, x, y + size * 0.48);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#f8fafc";
    ctx.beginPath();
    ctx.arc(x + size * 0.26, y + size * 0.22, size * 0.08, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#dce8f6";
    ctx.fillRect(x, y + size * 0.72, size, size * 0.28);

    const trees = [
      [0.24, 0.78, 0.26],
      [0.54, 0.82, 0.38],
      [0.8, 0.77, 0.28]
    ];
    for (const [tx, ty, th] of trees) {
      ctx.fillStyle = "#144530";
      ctx.beginPath();
      ctx.moveTo(x + size * tx, y + size * (ty - th));
      ctx.lineTo(x + size * (tx - th * 0.38), y + size * ty);
      ctx.lineTo(x + size * (tx + th * 0.38), y + size * ty);
      ctx.closePath();
      ctx.fill();
    }
  } else if (sceneId === "gifts") {
    const bg = ctx.createLinearGradient(x, y, x, y + size);
    bg.addColorStop(0, "#13284b");
    bg.addColorStop(1, "#263a5e");
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, size, size);

    ctx.fillStyle = "#e5eef8";
    ctx.fillRect(x, y + size * 0.7, size, size * 0.3);

    ctx.fillStyle = "#d62839";
    ctx.fillRect(x + size * 0.16, y + size * 0.44, size * 0.34, size * 0.32);
    ctx.fillStyle = "#f8c537";
    ctx.fillRect(x + size * 0.3, y + size * 0.44, size * 0.06, size * 0.32);
    ctx.fillRect(x + size * 0.16, y + size * 0.57, size * 0.34, size * 0.06);

    ctx.fillStyle = "#2556b8";
    ctx.fillRect(x + size * 0.54, y + size * 0.5, size * 0.3, size * 0.26);
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(x + size * 0.66, y + size * 0.5, size * 0.055, size * 0.26);
    ctx.fillRect(x + size * 0.54, y + size * 0.6, size * 0.3, size * 0.055);

    ctx.fillStyle = "#fde047";
    ctx.beginPath();
    ctx.arc(x + size * 0.5, y + size * 0.24, size * 0.06, 0, Math.PI * 2);
    ctx.fill();
  } else {
    const bg = ctx.createLinearGradient(x, y, x, y + size);
    bg.addColorStop(0, "#3a1d19");
    bg.addColorStop(1, "#1e100e");
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, size, size);

    ctx.strokeStyle = "#246b42";
    ctx.lineWidth = size * 0.08;
    ctx.beginPath();
    ctx.arc(x + size * 0.5, y + size * 0.28, size * 0.15, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#e11d48";
    ctx.beginPath();
    ctx.arc(x + size * 0.5, y + size * 0.42, size * 0.045, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#7c4427";
    ctx.fillRect(x + size * 0.1, y + size * 0.54, size * 0.8, size * 0.08);

    const glow = ctx.createRadialGradient(
      x + size * 0.5,
      y + size * 0.84,
      size * 0.03,
      x + size * 0.5,
      y + size * 0.82,
      size * 0.24
    );
    glow.addColorStop(0, "#fef08a");
    glow.addColorStop(0.55, "#f97316");
    glow.addColorStop(1, "rgba(220,38,38,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(x + size * 0.22, y + size * 0.62, size * 0.56, size * 0.38);

    ctx.fillStyle = "#dc2626";
    ctx.fillRect(x + size * 0.22, y + size * 0.62, size * 0.1, size * 0.16);
    ctx.fillRect(x + size * 0.68, y + size * 0.62, size * 0.1, size * 0.16);
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(x + size * 0.21, y + size * 0.62, size * 0.12, size * 0.045);
    ctx.fillRect(x + size * 0.67, y + size * 0.62, size * 0.12, size * 0.045);
  }
  ctx.restore();
}

function generateSeedPhotoDataUrl(index) {
  const meta = SEED_POLAROIDS[index % SEED_POLAROIDS.length];
  const canvas = document.createElement("canvas");
  canvas.width = 360;
  canvas.height = 360;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  drawSeedIllustration(ctx, meta.id, 0, 0, 360);
  return canvas.toDataURL("image/jpeg", 0.88);
}

function createPolaroidTexture(photoSrc, seedIndex, maxAnisotropy) {
  const width = 256;
  const height = 312;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  const drawFrameBase = () => {
    ctx.fillStyle = "#faf8f4";
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = "rgba(15, 23, 42, 0.12)";
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, width - 4, height - 4);
  };

  const photoMargin = 18;
  const photoSize = width - photoMargin * 2;
  const meta = SEED_POLAROIDS[seedIndex % SEED_POLAROIDS.length];

  drawFrameBase();
  drawSeedIllustration(ctx, meta.id, photoMargin, photoMargin, photoSize);

  ctx.strokeStyle = "rgba(15, 23, 42, 0.16)";
  ctx.lineWidth = 2;
  ctx.strokeRect(photoMargin, photoMargin, photoSize, photoSize);

  ctx.fillStyle = "#475569";
  ctx.font = '600 16px "Mali", "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = "center";
  ctx.fillText(photoSrc ? `Kỷ niệm #${seedIndex + 1}` : meta.caption, width * 0.5, height - 28);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(maxAnisotropy || 4, 8);
  texture.needsUpdate = true;

  if (photoSrc) {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      drawFrameBase();
      const srcW = img.naturalWidth || img.width;
      const srcH = img.naturalHeight || img.height;
      const side = Math.min(srcW, srcH);
      const sx = (srcW - side) * 0.5;
      const sy = (srcH - side) * 0.5;
      ctx.drawImage(img, sx, sy, side, side, photoMargin, photoMargin, photoSize, photoSize);

      ctx.strokeStyle = "rgba(15, 23, 42, 0.16)";
      ctx.lineWidth = 2;
      ctx.strokeRect(photoMargin, photoMargin, photoSize, photoSize);

      ctx.fillStyle = "#334155";
      ctx.font = '600 16px "Mali", "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = "center";
      ctx.fillText(`Kỷ niệm #${seedIndex + 1}`, width * 0.5, height - 28);
      texture.needsUpdate = true;
    };
    img.src = photoSrc;
  }

  return texture;
}

function createSnowBumpTexture() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 60; i++) {
    const x = (i * 73) % size;
    const y = (i * 137) % size;
    const r = 18 + (i % 5) * 8;
    const grad = ctx.createRadialGradient(x, y, 1, x, y, r);
    const val = i % 2 === 0 ? "rgba(255,255,255,0.16)" : "rgba(0,0,0,0.14)";
    grad.addColorStop(0, val);
    grad.addColorStop(1, "rgba(128,128,128,0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < 450; i++) {
    const x = (i * 97 + 19) % size;
    const y = (i * 53 + 31) % size;
    ctx.fillStyle = i % 3 === 0 ? "rgba(255,255,255,0.35)" : "rgba(80,80,80,0.22)";
    ctx.fillRect(x, y, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 14);
  return tex;
}

function createRadialGlowTexture(innerColor, midColor, outerColor) {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const grad = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.35, midColor);
  grad.addColorStop(1, outerColor);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createContactShadowTexture() {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(12, 28, 60, 0.52)");
  grad.addColorStop(0.55, "rgba(18, 40, 82, 0.24)");
  grad.addColorStop(1, "rgba(18, 40, 82, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

function groundHeightAt(x, z) {
  const dist = Math.hypot(x, z);
  if (dist < 5.2) return 0;
  const t = Math.min(1, (dist - 5.2) / 14);
  const smooth = t * t * (3 - 2 * t);
  const hills =
    Math.sin(x * 0.16) * Math.cos(z * 0.14) * 1.15 +
    Math.sin(x * 0.08 + z * 0.09) * 0.75;
  return smooth * (0.45 + Math.max(-0.25, hills));
}

function createStarShape(outerRadius, innerRadius, points = 5) {
  const shape = new THREE.Shape();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    const angle = (i * Math.PI) / points + Math.PI / 2;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

function createSculptedTreeTierGeometry(radius, height, radialSegments, seed) {
  const geo = new THREE.ConeGeometry(radius, height, radialSegments, 3, false);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const normalizedY = (v.y + height * 0.5) / height;
    const angle = Math.atan2(v.z, v.x);
    if (normalizedY < 0.75) {
      const scallop = Math.sin(angle * (radialSegments * 0.5) + seed) * 0.13;
      const sway = Math.cos(angle * 3 + seed * 1.7) * 0.06;
      const rimFactor = 1 - normalizedY;
      const radialBoost = 1 + (scallop + sway) * rimFactor;
      v.x *= radialBoost;
      v.z *= radialBoost;
      v.y -= Math.abs(scallop) * 0.24 * rimFactor;
    }
    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geo.computeVertexNormals();
  return geo;
}

function createContactShadowDisc(radius, shadowTexture, opacity = 0.48) {
  const mat = new THREE.MeshBasicMaterial({
    map: shadowTexture,
    transparent: true,
    opacity,
    depthWrite: false
  });
  const mesh = new THREE.Mesh(new THREE.CircleGeometry(radius, 24), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.02;
  return mesh;
}

function buildWrappedGift(width, height, depth, boxColor, ribbonColor, shadowTexture, index) {
  const group = new THREE.Group();
  const boxMat = new THREE.MeshStandardMaterial({ color: boxColor, roughness: 0.62, metalness: 0.06 });
  const ribbonMat = new THREE.MeshStandardMaterial({ color: ribbonColor, roughness: 0.26, metalness: 0.35 });

  const bodyHeight = height * 0.82;
  const body = new THREE.Mesh(new THREE.BoxGeometry(width, bodyHeight, depth), boxMat);
  body.position.y = bodyHeight * 0.5;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  const ribbonThick = Math.min(width, depth) * 0.16;
  const ribbonA = new THREE.Mesh(new THREE.BoxGeometry(ribbonThick, bodyHeight + 0.01, depth + 0.02), ribbonMat);
  ribbonA.position.y = bodyHeight * 0.5;
  group.add(ribbonA);

  const ribbonB = new THREE.Mesh(new THREE.BoxGeometry(width + 0.02, bodyHeight + 0.01, ribbonThick), ribbonMat);
  ribbonB.position.y = bodyHeight * 0.5;
  group.add(ribbonB);

  const lidGroup = new THREE.Group();
  const lidHeight = height * 0.24;
  lidGroup.position.set(0, bodyHeight, 0);

  const lid = new THREE.Mesh(new THREE.BoxGeometry(width + 0.06, lidHeight, depth + 0.06), boxMat);
  lid.position.y = lidHeight * 0.5;
  lid.castShadow = true;
  lid.receiveShadow = true;
  lidGroup.add(lid);

  const lidRibbonA = new THREE.Mesh(new THREE.BoxGeometry(ribbonThick, lidHeight + 0.015, depth + 0.08), ribbonMat);
  lidRibbonA.position.y = lidHeight * 0.5;
  lidGroup.add(lidRibbonA);

  const lidRibbonB = new THREE.Mesh(new THREE.BoxGeometry(width + 0.08, lidHeight + 0.015, ribbonThick), ribbonMat);
  lidRibbonB.position.y = lidHeight * 0.5;
  lidGroup.add(lidRibbonB);

  const bowGeo = new THREE.TorusGeometry(ribbonThick * 0.95, ribbonThick * 0.26, 8, 16);
  const bowLeft = new THREE.Mesh(bowGeo, ribbonMat);
  bowLeft.position.set(-ribbonThick * 0.72, lidHeight + ribbonThick * 0.55, 0);
  bowLeft.rotation.set(0.35, 0.2, 0.45);
  lidGroup.add(bowLeft);

  const bowRight = new THREE.Mesh(bowGeo, ribbonMat);
  bowRight.position.set(ribbonThick * 0.72, lidHeight + ribbonThick * 0.55, 0);
  bowRight.rotation.set(-0.35, -0.2, -0.45);
  lidGroup.add(bowRight);

  const bowKnot = new THREE.Mesh(new THREE.SphereGeometry(ribbonThick * 0.42, 10, 10), ribbonMat);
  bowKnot.position.set(0, lidHeight + ribbonThick * 0.35, 0);
  lidGroup.add(bowKnot);

  group.add(lidGroup);
  group.add(createContactShadowDisc(Math.max(width, depth) * 0.85, shadowTexture, 0.44));

  group.traverse((obj) => {
    obj.userData.interactType = "gift";
    obj.userData.giftIndex = index;
  });

  return { group, lidGroup, baseY: 0, openProgress: 0, targetOpen: 0, index };
}

function buildSnowman(shadowTexture) {
  const group = new THREE.Group();
  const snowMat = new THREE.MeshStandardMaterial({ color: 0xf4f8ff, roughness: 0.86, metalness: 0.02 });
  const coalMat = new THREE.MeshStandardMaterial({ color: 0x161a24, roughness: 0.38, metalness: 0.15 });
  const hatMat = new THREE.MeshStandardMaterial({ color: 0x1e222d, roughness: 0.34, metalness: 0.18 });
  const scarfRedMat = new THREE.MeshStandardMaterial({ color: 0xdd2b38, roughness: 0.78, metalness: 0.04 });
  const scarfStripeMat = new THREE.MeshStandardMaterial({ color: 0xf9a8b8, roughness: 0.72, metalness: 0.04 });
  const carrotMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.65, metalness: 0.02 });
  const blushMat = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.85 });
  const twigMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.9, metalness: 0.02 });

  const baseBall = new THREE.Mesh(new THREE.SphereGeometry(0.84, 24, 20), snowMat);
  baseBall.scale.set(1.06, 0.9, 1.04);
  baseBall.position.y = 0.72;
  baseBall.castShadow = true;
  baseBall.receiveShadow = true;
  group.add(baseBall);

  const midBall = new THREE.Mesh(new THREE.SphereGeometry(0.58, 22, 18), snowMat);
  midBall.scale.set(1.02, 0.95, 1.0);
  midBall.position.y = 1.66;
  midBall.castShadow = true;
  midBall.receiveShadow = true;
  group.add(midBall);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 22, 18), snowMat);
  head.position.y = 2.42;
  head.castShadow = true;
  head.receiveShadow = true;
  group.add(head);

  const eyeGeo = new THREE.SphereGeometry(0.045, 10, 10);
  const leftEye = new THREE.Mesh(eyeGeo, coalMat);
  leftEye.position.set(-0.14, 2.5, 0.37);
  group.add(leftEye);
  const rightEye = new THREE.Mesh(eyeGeo, coalMat);
  rightEye.position.set(0.14, 2.5, 0.37);
  group.add(rightEye);

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.28, 12), carrotMat);
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, 2.41, 0.48);
  group.add(nose);

  const smileGeo = new THREE.SphereGeometry(0.024, 8, 8);
  const smileOffsets = [
    [-0.14, 2.33, 0.37], [-0.07, 2.29, 0.39], [0.0, 2.275, 0.4], [0.07, 2.29, 0.39], [0.14, 2.33, 0.37]
  ];
  for (const [sx, sy, sz] of smileOffsets) {
    const dot = new THREE.Mesh(smileGeo, coalMat);
    dot.position.set(sx, sy, sz);
    group.add(dot);
  }

  const cheekGeo = new THREE.SphereGeometry(0.045, 8, 8);
  const leftCheek = new THREE.Mesh(cheekGeo, blushMat);
  leftCheek.scale.set(1.2, 0.7, 0.4);
  leftCheek.position.set(-0.22, 2.39, 0.35);
  group.add(leftCheek);
  const rightCheek = new THREE.Mesh(cheekGeo, blushMat);
  rightCheek.scale.set(1.2, 0.7, 0.4);
  rightCheek.position.set(0.22, 2.39, 0.35);
  group.add(rightCheek);

  const hatGroup = new THREE.Group();
  hatGroup.position.set(0, 2.75, 0);
  hatGroup.rotation.z = -0.06;
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.06, 22), hatMat);
  brim.castShadow = true;
  hatGroup.add(brim);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.355, 0.36, 0.11, 22), scarfRedMat);
  band.position.y = 0.08;
  hatGroup.add(band);
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.35, 0.44, 22), hatMat);
  crown.position.y = 0.31;
  crown.castShadow = true;
  hatGroup.add(crown);
  group.add(hatGroup);

  const scarfRing = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.095, 12, 24), scarfRedMat);
  scarfRing.rotation.x = Math.PI / 2;
  scarfRing.position.set(0, 2.08, 0.02);
  group.add(scarfRing);

  const scarfTail = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.56, 0.07), scarfStripeMat);
  scarfTail.position.set(0.19, 1.78, 0.44);
  scarfTail.rotation.set(-0.18, 0.1, 0.08);
  group.add(scarfTail);

  const scarfTailTop = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.24, 0.075), scarfRedMat);
  scarfTailTop.position.set(0.18, 1.94, 0.43);
  scarfTailTop.rotation.set(-0.18, 0.1, 0.08);
  group.add(scarfTailTop);

  const btnGeo = new THREE.SphereGeometry(0.052, 10, 10);
  for (const [bx, by, bz] of [[0, 1.82, 0.55], [0, 1.63, 0.58], [0, 1.44, 0.55]]) {
    const btn = new THREE.Mesh(btnGeo, coalMat);
    btn.position.set(bx, by, bz);
    group.add(btn);
  }

  const buildTwigArm = (side) => {
    const arm = new THREE.Group();
    arm.position.set(side * 0.52, 1.78, 0.04);
    arm.rotation.z = side * -1.18;
    const mainTwig = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.036, 0.85, 7), twigMat);
    mainTwig.position.y = 0.42;
    arm.add(mainTwig);
    const fingerA = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.24, 6), twigMat);
    fingerA.position.set(side * 0.08, 0.76, 0.02);
    fingerA.rotation.z = side * -0.55;
    arm.add(fingerA);
    const fingerB = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, 0.2, 6), twigMat);
    fingerB.position.set(side * -0.07, 0.82, -0.02);
    fingerB.rotation.z = side * 0.52;
    arm.add(fingerB);
    return arm;
  };
  group.add(buildTwigArm(-1));
  group.add(buildTwigArm(1));
  group.add(createContactShadowDisc(1.1, shadowTexture, 0.46));

  const speechAnchor = new THREE.Object3D();
  speechAnchor.position.set(0.05, 3.6, 0);
  group.add(speechAnchor);

  return { group, speechAnchor };
}

function buildBackgroundPine(scale, tintOffset) {
  const pine = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.2, 0.7, 6),
    new THREE.MeshStandardMaterial({ color: 0x2f1e14, roughness: 0.94 })
  );
  trunk.position.y = 0.35;
  pine.add(trunk);

  const color = new THREE.Color().setHSL(0.41 + tintOffset * 0.02, 0.44, 0.1 + tintOffset * 0.025);
  const foliageMat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.9,
    metalness: 0.02,
    flatShading: true
  });

  for (const t of [{ r: 1.15, h: 1.85, y: 1.35 }, { r: 0.86, h: 1.55, y: 2.35 }, { r: 0.56, h: 1.25, y: 3.2 }]) {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(t.r, t.h, 7), foliageMat);
    cone.position.y = t.y;
    cone.receiveShadow = true;
    pine.add(cone);
  }
  pine.scale.setScalar(scale);
  return pine;
}

function buildChristmasScene(scene, maxAnisotropy, initialPhotos, isSoftwareGl) {
  const skyColor = new THREE.Color(0x07152f);
  scene.background = skyColor;
  scene.fog = new THREE.FogExp2(0x0a1b3b, 0.022);

  // Sky gradient dome
  const skyDomeGeo = new THREE.SphereGeometry(75, 24, 16);
  const skyDomePos = skyDomeGeo.attributes.position;
  const skyColors = new Float32Array(skyDomePos.count * 3);
  const zenith = new THREE.Color(0x040d21);
  const horizon = new THREE.Color(0x10274d);
  const tmpCol = new THREE.Color();
  for (let i = 0; i < skyDomePos.count; i++) {
    const y = skyDomePos.getY(i);
    const t = THREE.MathUtils.clamp((y + 10) / 65, 0, 1);
    tmpCol.copy(horizon).lerp(zenith, Math.pow(t, 0.7));
    skyColors[i * 3] = tmpCol.r;
    skyColors[i * 3 + 1] = tmpCol.g;
    skyColors[i * 3 + 2] = tmpCol.b;
  }
  skyDomeGeo.setAttribute("color", new THREE.BufferAttribute(skyColors, 3));
  scene.add(
    new THREE.Mesh(
      skyDomeGeo,
      new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false })
    )
  );

  // Lighting
  scene.add(new THREE.HemisphereLight(0x7caee8, 0x1c2c4a, 0.68));
  const keyLight = new THREE.DirectionalLight(0xffecc9, 1.35);
  keyLight.position.set(7, 13, 10);
  if (!isSoftwareGl) {
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -10;
    keyLight.shadow.camera.right = 10;
    keyLight.shadow.camera.top = 10;
    keyLight.shadow.camera.bottom = -10;
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 36;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
  }
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x7fb0f5, 0.62);
  rimLight.position.set(11, 12, -14);
  scene.add(rimLight);

  const starLight = new THREE.PointLight(0xffcb45, 6.2, 11, 1.5);
  starLight.position.set(0, 7.1, 0.35);
  scene.add(starLight);

  const warmTreeFill = new THREE.PointLight(0xffb84d, 2.8, 9, 1.6);
  warmTreeFill.position.set(0, 2.4, 2.8);
  scene.add(warmTreeFill);

  // Full Moon & Stars
  const moonGroup = new THREE.Group();
  moonGroup.position.set(9.6, 9.6, -18);
  moonGroup.add(new THREE.Mesh(new THREE.SphereGeometry(1.55, 24, 24), new THREE.MeshBasicMaterial({ color: 0xf4f7ff, fog: false })));
  const moonGlowTex = createRadialGlowTexture("rgba(240,247,255,0.55)", "rgba(186,215,255,0.22)", "rgba(186,215,255,0)");
  const moonGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: moonGlowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
  );
  moonGlow.scale.set(8.5, 8.5, 1);
  moonGroup.add(moonGlow);
  scene.add(moonGroup);

  const starCount = 380;
  const skyStarPositions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const theta = ((i * 137.5) % 360) * (Math.PI / 180);
    const phi = Math.acos(0.12 + ((i * 29) % 88) / 100);
    const r = 46 + (i % 7) * 2.2;
    skyStarPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    skyStarPositions[i * 3 + 1] = Math.abs(r * Math.cos(phi)) + 2.5;
    skyStarPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const skyStarsGeo = new THREE.BufferGeometry();
  skyStarsGeo.setAttribute("position", new THREE.BufferAttribute(skyStarPositions, 3));
  const softDotTex = createRadialGlowTexture("rgba(255,255,255,1)", "rgba(225,240,255,0.65)", "rgba(255,255,255,0)");
  scene.add(
    new THREE.Points(
      skyStarsGeo,
      new THREE.PointsMaterial({ size: 0.42, map: softDotTex, transparent: true, opacity: 0.9, depthWrite: false, fog: false })
    )
  );

  // Snowy Ground
  const snowBumpTex = createSnowBumpTexture();
  const contactShadowTex = createContactShadowTexture();
  const groundGeo = new THREE.PlaneGeometry(96, 96, 56, 56);
  groundGeo.rotateX(-Math.PI / 2);
  const gPos = groundGeo.attributes.position;
  for (let i = 0; i < gPos.count; i++) {
    gPos.setY(i, groundHeightAt(gPos.getX(i), gPos.getZ(i)));
  }
  groundGeo.computeVertexNormals();
  const groundMesh = new THREE.Mesh(
    groundGeo,
    new THREE.MeshStandardMaterial({ color: 0xdce6f5, roughness: 0.84, metalness: 0.04, bumpMap: snowBumpTex, bumpScale: 0.06 })
  );
  groundMesh.receiveShadow = true;
  scene.add(groundMesh);

  // Background Pines
  const bgPineSpecs = [
    { x: -7.8, z: -4.2, s: 1.05, t: -0.2 }, { x: -9.4, z: -6.8, s: 1.32, t: 0.1 },
    { x: -6.1, z: -9.4, s: 0.68, t: -0.1 }, { x: -4.5, z: -7.2, s: 0.92, t: 0.2 },
    { x: -12.5, z: -3.2, s: 1.25, t: -0.3 }, { x: -11.2, z: -12.0, s: 1.48, t: 0.1 },
    { x: 6.4, z: -6.5, s: 0.98, t: 0.1 }, { x: 8.6, z: -4.8, s: 1.38, t: -0.15 },
    { x: 4.3, z: -7.8, s: 0.72, t: 0.25 }, { x: 11.4, z: -8.6, s: 1.42, t: -0.2 },
    { x: 13.0, z: -2.2, s: 1.15, t: 0.05 }, { x: -1.8, z: -13.5, s: 1.15, t: 0.0 },
    { x: 2.2, z: -15.2, s: 1.32, t: -0.1 }, { x: -8.0, z: -16.5, s: 1.55, t: 0.2 },
    { x: 8.2, z: -15.5, s: 1.45, t: -0.25 }, { x: -15.5, z: -9.5, s: 1.6, t: 0.1 }
  ];
  for (const spec of bgPineSpecs) {
    const pine = buildBackgroundPine(spec.s, spec.t);
    pine.position.set(spec.x, groundHeightAt(spec.x, spec.z) - 0.08, spec.z);
    pine.rotation.y = spec.x * 0.7;
    scene.add(pine);
  }

  // Hero 3D Christmas Tree
  const treeGroup = new THREE.Group();
  scene.add(treeGroup);
  treeGroup.add(createContactShadowDisc(3.2, contactShadowTex, 0.52));

  const trunkMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.52, 1.5, 10),
    new THREE.MeshStandardMaterial({ color: 0x54341e, roughness: 0.92, metalness: 0.02 })
  );
  trunkMesh.position.y = 0.72;
  trunkMesh.castShadow = true;
  trunkMesh.receiveShadow = true;
  treeGroup.add(trunkMesh);

  const tierDefs = [
    { r: 2.55, h: 1.65, y: 1.52, seg: 14, col: 0x195e2c },
    { r: 2.22, h: 1.52, y: 2.38, seg: 14, col: 0x1e6932 },
    { r: 1.88, h: 1.42, y: 3.22, seg: 12, col: 0x227337 },
    { r: 1.54, h: 1.32, y: 4.02, seg: 12, col: 0x277e3d },
    { r: 1.2, h: 1.22, y: 4.78, seg: 10, col: 0x2b8842 },
    { r: 0.88, h: 1.08, y: 5.46, seg: 10, col: 0x319449 },
    { r: 0.56, h: 0.96, y: 6.08, seg: 8, col: 0x389e50 }
  ];
  tierDefs.forEach((tier, idx) => {
    const geo = createSculptedTreeTierGeometry(tier.r, tier.h, tier.seg, idx * 1.45);
    const mat = new THREE.MeshStandardMaterial({ color: tier.col, roughness: 0.78, metalness: 0.04, flatShading: true });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = tier.y;
    mesh.rotation.y = idx * 0.48;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    treeGroup.add(mesh);
  });

  const treeRadiusAtY = (y) => {
    const t = THREE.MathUtils.clamp((y - 0.85) / 5.6, 0, 1);
    return THREE.MathUtils.lerp(2.45, 0.2, Math.pow(t, 0.92));
  };

  // Golden Star Topper
  const starGeo = new THREE.ExtrudeGeometry(createStarShape(0.56, 0.25, 5), {
    depth: 0.16, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.04, bevelSegments: 2
  });
  starGeo.center();
  const starMesh = new THREE.Mesh(
    starGeo,
    new THREE.MeshStandardMaterial({ color: 0xfff3a8, emissive: 0xffc83d, emissiveIntensity: 1.85, roughness: 0.18, metalness: 0.5 })
  );
  starMesh.position.set(0, 6.82, 0);
  treeGroup.add(starMesh);

  const starGlowTex = createRadialGlowTexture("rgba(255,240,148,0.95)", "rgba(245,192,56,0.44)", "rgba(245,180,32,0)");
  const starGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: starGlowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  starGlow.position.set(0, 6.82, 0);
  starGlow.scale.set(5.1, 5.1, 1);
  treeGroup.add(starGlow);

  // Swirling Gold & Silver Garlands
  const buildGarland = (phaseOffset, colorHex, tubeRadius, turns) => {
    const pts = [];
    const steps = 110;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const y = THREE.MathUtils.lerp(1.02, 6.18, t);
      const angle = t * Math.PI * 2 * turns + phaseOffset;
      const wave = Math.sin(t * Math.PI * 16 + phaseOffset) * 0.11;
      const r = treeRadiusAtY(y) + 0.09;
      pts.push(new THREE.Vector3(Math.cos(angle) * r, y + wave, Math.sin(angle) * r));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const tubeMesh = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 120, tubeRadius, 7, false),
      new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.2, metalness: 0.88 })
    );
    treeGroup.add(tubeMesh);
    return curve;
  };
  const goldCurve = buildGarland(0, 0xf2c037, 0.045, 5.2);
  buildGarland(Math.PI, 0xe2e8f0, 0.036, 4.9);

  // 108 Twinkling Fairy Lights
  const bulbCount = 108;
  const fairyLightsMesh = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.062, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xffffff }),
    bulbCount
  );
  const paletteHex = [0xffe066, 0xff5a5f, 0x4ade80, 0x60a5fa, 0xfff5d6, 0xfb923c];
  const fairyLightColors = [];
  const fairyLightPhases = [];
  const dummy = new THREE.Object3D();

  for (let i = 0; i < bulbCount; i++) {
    const t = i / (bulbCount - 1);
    const p = goldCurve.getPointAt(t);
    const radialOut = new THREE.Vector3(p.x, 0, p.z).normalize().multiplyScalar(0.065);
    dummy.position.set(p.x + radialOut.x, p.y + 0.05, p.z + radialOut.z);
    dummy.scale.setScalar(0.9 + (i % 3) * 0.16);
    dummy.updateMatrix();
    fairyLightsMesh.setMatrixAt(i, dummy.matrix);
    const col = new THREE.Color(paletteHex[i % paletteHex.length]);
    fairyLightColors.push(col);
    fairyLightPhases.push(i * 0.73);
    fairyLightsMesh.setColorAt(i, col);
  }
  fairyLightsMesh.instanceMatrix.needsUpdate = true;
  if (fairyLightsMesh.instanceColor) fairyLightsMesh.instanceColor.needsUpdate = true;
  treeGroup.add(fairyLightsMesh);

  // Glossy Metallic Baubles
  const baubleMats = [0xd11a2a, 0x1d4ed8, 0xd98a1c, 0xb8c4d4].map(
    (hex) => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.14, metalness: 0.84 })
  );
  const baubleCapMat = new THREE.MeshStandardMaterial({ color: 0xf5c84c, roughness: 0.25, metalness: 0.9 });
  const baubleGeo = new THREE.SphereGeometry(0.16, 14, 12);
  const capGeo = new THREE.CylinderGeometry(0.04, 0.045, 0.06, 8);
  const baubleRings = [
    { y: 1.15, count: 11, scale: 1.18 }, { y: 2.02, count: 10, scale: 1.08 },
    { y: 2.92, count: 9, scale: 1.0 }, { y: 3.78, count: 8, scale: 0.94 },
    { y: 4.58, count: 6, scale: 0.86 }, { y: 5.34, count: 5, scale: 0.78 }
  ];
  let baubleCounter = 0;
  for (const ring of baubleRings) {
    const baseR = treeRadiusAtY(ring.y) + 0.05;
    for (let j = 0; j < ring.count; j++) {
      const angle = (j / ring.count) * Math.PI * 2 + ring.y * 0.85;
      const bGroup = new THREE.Group();
      const sphere = new THREE.Mesh(baubleGeo, baubleMats[baubleCounter % baubleMats.length]);
      sphere.castShadow = true;
      bGroup.add(sphere);
      const cap = new THREE.Mesh(capGeo, baubleCapMat);
      cap.position.y = 0.16;
      bGroup.add(cap);
      const yJitter = ((baubleCounter % 3) - 1) * 0.12;
      bGroup.position.set(Math.cos(angle) * baseR, ring.y + yJitter, Math.sin(angle) * baseR);
      bGroup.scale.setScalar(ring.scale);
      treeGroup.add(bGroup);
      baubleCounter++;
    }
  }

  // 5 Hanging Polaroid Photo Frames
  const interactables = [];
  const polaroids = [];
  const polaroidPlacements = [
    { y: 4.18, angle: -0.42, tiltZ: -0.09 },
    { y: 3.45, angle: 0.05, tiltZ: 0.04 },
    { y: 2.38, angle: -0.52, tiltZ: -0.11 },
    { y: 1.88, angle: 0.44, tiltZ: 0.09 },
    { y: 3.05, angle: 1.02, tiltZ: -0.08 }
  ];
  const cardBackGeo = new THREE.BoxGeometry(0.68, 0.82, 0.032);
  const cardBackMat = new THREE.MeshStandardMaterial({ color: 0xfaf7f0, roughness: 0.72, metalness: 0.02 });
  const photoPlaneGeo = new THREE.PlaneGeometry(0.66, 0.8);
  const clipGeo = new THREE.BoxGeometry(0.08, 0.14, 0.06);
  const clipMat = new THREE.MeshStandardMaterial({ color: 0xb97a45, roughness: 0.78 });

  polaroidPlacements.forEach((slot, idx) => {
    const pGroup = new THREE.Group();
    const r = treeRadiusAtY(slot.y) + 0.24;
    pGroup.position.set(Math.sin(slot.angle) * r, slot.y, Math.cos(slot.angle) * r);
    pGroup.rotation.y = slot.angle;
    pGroup.rotation.x = -0.22;
    pGroup.rotation.z = slot.tiltZ;
    pGroup.add(new THREE.Mesh(cardBackGeo, cardBackMat));

    const src = (initialPhotos && initialPhotos[idx]) || null;
    const tex = createPolaroidTexture(src, idx, maxAnisotropy);
    const faceMat = new THREE.MeshStandardMaterial({ map: tex, color: 0xffffff, roughness: 0.42, metalness: 0.02 });
    const photoMesh = new THREE.Mesh(photoPlaneGeo, faceMat);
    photoMesh.position.z = 0.018;
    pGroup.add(photoMesh);

    const clip = new THREE.Mesh(clipGeo, clipMat);
    clip.position.set(0, 0.42, 0.01);
    pGroup.add(clip);

    pGroup.traverse((child) => {
      child.userData.interactType = "photo";
      child.userData.photoIndex = idx;
    });

    treeGroup.add(pGroup);
    interactables.push(pGroup);
    polaroids.push({ group: pGroup, material: faceMat, texture: tex, baseRotationZ: slot.tiltZ });
  });

  // 7 Clickable 3D Gift Boxes
  const giftSpecs = [
    { x: -1.55, z: 1.25, rot: 0.34, w: 0.92, h: 0.78, d: 0.88, box: 0xd62839, rib: 0xf4c430 },
    { x: -0.78, z: 1.82, rot: -0.18, w: 0.72, h: 0.62, d: 0.72, box: 0x2556c7, rib: 0xe2e8f0 },
    { x: 0.22, z: 1.92, rot: 0.06, w: 0.78, h: 0.72, d: 0.74, box: 0xf5c527, rib: 0x991b1b },
    { x: 1.15, z: 1.66, rot: -0.32, w: 0.74, h: 0.66, d: 0.72, box: 0xd92638, rib: 0xfacc15 },
    { x: 1.78, z: 0.92, rot: 0.42, w: 0.88, h: 0.82, d: 0.82, box: 0x15803d, rib: 0xf4c430 },
    { x: -2.02, z: 0.25, rot: -0.45, w: 0.84, h: 0.7, d: 0.78, box: 0xb91c1c, rib: 0xfef3c7 },
    { x: 0.85, z: -1.68, rot: 0.25, w: 0.86, h: 0.74, d: 0.84, box: 0x1d4ed8, rib: 0xfbbf24 }
  ];
  const gifts = [];
  giftSpecs.forEach((spec, idx) => {
    const gift = buildWrappedGift(spec.w, spec.h, spec.d, spec.box, spec.rib, contactShadowTex, idx);
    const gy = groundHeightAt(spec.x, spec.z);
    gift.group.position.set(spec.x, gy, spec.z);
    gift.group.rotation.y = spec.rot;
    gift.baseY = gy;
    scene.add(gift.group);
    interactables.push(gift.group);
    gifts.push(gift);
  });

  // 3D Snowman
  const { group: snowmanGroup, speechAnchor: snowmanSpeechAnchor } = buildSnowman(contactShadowTex);
  const snowX = 3.15;
  const snowZ = 1.25;
  snowmanGroup.position.set(snowX, groundHeightAt(snowX, snowZ), snowZ);
  snowmanGroup.rotation.y = -0.32;
  scene.add(snowmanGroup);

  // 520 Falling 3D Snowflakes
  const snowCount = 520;
  const snowPositions = new Float32Array(snowCount * 3);
  const snowBasePositions = new Float32Array(snowCount * 3);
  for (let i = 0; i < snowCount; i++) {
    const sx = (((i * 73.13) % 100) / 100 - 0.5) * 32;
    const sy = (((i * 41.7) % 100) / 100) * 16;
    const sz = (((i * 91.37) % 100) / 100 - 0.5) * 28;
    snowPositions[i * 3] = sx;
    snowPositions[i * 3 + 1] = sy;
    snowPositions[i * 3 + 2] = sz;
    snowBasePositions[i * 3] = sx;
    snowBasePositions[i * 3 + 1] = sy;
    snowBasePositions[i * 3 + 2] = sz;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute("position", new THREE.BufferAttribute(snowPositions, 3));
  const snowPoints = new THREE.Points(
    snowGeo,
    new THREE.PointsMaterial({ size: 0.22, map: softDotTex, transparent: true, opacity: 0.88, depthWrite: false })
  );
  scene.add(snowPoints);

  // Celebration Sparkle Burst
  const sparkleCount = 48;
  const sparklePos = new Float32Array(sparkleCount * 3);
  const sparkleVelocities = new Float32Array(sparkleCount * 3);
  let sparkleLife = 0;
  const sparkleGeo = new THREE.BufferGeometry();
  sparkleGeo.setAttribute("position", new THREE.BufferAttribute(sparklePos, 3));
  const sparkleMat = new THREE.PointsMaterial({
    size: 0.28, color: 0xffe066, map: softDotTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false
  });
  const sparklePoints = new THREE.Points(sparkleGeo, sparkleMat);
  sparklePoints.visible = false;
  scene.add(sparklePoints);

  const triggerGiftBurst = (giftIndex) => {
    const targetGift = gifts[giftIndex] || gifts[2];
    gifts.forEach((g) => { g.targetOpen = g.index === targetGift.index ? 1 : 0; });
    const origin = targetGift.group.position;
    const attr = sparkleGeo.attributes.position;
    for (let i = 0; i < sparkleCount; i++) {
      attr.setXYZ(i, origin.x, origin.y + 0.65, origin.z);
      const angle = (i / sparkleCount) * Math.PI * 2 + Math.random() * 0.35;
      const speed = 1.2 + Math.random() * 2.2;
      sparkleVelocities[i * 3] = Math.cos(angle) * speed;
      sparkleVelocities[i * 3 + 1] = 2.6 + Math.random() * 2.8;
      sparkleVelocities[i * 3 + 2] = Math.sin(angle) * speed;
    }
    attr.needsUpdate = true;
    sparkleLife = 1.0;
    sparklePoints.visible = true;
    sparkleMat.opacity = 1;
  };

  const closeAllGifts = () => {
    gifts.forEach((g) => { g.targetOpen = 0; });
  };

  const updatePolaroidPhotos = (photos) => {
    const list = Array.isArray(photos) ? photos : [];
    polaroids.forEach((p, idx) => {
      const nextSrc = list.length > 0 ? list[idx % list.length] : null;
      const nextTex = createPolaroidTexture(nextSrc, idx, maxAnisotropy);
      if (p.texture) p.texture.dispose();
      p.texture = nextTex;
      p.material.map = nextTex;
      p.material.needsUpdate = true;
    });
  };

  const _tempColor = new THREE.Color();
  const updateAnimation = (elapsed, delta) => {
    const dt = Math.min(delta, 0.1);
    starMesh.rotation.y = Math.sin(elapsed * 0.7) * 0.28;
    const glowScale = 4.4 + Math.sin(elapsed * 2.1) * 0.35;
    starGlow.scale.set(glowScale, glowScale, 1);
    starLight.intensity = 5.2 + Math.sin(elapsed * 2.1) * 0.65;

    for (let i = 0; i < bulbCount; i++) {
      const wave = 0.68 + 0.42 * Math.sin(elapsed * 2.8 + fairyLightPhases[i]);
      _tempColor.copy(fairyLightColors[i]).multiplyScalar(wave);
      fairyLightsMesh.setColorAt(i, _tempColor);
    }
    if (fairyLightsMesh.instanceColor) fairyLightsMesh.instanceColor.needsUpdate = true;

    for (let i = 0; i < polaroids.length; i++) {
      polaroids[i].group.rotation.z = polaroids[i].baseRotationZ + Math.sin(elapsed * 1.4 + i * 1.3) * 0.028;
    }

    snowmanGroup.rotation.z = Math.sin(elapsed * 1.25) * 0.025;
    snowmanGroup.position.y = groundHeightAt(snowX, snowZ) + Math.abs(Math.sin(elapsed * 1.25)) * 0.025;

    for (let i = 0; i < gifts.length; i++) {
      const g = gifts[i];
      g.openProgress = THREE.MathUtils.damp(g.openProgress, g.targetOpen, 7, dt);
      g.lidGroup.position.y = 0.82 * 0.7 + g.openProgress * 0.42;
      g.lidGroup.rotation.x = -g.openProgress * 0.72;
      g.lidGroup.rotation.z = g.openProgress * 0.18;
      g.group.position.y = g.baseY + Math.sin(g.openProgress * Math.PI) * 0.08;
    }

    const sAttr = snowGeo.attributes.position;
    for (let i = 0; i < snowCount; i++) {
      let y = sAttr.getY(i) - (0.85 + (i % 5) * 0.18) * dt;
      if (y < 0.05) y = 15.5;
      const x = snowBasePositions[i * 3] + Math.sin(elapsed * 0.65 + i * 0.37) * 0.55;
      const z = snowBasePositions[i * 3 + 2] + Math.cos(elapsed * 0.52 + i * 0.41) * 0.45;
      sAttr.setXYZ(i, x, y, z);
    }
    sAttr.needsUpdate = true;

    if (sparkleLife > 0) {
      sparkleLife = Math.max(0, sparkleLife - dt * 0.72);
      const spAttr = sparkleGeo.attributes.position;
      for (let i = 0; i < sparkleCount; i++) {
        sparkleVelocities[i * 3 + 1] -= 5.2 * dt;
        spAttr.setXYZ(
          i,
          spAttr.getX(i) + sparkleVelocities[i * 3] * dt,
          Math.max(0.08, spAttr.getY(i) + sparkleVelocities[i * 3 + 1] * dt),
          spAttr.getZ(i) + sparkleVelocities[i * 3 + 2] * dt
        );
      }
      spAttr.needsUpdate = true;
      sparkleMat.opacity = sparkleLife;
      if (sparkleLife <= 0.01) sparklePoints.visible = false;
    }
  };

  return { snowmanSpeechAnchor, interactables, triggerGiftBurst, closeAllGifts, updatePolaroidPhotos, updateAnimation };
}

function getResponsiveCameraGoal(width, height) {
  const aspect = width / Math.max(height, 1);
  if (aspect < 0.75) {
    return {
      pos: new THREE.Vector3(1.05, 3.9, 18.8),
      target: new THREE.Vector3(0.95, 2.45, 0)
    };
  }
  return {
    pos: new THREE.Vector3(0.55, 3.6, 11.3),
    target: new THREE.Vector3(0.55, 3.05, 0)
  };
}

function mountChristmas3D(container, options = {}) {
  if (!container) return null;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  } catch (_) {
    return null;
  }

  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;
  const goal = getResponsiveCameraGoal(width, height);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 160);
  camera.position.copy(goal.pos);

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.touchAction = "none";
  renderer.domElement.style.userSelect = "none";
  renderer.domElement.style.webkitUserSelect = "none";
  container.style.touchAction = "none";
  container.appendChild(renderer.domElement);

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.42;
  pmremGenerator.dispose();

  const rig = buildChristmasScene(scene, renderer.capabilities.getMaxAnisotropy(), options.initialPhotos || [], false);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(goal.target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enableRotate = true;
  controls.enableZoom = true;
  controls.enablePan = false;
  controls.rotateSpeed = 0.9;
  controls.zoomSpeed = 0.95;
  controls.minDistance = 5.5;
  controls.maxDistance = 24;
  controls.minPolarAngle = 0.25;
  controls.maxPolarAngle = Math.PI / 2 - 0.06;
  controls.autoRotate = false;
  controls.autoRotateSpeed = 0.5;
  controls.touches = {
    ONE: THREE.TOUCH.ROTATE,
    TWO: THREE.TOUCH.DOLLY_ROTATE
  };
  controls.update();

  // Click gift boxes & Polaroids directly on 3D tree (hỗ trợ cả chuột lẫn cảm ứng điện thoại)
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const activePointers = new Set();
  let wasMultiTouch = false;
  let downX = 0;
  let downY = 0;
  let lastHover = 0;
  renderer.domElement.addEventListener("pointerdown", (e) => {
    activePointers.add(e.pointerId);
    if (activePointers.size > 1) {
      wasMultiTouch = true;
    } else {
      wasMultiTouch = false;
      downX = e.clientX;
      downY = e.clientY;
    }
  });
  renderer.domElement.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const now = performance.now();
    if (now - lastHover < 70) return;
    lastHover = now;
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(rig.interactables, true);
    renderer.domElement.style.cursor = hits.length > 0 ? "pointer" : "grab";
  });
  renderer.domElement.addEventListener("pointercancel", (e) => {
    activePointers.delete(e.pointerId);
    if (activePointers.size === 0) wasMultiTouch = false;
  });
  renderer.domElement.addEventListener("pointerup", (e) => {
    activePointers.delete(e.pointerId);
    if (wasMultiTouch) {
      if (activePointers.size === 0) wasMultiTouch = false;
      return;
    }
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > 10) return;
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(rig.interactables, true);
    if (hits.length === 0) return;
    const data = hits[0].object.userData;
    if (data.interactType === "gift") {
      const idx = Number(data.giftIndex || 0);
      rig.triggerGiftBurst(idx);
      if (typeof options.onGiftClick === "function") options.onGiftClick(idx);
    } else if (data.interactType === "photo") {
      const idx = Number(data.photoIndex || 0);
      if (typeof options.onPhotoClick === "function") options.onPhotoClick(idx);
    }
  });

  window.addEventListener("resize", () => {
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  const _anchorPos = new THREE.Vector3();
  const bubbleEl = options.speechBubbleEl || null;
  const startMs = performance.now();
  let lastMs = startMs;

  function projectSnowmanBubble() {
    if (!bubbleEl || bubbleEl.classList.contains("hidden")) return;
    rig.snowmanSpeechAnchor.getWorldPosition(_anchorPos);
    _anchorPos.project(camera);
    if (_anchorPos.z > 1) {
      bubbleEl.style.opacity = "0";
      return;
    }
    const vw = container.clientWidth || window.innerWidth;
    const vh = container.clientHeight || window.innerHeight;
    const rawX = ((_anchorPos.x + 1) / 2) * vw;
    const rawY = ((-_anchorPos.y + 1) / 2) * vh;
    const padX = vw < 500 ? 96 : 132;
    bubbleEl.style.left = Math.round(Math.max(padX, Math.min(vw - padX, rawX))) + "px";
    bubbleEl.style.top = Math.round(Math.max(96, Math.min(vh - 110, rawY))) + "px";
    bubbleEl.style.opacity = "1";
  }

  function animate() {
    requestAnimationFrame(animate);
    if (document.visibilityState === "hidden") return;
    const now = performance.now();
    const dt = (now - lastMs) / 1000;
    const elapsed = (now - startMs) / 1000;
    lastMs = now;
    controls.update();
    rig.updateAnimation(elapsed, dt);
    renderer.render(scene, camera);
    projectSnowmanBubble();
  }
  animate();

  return {
    setAutoRotate(val) {
      controls.autoRotate = Boolean(val);
    },
    resetCamera() {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const g = getResponsiveCameraGoal(w, h);
      camera.position.copy(g.pos);
      controls.target.copy(g.target);
      controls.update();
    },
    triggerGiftBurst: rig.triggerGiftBurst,
    closeAllGifts: rig.closeAllGifts,
    updatePolaroidPhotos: rig.updatePolaroidPhotos
  };
}

window.Christmas3D = {
  mount: mountChristmas3D,
  SEED_POLAROIDS,
  generateSeedPhotoDataUrl
};
window.dispatchEvent(new CustomEvent("christmas3d:ready"));
