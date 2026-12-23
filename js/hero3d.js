/* Decorative Three.js scene. The catalog works fully if this fails to load. */
(async () => {
  const canvas = document.querySelector('#hero-canvas');
  const toggle = document.querySelector('#motion-toggle');
  let THREE;
  let renderer;
  try {
    THREE = await import('https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js');
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch (error) {
    console.warn('3D hero unavailable:', error.message);
    return; // the CSS gradient behind the canvas stays visible
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 50);
  camera.position.z = 9;

  scene.add(new THREE.HemisphereLight(0xffffff, 0x4c1d95, 2));
  const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
  keyLight.position.set(4, 5, 6);
  scene.add(keyLight);

  const group = new THREE.Group();
  scene.add(group);
  const material = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.25, metalness: 0.35 });
  const shapes = [
    [new THREE.TorusKnotGeometry(1, 0.34, 160, 24), 0xf472b6, [0, 0, 0]],
    [new THREE.IcosahedronGeometry(0.65, 0), 0x22d3ee, [2.3, 1.5, -0.5]],
    [new THREE.TorusGeometry(0.6, 0.22, 24, 64), 0xfacc15, [-2.2, 1.4, -1]],
    [new THREE.SphereGeometry(0.5, 48, 48), 0xfb923c, [2.1, -1.6, 0]],
    [new THREE.OctahedronGeometry(0.65), 0x4ade80, [-2.1, -1.5, 0]],
  ].map(([geometry, color, position]) => {
    const mesh = new THREE.Mesh(geometry, material(color));
    mesh.position.set(...position);
    group.add(mesh);
    return mesh;
  });

  const dots = new Float32Array(600).map(() => (Math.random() - 0.5) * 12);
  const dotGeometry = new THREE.BufferGeometry();
  dotGeometry.setAttribute('position', new THREE.BufferAttribute(dots, 3));
  const stars = new THREE.Points(dotGeometry, new THREE.PointsMaterial({ color: 0xffffff, size: 0.04 }));
  scene.add(stars);

  const pointer = { x: 0, y: 0 };
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !reducedMotion.matches;
  let visible = true;
  let frame = 0;
  let time = 0;
  let last = 0;

  function draw() {
    shapes.forEach((mesh, i) => {
      mesh.rotation.x = time * (0.25 + i * 0.05);
      mesh.rotation.y = time * (0.35 + i * 0.04);
      if (i) mesh.position.y += Math.sin(time * 1.4 + i) * 0.0025;
    });
    group.rotation.y += (pointer.x * 0.35 - group.rotation.y) * 0.05;
    group.rotation.x += (pointer.y * 0.2 - group.rotation.x) * 0.05;
    stars.rotation.y = time * 0.03;
    renderer.render(scene, camera);
  }

  function loop(now) {
    time += Math.min((now - last) / 1000, 0.05);
    last = now;
    draw();
    frame = requestAnimationFrame(loop);
  }

  // Run only when wanted and on screen.
  function sync() {
    cancelAnimationFrame(frame);
    if (playing && visible && !document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(loop);
    }
    toggle.textContent = playing ? 'Pause 3D animation' : 'Play 3D animation';
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.position.z = Math.max(9, 8.5 / camera.aspect); // keep shapes inside narrow screens
    camera.updateProjectionMatrix();
    draw();
  }

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(canvas);
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('pointermove', (e) => {
    pointer.x = e.clientX / window.innerWidth - 0.5;
    pointer.y = e.clientY / window.innerHeight - 0.5;
  }, { passive: true });
  toggle.addEventListener('click', () => { playing = !playing; sync(); });
  toggle.hidden = false;
  canvas.dataset.ready = 'true';
  sync();
})();
