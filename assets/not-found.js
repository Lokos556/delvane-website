(() => {
  const title = document.querySelector('h1');
  let en = /-en(?:\/|\.|$)/.test(location.pathname);
  try { en ||= localStorage.getItem('delvane-edition-language') === 'en'; } catch {}
  if (en) {
    document.documentElement.lang = 'en';
    document.title = '404 – Page not found | Delvane';
    document.querySelector('p').innerHTML = '<span>Room 404 doesn’t exist.</span> <span>The guest just texted to say they’re standing outside the door.</span> <span><a href="/index-en">Back to the homepage</a></span>';
    document.querySelector('nav > a').href = '/index-en';
  }

  // Polar lettering. Every pair of angles paints one arc, clockwise from 3 o’clock.
  // The left and right fours intersect each orbit at different angles.
  const strokes = [
    [-18,18,162,198],
    [-43,43,136,223],
    [-56,56,123,236],
    [-65,66,113,246],
    [-76,-7,9,78,102,168,190,256],
    [215,325,36,144],
    [230,311,11,25,51,130,155,162],
    [242,298,0,35,64,116,145,163],
    [260,279,-6,34,147,198],
    [-11,31,149,209],
    [-15,5,13,28,144,216],
    [-18,-2,12,26,139,221],
    [-21,-7,11,25,136,169,198,225],
    [-24,-11,11,23,139,154,157,169,195,222],
    [-26,-14,10,22,142,148,158,170,187,219],
    [-27,-17,-11,20,160,171,181,217],
    [-29,21,161,171,177,196],
    [-30,27,162,171,173,188],
    [-31,31,163,184],
    [-30,-12,8,29,163,180],
    [-28,-20,8,16,20,28,164,176],
    [-27,-26,7,15,26,27,165,173]
  ];
  const tau = 2 * Math.PI;
  const rad = Math.PI / 180;
  const quad = t => t < .5 ? 2*t*t : 1 - 2*(1-t)**2;
  const curves = [quad, t => t < .5 ? 4*t**3 : 1 - 4*(1-t)**3, t => .5 - .5*Math.cos(Math.PI*t)];
  const rings = strokes.map((angles, i) => ({
    radius: 73.6 + i * 18.71,
    angles: angles.map(a => a * rad),
    angle: 0
  }));
  const guides = document.createElement('canvas');
  const ink = document.createElement('canvas');
  const grid = guides.getContext('2d');
  const pen = ink.getContext('2d');
  if (!grid || !pen) return;
  for (const layer of [guides, ink]) layer.setAttribute('aria-hidden', 'true');
  title.replaceChildren(guides, ink);
  title.classList.add('ready');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const green = getComputedStyle(title).color;

  // Rasterize the fine rails only on resize. The moving layer has just
  // one stroke per frame, independent of the number of segments.
  function size() {
    const pixels = Math.min(2200, Math.round(guides.getBoundingClientRect().width * Math.max(devicePixelRatio, 1.25)));
    if (!pixels) return;
    for (const ctx of [grid, pen]) {
      ctx.canvas.width = ctx.canvas.height = pixels;
      ctx.setTransform(pixels/1092, 0, 0, pixels/1092, pixels/2, pixels/2);
      ctx.strokeStyle = green;
    }
    grid.globalAlpha = .42;
    grid.lineWidth = .75;
    grid.beginPath();
    for (let i = -3; i <= 25; ++i) {
      const radius = 73.6 + i * 18.71;
      grid.moveTo(radius, 0);
      grid.arc(0, 0, radius, 0, tau);
    }
    grid.stroke();
    pen.lineWidth = 6;
    pen.lineCap = 'round';
    draw();
  }
  function draw() {
    pen.clearRect(-546, -546, 1092, 1092);
    pen.beginPath();
    for (const {radius, angle, angles} of rings) {
      for (let j = 0; j < angles.length; j += 2) {
        const a = angles[j] + angle;
        pen.moveTo(radius * Math.cos(a), radius * Math.sin(a));
        pen.arc(0, 0, radius, a, angle + angles[j + 1]);
      }
    }
    pen.stroke();
  }

  // One clock keeps every arc on the same frame. A manual return always
  // takes the shortest route from the last frame the visitor actually saw.
  let frame, start, duration, recalling, last;
  function tick(now) {
    // Do not skip ahead if the compositor stalls or the tab loses focus.
    start += Math.max(0, now - last - 1000/30);
    last = now;
    const age = Math.max(0, now - start);
    if (age < duration) {
      const t = age / duration;
      const weight = recalling ? (1-t)**3 : 1-quad(t);
      for (const ring of rings) ring.angle = ring.from * weight;
    } else {
      for (const ring of rings) {
        const phase = (age - duration) % (ring.period + 2500);
        ring.angle = phase < ring.period ? ring.turn * ring.ease(phase/ring.period) : 0;
      }
    }
    draw();
    frame = requestAnimationFrame(tick);
  }
  function begin(recall = false) {
    const now = performance.now();
    if (recall && (reduce.matches || (recalling && now - start < duration))) return;
    cancelAnimationFrame(frame);
    recalling = recall;
    duration = recall ? 1100 : 2500;
    start = now;
    last = now;
    for (const ring of rings) {
      const a = ring.angle;
      ring.from = recall ? Math.atan2(Math.sin(a), Math.cos(a)) : (Math.random() - .5) * 80 * rad;
      ring.angle = reduce.matches ? 0 : ring.from;
      const laps = Math.random() < .4 ? 2 : 1;
      ring.period = (Math.random() < .3 ? 75000 : 50000) * laps;
      ring.turn = (Math.random() < .5 ? tau : -tau) * laps;
      ring.ease = curves[Math.floor(Math.random() * curves.length)];
    }
    draw();
    if (!reduce.matches && !document.hidden) frame = requestAnimationFrame(tick);
  }
  const recall = () => begin(true);
  for (const link of document.links) {
    link.addEventListener('pointerenter', recall);
    link.addEventListener('focus', recall);
  }
  title.addEventListener('pointerdown', recall);
  reduce.addEventListener('change', () => begin());
  window.addEventListener('resize', size);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(frame);
    } else if (!reduce.matches) {
      frame = requestAnimationFrame(tick);
    }
  });
  size();
  begin();
})();
