/* ฉาก 3D ฮีโร่หน้าแรก — "ปั๊มนีออนยามค่ำ" (Three.js r160 + GSAP ScrollTrigger) · ลูน่า 30 พ.ย. 69
   - ชั้นตกแต่งล้วน: ไม่แตะข้อความ/ราคา/ปุ่ม · ถ้าโหลดไม่ได้หรือเครื่องไม่ไหว = เว็บเหมือนเดิม (ภาพฮีโร่ + พื้นหลัง Fuel Flow)
   - ไม่โหลดเลยถ้า: ลดภาพเคลื่อนไหว / ประหยัดเน็ต / ไม่มี WebGL2 / เครื่องแรมน้อย
   - ระดับคุณภาพ: high (คอม) = bloom แสงเรือง + ความละเอียดสูง · mid (มือถือ) = ไม่มี bloom ความละเอียดพอดี
   - เฝ้าความลื่น: ถ้าเฟรมตก ลดคุณภาพเอง (ปิด bloom → ลดความละเอียด) ถ้ายังไม่ไหว หยุดวาดค้างภาพนิ่งไว้
   - วาดเฉพาะตอนฮีโร่อยู่ในจอและแท็บเปิดอยู่ */
const hero = document.querySelector('.hero.layered');
const mq = q => window.matchMedia && window.matchMedia(q).matches;
const conn = navigator.connection || {};
const ok = hero && !mq('(prefers-reduced-motion: reduce)') && !conn.saveData &&
  !(navigator.deviceMemory && navigator.deviceMemory < 3) &&
  (() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } })();

if (ok) boot().catch(err => { console.warn('hero3d ปิด:', err && err.message); fallback(); });

function fallback() {
  document.documentElement.classList.remove('h3d-on');
  const c = hero && hero.querySelector('.hero3d'); if (c) c.remove();
}

function loadScript(src) {
  return new Promise((res, rej) => { if (src.includes('ScrollTrigger') ? window.ScrollTrigger : window.gsap) return res(); const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('โหลด ' + src + ' ไม่ได้')); document.head.appendChild(s); });
}

