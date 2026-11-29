/* บัตร VIP 3D หน้า VIP — "Interactive 3D Product Showcase" (Three.js r160) · ลูน่า 30 พ.ย. 69
   - วางทับภาพบัตรเดิมใน .vip-shot-hero (ภาพเดิมยังอยู่เป็นสำรอง) · ไม่แตะข้อความ/ปุ่ม
   - ลาก/ปัดแนวนอนเพื่อหมุนบัตร (เลื่อนหน้าแนวตั้งได้ตามปกติ) · เมาส์ชี้ = บัตรเอียงตาม + แสงวาวกวาด
   - ไม่โหลดถ้า: ลดภาพเคลื่อนไหว / ประหยัดเน็ต / ไม่มี WebGL2 · วาดเฉพาะตอนอยู่ในจอ */
const fig = document.querySelector('.vip-shot-hero');
const mq = q => window.matchMedia && window.matchMedia(q).matches;
const ok = fig && !mq('(prefers-reduced-motion: reduce)') && !(navigator.connection && navigator.connection.saveData) &&
  (() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } })();
if (ok) boot().catch(e => { console.warn('vip3d ปิด:', e && e.message); const c = fig.querySelector('.vip3d'); if (c) c.remove(); fig.classList.remove('v3d-on'); });

function faceTexture(THREE, back) {
  const W = 1024, H = 640, c = document.createElement('canvas'); c.width = W * 2; c.height = H * 2;   // วาดละเอียด 2 เท่า (เดิมเบลอ/แตก)
  const g = c.getContext('2d'); g.scale(2, 2);
  const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#0d3a22'); bg.addColorStop(.55, '#041d12'); bg.addColorStop(1, '#010a06');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  // เส้นไลม์โค้งแบบแบรนด์
  g.lineCap = 'round';
  [[.95, 26, .9], [.8, 12, .55], [.66, 6, .35]].forEach(([k, lw, a]) => { g.strokeStyle = `rgba(183,240,0,${a})`; g.lineWidth = lw; g.shadowColor = '#B7F000'; g.shadowBlur = 30;
    g.beginPath(); g.moveTo(W * .25, H * 1.05); g.bezierCurveTo(W * .55, H * (1.1 - k * .4), W * .8, H * (1 - k * .6), W * 1.05, H * (1 - k * .95)); g.stroke(); });
  g.shadowBlur = 0;
  // ลายเส้นละเอียด
  g.globalAlpha = .07; g.strokeStyle = '#B7F000'; g.lineWidth = 1;
  for (let i = -H; i < W; i += 18) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + H, H); g.stroke(); } g.globalAlpha = 1;
  g.textBaseline = 'alphabetic';
  if (!back) {
    // ชิป
    const cg = g.createLinearGradient(80, 250, 200, 340); cg.addColorStop(0, '#e9ff8a'); cg.addColorStop(1, '#8fbf00');
    g.fillStyle = cg; g.beginPath(); g.roundRect(84, 236, 128, 96, 16); g.fill();
    g.strokeStyle = 'rgba(5,46,22,.55)'; g.lineWidth = 3; for (const y of [268, 300]) { g.beginPath(); g.moveTo(84, y); g.lineTo(212, y); g.stroke(); } g.beginPath(); g.moveTo(148, 236); g.lineTo(148, 332); g.stroke();
    g.font = 'italic 800 96px Prompt, sans-serif'; g.fillStyle = '#ffffff'; g.fillText('OASIS', 84, 150);
    g.fillStyle = '#C8FF1A'; g.shadowColor = '#B7F000'; g.shadowBlur = 22; g.fillText('PARK', 84 + g.measureText('OASIS ').width, 150); g.shadowBlur = 0;
    g.font = '700 40px Prompt, sans-serif'; g.fillStyle = 'rgba(255,255,255,.85)'; g.fillText('NKN PETROLEUM · BANGCHAK', 88, 196);
    g.font = 'italic 800 120px Prompt, sans-serif'; g.fillStyle = '#C8FF1A'; g.shadowColor = '#B7F000'; g.shadowBlur = 30; g.fillText('VIP', 84, 560); g.shadowBlur = 0;
    g.font = '700 44px Prompt, sans-serif'; g.fillStyle = 'rgba(255,255,255,.9)'; g.fillText('MEMBER', 380, 556);
  } else {
    g.font = 'italic 800 72px Prompt, sans-serif'; g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.fillText('OASIS', W / 2 - 110, H / 2 + 20);
    g.fillStyle = '#C8FF1A'; g.fillText('PARK', W / 2 + 120, H / 2 + 20);
    g.font = '600 30px Prompt, sans-serif'; g.fillStyle = 'rgba(255,255,255,.6)'; g.fillText('LINE OA @087rhavv', W / 2, H / 2 + 90);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

async function boot() {
  const base = new URL('../vendor/', import.meta.url).href;
  const [THREE, { RoomEnvironment }] = await Promise.all([import(base + 'three.module.min.js'), import(base + 'three-addons/environments/RoomEnvironment.js')]);
  if (document.fonts) await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]);

  const canvas = document.createElement('canvas'); canvas.className = 'vip3d'; canvas.setAttribute('aria-hidden', 'true');
  fig.insertBefore(canvas, fig.firstChild);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setClearColor(0, 0); renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, .1, 50); camera.position.set(0, 0, 7.4);
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;

  // บัตรขอบมน (สัดส่วนบัตรมาตรฐาน 85.6×54) + ขอบไลม์โลหะ
  const w = 3.4, h = 2.14, r = .16, sh = new THREE.Shape();
  sh.moveTo(-w / 2 + r, -h / 2); sh.lineTo(w / 2 - r, -h / 2); sh.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); sh.lineTo(w / 2, h / 2 - r); sh.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  sh.lineTo(-w / 2 + r, h / 2); sh.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); sh.lineTo(-w / 2, -h / 2 + r); sh.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  const geo = new THREE.ExtrudeGeometry(sh, { depth: .05, bevelEnabled: true, bevelThickness: .02, bevelSize: .02, bevelSegments: 4, curveSegments: 12 });
  geo.translate(0, 0, -.025);
  const edge = new THREE.MeshPhysicalMaterial({ color: '#B7F000', metalness: .9, roughness: .2, clearcoat: 1, emissive: '#2a4000', emissiveIntensity: .6 });
  const card = new THREE.Mesh(geo, edge);
  const faceMat = (back) => new THREE.MeshPhysicalMaterial({ map: faceTexture(THREE, back), metalness: .2, roughness: .34, clearcoat: .5, clearcoatRoughness: .18, envMapIntensity: .5 });
  const plane = new THREE.PlaneGeometry(w - .02, h - .02);
  const front = new THREE.Mesh(plane, faceMat(false)); front.position.z = .048;
  const back = new THREE.Mesh(plane, faceMat(true)); back.rotation.y = Math.PI; back.position.z = -.048;
  // แสงวาวกวาด: แถบเฉียงบนผืนขนาดเท่าหน้าบัตร เลื่อนด้วย offset (ไม่ล้นออกนอกบัตร)
  const gl = document.createElement('canvas'); gl.width = gl.height = 512; const gg = gl.getContext('2d');
  const gr = gg.createLinearGradient(160, 512, 352, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.5, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  gg.fillStyle = gr; gg.fillRect(0, 0, 512, 512);
  const glareTex = new THREE.CanvasTexture(gl); glareTex.wrapS = glareTex.wrapT = THREE.ClampToEdgeWrapping;
  const glare = new THREE.Mesh(plane, new THREE.MeshBasicMaterial({ map: glareTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  glare.position.z = .052;
  const glareClip = new THREE.Group(); glareClip.add(glare);
  const group = new THREE.Group(); group.add(card, front, back, glareClip); scene.add(group);
  scene.add(new THREE.HemisphereLight('#c8ffd8', '#021a10', .6));
  const key = new THREE.PointLight('#ffffff', 22, 20, 2); key.position.set(3, 3, 5); scene.add(key);
  const rim = new THREE.PointLight('#B7F000', 60, 20, 2); rim.position.set(-4, -2, 2); scene.add(rim);
  // วงแหวนแสงใต้บัตร
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.6, .012, 8, 128), new THREE.MeshBasicMaterial({ color: new THREE.Color('#B7F000'), toneMapped: false, transparent: true }));
  ring.rotation.x = -Math.PI / 2.15; ring.position.y = -1.3; scene.add(ring);

  function resize() { const b = fig.getBoundingClientRect(); if (!b.width) return; renderer.setPixelRatio(Math.min(2.5, (devicePixelRatio || 1) * 1.6)); /* เรนเดอร์ละเอียดกว่าจอแล้วย่อ = ขอบคม */ renderer.setSize(b.width, b.height, false); camera.aspect = b.width / b.height; camera.position.z = camera.aspect < 1.2 ? 7.6 : 6.4; camera.updateProjectionMatrix(); }
  new ResizeObserver(resize).observe(fig); resize();

  // โต้ตอบ: ลากแนวนอนหมุน / ชี้เอียง
  const S = { ry: -.5, vy: 0, tx: 0, ty: 0, mx: 0, my: 0, intro: 0 };
  let dragX = null;
  canvas.style.touchAction = 'pan-y';
  canvas.addEventListener('pointerdown', e => { dragX = e.clientX; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing'; });
  canvas.addEventListener('pointermove', e => {
    const b = canvas.getBoundingClientRect(); S.tx = (e.clientX - b.left) / b.width * 2 - 1; S.ty = (e.clientY - b.top) / b.height * 2 - 1;
    if (dragX != null) { const d = e.clientX - dragX; dragX = e.clientX; S.vy = d * .012; S.ry += d * .012; }
  });
  const up = () => { dragX = null; canvas.style.cursor = 'grab'; }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('pointerleave', () => { S.tx = 0; S.ty = 0; });
  canvas.style.cursor = 'grab';

  let visible = true, last = performance.now(), t = 0;
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(fig);
  (function frame(now) {
    requestAnimationFrame(frame);
    if (!visible || document.hidden) { last = now; return; }
    const dt = Math.min(.05, (now - last) / 1000); last = now; t += dt;
    S.intro = Math.min(1, S.intro + dt * .7); const ie = 1 - Math.pow(1 - S.intro, 3);
    if (dragX == null) { S.vy *= .94; S.ry += S.vy + dt * .35 * (1 - Math.min(1, Math.abs(S.vy) * 20)); }
    S.mx += (S.tx - S.mx) * Math.min(1, dt * 4); S.my += (S.ty - S.my) * Math.min(1, dt * 4);
    group.rotation.set(-.12 + S.my * .25 + Math.sin(t * .9) * .04, S.ry + S.mx * .35 - (1 - ie) * 2.4, Math.sin(t * .7) * .03);
    group.position.y = Math.sin(t * 1.3) * .08 + (1 - ie) * -1.2;
    group.scale.setScalar(.85 + ie * .15);
    glareTex.offset.x = 1.1 - ((t * .3) % 1.6) * 1.4 - S.mx * .25; glare.material.opacity = .26 + S.mx * .1;
    ring.scale.setScalar(1 + Math.sin(t * 2) * .03); ring.material.opacity = ie;
    renderer.render(scene, camera);
  })(last);
  requestAnimationFrame(() => fig.classList.add('v3d-on'));
}
