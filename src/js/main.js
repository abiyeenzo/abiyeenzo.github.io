const stage = document.querySelector('.descent');
if (stage) {
  const canvas = stage.querySelector('canvas');
  const steps = [...stage.querySelectorAll('.step')];
  const links = [...stage.querySelectorAll('.depth a')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const force = new URLSearchParams(location.search).has('rendu');
  const poster = stage.querySelector('img');
  let scene, still = false, current = -1;
  const show = () => {
    if (!still || current < 0) return;
    stage.querySelector('source').srcset = `/assets/pile/m${current}.webp`;
    poster.src = `/assets/pile/d${current}.webp`;
  };

  // 0 = accueil, 1 à 5 = couches ; chaque étape garde un palier pour la lecture
  const tall = matchMedia('(max-aspect-ratio: 1/1), (max-width: 760px)');
  const progress = () => {
    const from = innerHeight * (tall.matches ? 1 : .9), span = innerHeight * (tall.matches ? .3 : .6);
    return steps.slice(1).reduce((v, s) => v + Math.min(1, Math.max(0, (from - s.getBoundingClientRect().top) / span)), 0);
  };
  let ticking = false, shown = 0;
  const update = () => {
    ticking = false;
    const v = progress(), i = Math.round(v);
    if (i !== current) {
      current = i;
      stage.dataset.layer = i;
      steps.forEach((s, k) => s.classList.toggle('on', k === i));
      links.forEach((a, k) => (k + 1 === i ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current')));
    }
    if (i !== shown) { shown = i; show(); }
    scene?.go(reduced ? i : v);
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  stage.classList.add('live');
  update();

  // sans 3D, chaque couche a son image déjà rendue
  const fallback = () => { still = true; stage.classList.add('still'); show(); };
  const load = async () => {
    try {
      await document.fonts.ready;
      const { createScene } = await import('./scene.js');
      scene = createScene(canvas, { reduced, force, onPick: (i) => i !== undefined && steps[i + 1].scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }) });
      scene.jump(progress());
      stage.classList.add('ready');
          } catch { fallback(); }
  };
  if (navigator.connection?.saveData) fallback();
  else {
    if (document.readyState === 'complete') load();
    else addEventListener('load', load, { once: true });
  }
}