async function boot() {
  const base = new URL('../vendor/', import.meta.url).href;
  const [THREE, { RoomEnvironment }] = await Promise.all([
    import(base + 'three.module.min.js'),
    import(base + 'three-addons/environments/RoomEnvironment.js'),
    loadScript(base + 'gsap.min.js').then(() => loadScript(base + 'ScrollTrigger.min.js'))
  ]);
  const gsap = window.gsap, ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);

  const touch = mq('(pointer: coarse)');
  const high = !touch && innerWidth >= 1024 && (navigator.hardwareConcurrency || 8) >= 4;
  let dprCap = high ? 1.75 : 1.25;

  // ---------- เรนเดอร์ ----------
  const canvas = document.createElement('canvas');
  canvas.className = 'hero3d'; canvas.setAttribute('aria-hidden', 'true');
  hero.insertBefore(canvas, hero.firstChild);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !high, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1;
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x021a10, 0.028);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 120);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  // ---------- วัสดุ ----------
  const LIME = new THREE.Color('#B7F000');
  const neon = (c = LIME, k = 2.2) => new THREE.MeshBasicMaterial({ color: c.clone().multiplyScalar(k), toneMapped: false });
  const M = {
    body: new THREE.MeshStandardMaterial({ color: '#0c1a13', metalness: .75, roughness: .28, envMapIntensity: .9 }),
    under: new THREE.MeshStandardMaterial({ color: '#8f9c92', metalness: .1, roughness: .7, emissive: '#0a140d', envMapIntensity: .25 }),
    pump: new THREE.MeshStandardMaterial({ color: '#101c16', metalness: .6, roughness: .22, envMapIntensity: 1.2 }),
    island: new THREE.MeshStandardMaterial({ color: '#1b2620', metalness: .2, roughness: .7, envMapIntensity: .3 }),
    neon: neon(), neonSoft: neon(LIME, 1.3), white: neon(new THREE.Color('#ffffff'), .95),
    screen: neon(new THREE.Color('#6bffb8'), .75)
  };
  const box = (w, h, d, m, x = 0, y = 0, z = 0, p) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); (p || station).add(o); return o; };

  // ---------- ปั๊ม ----------
  const station = new THREE.Group(); scene.add(station);
  const CW = 15, CD = 7, CY = 4.3;
  box(CW, .55, CD, M.body, 0, CY, 0);                             // หลังคา
  box(CW - .3, .02, CD - .3, M.under, 0, CY - .29, 0);            // ฝ้าใต้หลังคา
  const edges = [box(CW + .06, .08, .08, M.neon, 0, CY - .22, CD / 2), box(CW + .06, .08, .08, M.neon, 0, CY - .22, -CD / 2),
    box(.08, .08, CD, M.neon, CW / 2, CY - .22, 0), box(.08, .08, CD, M.neon, -CW / 2, CY - .22, 0),
    box(CW + .06, .05, .05, M.neonSoft, 0, CY + .24, CD / 2)];
  // ป้ายชื่อหน้าหลังคา
  const sign = document.createElement('canvas'); sign.width = 2048; sign.height = 192;
  const sg = sign.getContext('2d');
  const drawSign = () => { sg.clearRect(0, 0, 2048, 192); sg.font = 'italic 800 128px Prompt, sans-serif'; sg.textAlign = 'right'; sg.textBaseline = 'middle';
    sg.shadowColor = '#B7F000'; sg.shadowBlur = 10; sg.fillStyle = '#ffffff'; sg.fillText('OASIS', 1520, 100); sg.fillStyle = '#C8FF1A'; sg.fillText('PARK', 1980, 100); signTex.needsUpdate = true; };
  const signTex = new THREE.CanvasTexture(sign); signTex.colorSpace = THREE.SRGBColorSpace; signTex.anisotropy = 8;
  const signMesh = new THREE.Mesh(new THREE.PlaneGeometry(CW * .62, CW * .62 * 96 / 1024), new THREE.MeshBasicMaterial({ map: signTex, transparent: true }));
  signMesh.position.set(CW * .05, CY + .02, CD / 2 + .03); station.add(signMesh);
  drawSign(); if (document.fonts) document.fonts.ready.then(drawSign);
  // ไฟดาวน์ไลท์ใต้หลังคา
  const downs = [];
  for (let i = -2; i <= 2; i++) for (const z of [-1.6, 1.6]) downs.push(box(.9, .03, .35, M.white, i * 2.8, CY - .31, z));
  // เสา
  for (const x of [-4.5, 4.5]) for (const z of [-1.7, 1.7]) { box(.36, CY, .36, M.body, x, CY / 2, z); box(.05, CY - .6, .05, M.neonSoft, x + .19, CY / 2, z + .19); }
  // ตู้จ่าย 3 ชุด
  const screens = [];
  for (const x of [-4.5, 0, 4.5]) {
    box(1.1, .22, 3.2, M.island, x, .11, 0);
    for (const z of [-.75, .75]) {
      box(.62, 1.75, .42, M.pump, x, .22 + .875, z);
      screens.push(box(.44, .34, .02, M.screen, x, 1.55, z + .215));
      box(.64, .05, .44, M.neon, x, .22 + 1.76, z);
      box(.04, 1.2, .44, M.neonSoft, x + .33, .9, z);
    }
  }
  // (เอาป้ายเสาสูงออก 30 พ.ย.: ไปอยู่หลังหัวข้อบนจอกว้าง ดูเป็นรอยเลอะ)

  // เงาสะท้อนบนพื้นเปียก: สำเนากลับหัว + พื้นกึ่งโปร่ง (ถูกกว่าการสะท้อนจริง 2 เท่า)
  const mirror = station.clone(); mirror.scale.y = -1; scene.add(mirror);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), new THREE.MeshStandardMaterial({ color: '#03130b', metalness: .55, roughness: .38, transparent: true, opacity: .94, envMapIntensity: .4 }));
  ground.rotation.x = -Math.PI / 2; scene.add(ground);
  // เส้นช่องจอด
  for (const x of [-6.75, -2.25, 2.25, 6.75]) { const l = new THREE.Mesh(new THREE.PlaneGeometry(.06, 9), M.neonSoft); l.rotation.x = -Math.PI / 2; l.position.set(x, .01, 1.2); scene.add(l); }

  // ---------- โชว์สินค้า 3D: หยดน้ำมันไลม์ลอยหมุน (เอาเมาส์ชี้/ลากหมุนได้) ----------
  const pts = []; for (let i = 0; i <= 40; i++) { const p = i / 40; pts.push(new THREE.Vector2(Math.pow(Math.sin(Math.PI * p), 1.05) * Math.pow(1 - p, .55) * .78, p * 1.9)); }
  const drop = new THREE.Mesh(new THREE.LatheGeometry(pts, 64), new THREE.MeshPhysicalMaterial({ color: '#B7F000', metalness: .35, roughness: .08, clearcoat: 1, clearcoatRoughness: .05, emissive: '#2c4200', emissiveIntensity: .45, envMapIntensity: 1.3 }));
  drop.geometry.translate(0, -.95, 0);
  const dropG = new THREE.Group(); dropG.add(drop); scene.add(dropG);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.05, .025, 8, 96), M.neon); ring.rotation.x = -Math.PI / 2; scene.add(ring);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.4, .012, 8, 96), M.neonSoft); ring2.rotation.x = -Math.PI / 2; scene.add(ring2);

  // ---------- แสง ----------
  scene.add(new THREE.HemisphereLight('#7dffb0', '#020a06', .35));
  const under = [];
  for (const x of [-4.5, 0, 4.5]) { const l = new THREE.PointLight('#f2ffe0', 0, 11, 1.6); l.position.set(x, CY - .6, .5); scene.add(l); under.push(l); }
  const dropLight = new THREE.PointLight('#B7F000', 0, 7, 1.8); scene.add(dropLight);

  // แสงเรืองแบบสไปรต์ (แทน bloom บนมือถือ)
  const gc = document.createElement('canvas'); gc.width = gc.height = 128;
  const gg = gc.getContext('2d'), gr = gg.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.25, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); gg.fillStyle = gr; gg.fillRect(0, 0, 128, 128);
  const glowTex = new THREE.CanvasTexture(gc);
  const glow = (c, s, x, y, z, o = .5) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: c, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); sp.scale.set(s, s, 1); sp.position.set(x, y, z); scene.add(sp); return sp; };
  const halos = [glow('#B7F000', 26, 0, CY - .3, 2.6, high ? .12 : .2), glow('#B7F000', 5, 0, 0, 0, .55)];

  // ละอองแสงลอย
  const N = high ? 260 : 120, pa = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { pa[i * 3] = (Math.random() - .5) * 30; pa[i * 3 + 1] = Math.random() * 8; pa[i * 3 + 2] = (Math.random() - .5) * 18; }
  const dust = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pa, 3)),
    new THREE.PointsMaterial({ color: '#d6ff5a', size: .06, map: glowTex, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false }));
  scene.add(dust);

  // ---------- bloom (คอมเท่านั้น) ----------
  let composer = null, bloom = null;
  if (high) {
    try {
      const [{ EffectComposer }, { RenderPass }, { UnrealBloomPass }, { OutputPass }] = await Promise.all(['EffectComposer', 'RenderPass', 'UnrealBloomPass', 'OutputPass'].map(n => import(base + 'three-addons/postprocessing/' + n + '.js')));
      composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }));   // samples = ลบรอยหยักขอบ (ภาพคม)
      composer.addPass(new RenderPass(scene, camera));
      bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), .3, .3, 1.05);   // แรง .3 รัศมี .3 เฉพาะแสงที่สว่างเกิน 1 (นีออน) — เดิมแรงจนฟุ้งทั้งจอ composer.addPass(bloom);
      composer.addPass(new OutputPass());
      // พื้นหลังโปร่งใส: ให้ฉากมีพื้นทึบสีเดียวกับเว็บ (bloom ไม่รองรับอัลฟา)
      scene.background = new THREE.Color('#021a10');
    } catch (e) { composer = null; }
  }

  // ---------- จัดเฟรมกล้องตามจอ ----------
  const S = { intro: 0, scroll: 0, mx: 0, my: 0, tx: 0, ty: 0, power: 0, spin: 0, hover: 0 };
  const shots = () => {
    const asp = hero.clientWidth / Math.max(1, hero.clientHeight), wide = asp > 1.05, shift = Math.max(0, asp - 1.5) * 3;
    return wide ? {   // คอม: ปั๊มอยู่ฝั่งขวา ข้อความฝั่งซ้าย
      from: [-26, 10, 34], a: [-14.5, 2.6, 17], b: [-5.5, 1.8, 9], la: [-5 - shift, 2.7, 0], lb: [.6 - shift * .5, 2.4, -.5], drop: [-2.2, 1.6, 6.2], fov: 36 }
      : {             // มือถือ: ปั๊มอยู่ครึ่งล่างใต้ปุ่ม
      from: [0, 14, 40], a: [0, 5.2, 25], b: [1.4, 3, 13], la: [0, 6.4, 0], lb: [0, 4.2, 0], drop: [3, 1.4, 5.2], fov: 46 };
  };
  let F = shots();
  const v3 = (a) => new THREE.Vector3(...a), A = new THREE.Vector3(), B = new THREE.Vector3(), L = new THREE.Vector3();

  function resize() {
    const w = hero.clientWidth, h = hero.clientHeight; if (!w || !h) return;
    const dpr = Math.min(devicePixelRatio || 1, dprCap);
    renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
    if (composer) { composer.setPixelRatio(dpr); composer.setSize(w, h); }
    camera.aspect = w / h; F = shots(); camera.fov = F.fov; camera.updateProjectionMatrix();
    dropG.position.set(...F.drop); ring.position.set(F.drop[0], .02, F.drop[2]); ring2.position.copy(ring.position); dropLight.position.set(F.drop[0], 1.4, F.drop[2] + .6);
    halos[1].position.set(F.drop[0], .05, F.drop[2]);
  }
  new ResizeObserver(resize).observe(hero); resize();

  // ---------- อินโทรแบบภาพยนตร์: กล้องโฉบเข้า ไฟปั๊มทยอยติด ----------
  const edgeMats = edges.map(e => e.material);
  M.neon.color.setScalar(0); M.neonSoft.color.setScalar(0); M.white.color.setScalar(0); M.screen.color.setScalar(0);
  const tl = gsap.timeline({ delay: .15 });
  tl.to(S, { intro: 1, duration: 2.8, ease: 'expo.out' }, 0)
    .to(M.neon.color, { r: LIME.r * 2.2, g: LIME.g * 2.2, b: LIME.b * 2.2, duration: .5, ease: 'steps(3)' }, .35)
    .to(M.neonSoft.color, { r: LIME.r * 1.3, g: LIME.g * 1.3, b: LIME.b * 1.3, duration: .6 }, .6)
    .to(M.white.color, { r: .95, g: .95, b: .95, duration: .4, ease: 'steps(2)' }, .9)
    .to(S, { power: 1, duration: 1.2, ease: 'power2.out' }, .9)
    .to(M.screen.color, { r: .42 * .75, g: .75, b: .72 * .75, duration: .6 }, 1.3);
  void edgeMats;

  // ---------- เลื่อนหน้า = กล้องเคลื่อน (GSAP ScrollTrigger แบบ scrub นุ่ม) ----------
  gsap.to(S, { scroll: 1, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .9 } });

  // ---------- เมาส์/นิ้ว ----------
  addEventListener('pointermove', e => { S.tx = e.clientX / innerWidth * 2 - 1; S.ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let drag = null;
  canvas.addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(ndc, camera); const hit = ray.intersectObject(drop).length > 0;
    gsap.to(S, { hover: hit ? 1 : 0, duration: .5, overwrite: 'auto' }); canvas.style.cursor = hit ? 'grab' : '';
    if (drag != null) { S.spin += (e.clientX - drag) * .012; drag = e.clientX; }
  });
  canvas.addEventListener('pointerdown', e => { if (S.hover > .5 && e.pointerType === 'mouse') { drag = e.clientX; canvas.style.cursor = 'grabbing'; } else if (e.pointerType !== 'mouse') gsap.to(S, { spin: S.spin + Math.PI * 2, duration: 1.4, ease: 'power3.out' }); });
  addEventListener('pointerup', () => { drag = null; });

  // ---------- วนเฟรม (เฉพาะตอนมองเห็น) + เฝ้าความลื่น ----------
  let visible = true, alive = true, last = performance.now(), acc = 0, frames = 0, checks = 0, t = 0;
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(hero);
  document.addEventListener('visibilitychange', () => { last = performance.now(); });
  const draw = () => (composer ? composer.render() : renderer.render(scene, camera));
  function frame(now) {
    if (!alive) return;
    requestAnimationFrame(frame);
    if (!visible || document.hidden) { last = now; return; }
    const dt = Math.min(.05, (now - last) / 1000); last = now; t += dt;
    // ความลื่น: วัดทุก 2 วิ หลังอินโทร
    // วัดหลังอินโทรจบ (ไฟติดครบแล้ว) — ถ้าต้องค้างภาพ จะค้างภาพที่สวยสมบูรณ์
    if (tl.progress() === 1) { acc += dt; frames++; if (acc > 2) { const fps = frames / acc; acc = 0; frames = 0; checks++;
      if (fps < 40 && bloom) { composer = null; bloom = null; scene.background = null; }
      else if (fps < 34 && dprCap > 1) { dprCap = 1; resize(); }
      else if (fps < 22 && checks > 3) { alive = false; return; } } }   // เครื่องไม่ไหวจริง: หยุดวาด ค้างภาพสุดท้ายไว้ (ไม่สลับภาพกลางทาง หน้าไม่กระโดด)
    S.mx += (S.tx - S.mx) * Math.min(1, dt * 3); S.my += (S.ty - S.my) * Math.min(1, dt * 3);
    const k = S.scroll;
    A.lerpVectors(v3(F.a), v3(F.b), k); A.lerpVectors(v3(F.from), A, S.intro);
    L.lerpVectors(v3(F.la), v3(F.lb), k);
    camera.position.set(A.x + S.mx * .9, A.y - S.my * .45, A.z); camera.lookAt(L.x + S.mx * .4, L.y - S.my * .2, L.z);
    // หยดน้ำมัน: ลอย หมุน ขยายเมื่อชี้
    dropG.position.y = F.drop[1] + Math.sin(t * 1.6) * .12;
    drop.rotation.y = t * .6 + S.spin; drop.rotation.z = Math.sin(t * .8) * .08 + S.mx * .15;
    dropG.scale.setScalar(1 + S.hover * .14 + k * .1);
    ring.scale.setScalar(1 + Math.sin(t * 2) * .05); ring2.rotation.z = t * .4;
    dropLight.intensity = (8 + Math.sin(t * 3) * 2 + S.hover * 6) * S.power;
    under.forEach((l, i) => { l.intensity = (18 + Math.sin(t * 7 + i) * (S.power < 1 ? 8 : 0)) * S.power; });
    halos[0].material.opacity = (composer ? 0 : .1) * S.power * (1 - k * .85); halos[1].material.opacity = .35 * (1 - k * .6);
    // ละอองลอยขึ้นช้าๆ
    const p = dust.geometry.attributes.position.array; for (let i = 1; i < p.length; i += 3) { p[i] += dt * .25; if (p[i] > 8) p[i] = 0; } dust.geometry.attributes.position.needsUpdate = true;
    draw();
  }
  requestAnimationFrame(frame);
  // พร้อมแล้ว: ซ่อนภาพฮีโร่เดิม (ภาพประกอบ) ให้ฉาก 3D เป็นพื้นหลัง
  requestAnimationFrame(() => document.documentElement.classList.add('h3d-on'));
}
