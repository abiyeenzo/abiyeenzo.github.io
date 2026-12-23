import {
  ACESFilmicToneMapping, DirectionalLight, ExtrudeGeometry, Group, MathUtils, Mesh, MeshStandardMaterial,
  PCFShadowMap, Path, PerspectiveCamera, PMREMGenerator, Raycaster, Scene, Shape, Vector2, WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { OUTLINE, HOLE } from './glyph.js';
import { face } from './faces.js';

const PLATES = [
  ['interface', '#dbe7ee', .15, .35], ['application', '#1b78ad', .25, .3], ['reseau', '#0c3f5c', .45, .35],
  ['langage', '#b9c9d2', .75, .32], ['noyau', '#b06a3b', .85, .3],
];
const THICK = .62;
const smooth = (x) => { x = MathUtils.clamp(x, 0, 1); return x * x * (3 - 2 * x); };

export function createScene(canvas, { reduced, force, onPick }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: force });
  const gl = renderer.getContext(), info = gl.getExtension('WEBGL_debug_renderer_info');
  const gpu = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  if (!force && /swiftshader|llvmpipe|softpipe|basic render/i.test(gpu)) {
    renderer.dispose();
    throw new Error('rendu logiciel');
  }
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), .03).texture;
  scene.environmentIntensity = .75;
  const camera = new PerspectiveCamera(30, 1, .1, 80);
  const sun = new DirectionalLight('#fff3e6', 2.6);
  sun.position.set(-5, 9, 9); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 5; sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 30 });
  scene.add(sun);

  const shape = new Shape(OUTLINE.map((p) => new Vector2(...p)));
  shape.holes.push(new Path(HOLE.map((p) => new Vector2(...p))));
  const geometry = new ExtrudeGeometry(shape, { depth: THICK - .12, bevelEnabled: true, bevelThickness: .06, bevelSize: .06, bevelOffset: -.06, bevelSegments: 4 });

  const root = new Group(), stack = new Group();
  root.add(stack); scene.add(root);
  const plates = PLATES.map(([name, color, metalness, roughness], i) => {
    const base = { metalness, roughness };
    const cap = new MeshStandardMaterial({ ...base, map: face(name) });
    const mesh = new Mesh(geometry, [cap, new MeshStandardMaterial({ ...base, color })]);
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.userData.layer = i;
    const holder = new Group();
    mesh.position.set(-5, -3.5, 0);
    holder.add(mesh); stack.add(holder);
    return holder;
  });

  let target = 0, p = 0, wide = true, raf = 0, last = 0, visible = true, spin = 0;
  const pointer = new Vector2(), tilt = new Vector2();
  let drag = null, dragX = 0, ratio = 2, slow = 0;

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    wide = w / h > 1;
    renderer.setPixelRatio(Math.min(devicePixelRatio, w < 700 ? 1.6 : 2, ratio));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // le bloc occupe la moitié droite sur grand écran, la moitié haute sur téléphone
    if (wide) camera.setViewOffset(w, h, -w * .2, h * .01, w, h);
    else camera.setViewOffset(w, h, 0, h * .235, w, h);
    const half = Math.tan(MathUtils.degToRad(15));
    camera.position.set(0, 0, Math.max(wide ? 12.6 / (2 * half * camera.aspect * .56) : 11.4 / (2 * half * camera.aspect * .92), 21));
    camera.updateProjectionMatrix();
    wake();
  }

  function pose(t) {
    const open = smooth(p), depth = Math.max(0, p - 1), gap = MathUtils.lerp(THICK + .025, 2.15, open);
    plates.forEach((g, i) => {
      const gone = smooth((depth - i) * 1.15);
      g.position.z = (depth - i) * gap * open + (2 - i) * gap * (1 - open) - THICK / 2 + gone * 11;
      g.position.y = gone * 2.5;
      const near = open * (1 - Math.min(1, Math.abs(depth - i)));
      g.scale.setScalar(1 + near * .05);
      g.rotation.z = open * (i - depth) * -.1;
      g.visible = gone < .995;
    });
    const idle = reduced ? 0 : Math.sin(t * .00045);
    stack.rotation.set(0, 0, open * .32 + dragX * open);
    root.rotation.set(MathUtils.lerp(-.2, -.92, open) + tilt.y * .1, MathUtils.lerp(-.52 + idle * .1, -.1, open) + tilt.x * .16 + dragX * (1 - open), 0);
    root.scale.setScalar(MathUtils.lerp(wide ? .98 : .92, wide ? .84 : .74, open));
    root.position.y = MathUtils.lerp(0, wide ? .9 : .7, open);
  }

  function frame(now) {
    raf = 0;
    const raw = now - last, dt = Math.min(50, raw || 16); last = now;
    // sur une machine qui peine, on baisse la définition avant la fluidité
    slow = raw > 30 && raw < 400 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 25 && ratio > .75 && !force) { slow = 0; ratio = ratio > 1 ? 1 : .75; resize(); }
    const k = reduced ? 1 : 1 - Math.exp(-dt / 130);
    p += (target - p) * k;
    tilt.lerp(pointer, k * .5);
    if (!drag) { dragX += spin; spin *= .93; dragX *= Math.abs(spin) < .002 ? .97 : 1; }
    pose(now); renderer.render(scene, camera);
    const still = Math.abs(target - p) < .0005 && tilt.distanceTo(pointer) < .001 && Math.abs(dragX) < .001 && !drag;
    if (visible && !document.hidden && (!still || (!reduced && p < .98))) raf = requestAnimationFrame(frame);
  }
  function wake() { if (!raf && visible) { raf = requestAnimationFrame(frame); } }

  const ray = new Raycaster(), ndc = new Vector2();
  const pick = (e) => {
    const b = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    return ray.intersectObjects(plates.filter((g) => g.visible), true)[0]?.object.userData.layer;
  };
  if (matchMedia('(hover: hover)').matches) {
    addEventListener('pointermove', (e) => {
      if (!reduced) pointer.set((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
      if (drag) { spin = (e.clientX - drag.x) * .006; dragX += spin; drag.x = e.clientX; drag.moved += Math.abs(spin); }
      else if (e.target === canvas) canvas.style.cursor = pick(e) === undefined ? '' : 'grab';
      wake();
    }, { passive: true });
    canvas.addEventListener('pointerdown', (e) => { if (pick(e) !== undefined) { drag = { x: e.clientX, moved: 0 }; canvas.style.cursor = 'grabbing'; } });
    addEventListener('pointerup', (e) => { if (drag && drag.moved < .02) onPick(pick(e)); drag = null; wake(); });
  }

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake(); }).observe(canvas);
  document.addEventListener('visibilitychange', wake);
  resize(); pose(0); renderer.render(scene, camera);

  return { go(v) { target = v; wake(); }, jump(v) { target = p = v; pose(0); renderer.render(scene, camera); } };
}
