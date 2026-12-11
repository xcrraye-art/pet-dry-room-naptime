(() => {
  'use strict';

  // Coordinates belong to the pane, before the door's 3D transform.
  const left = .105, right = .895, ceiling = .111, floor = .926;
  const between = (a, b) => a + (b - a) * Math.random();
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const bright = [1, 8, 13, 6, 11, 3, 0, 9, 14];

  window.createDoorBalls = function createDoorBalls(container) {
    const balls = Array.from(container.querySelectorAll('i'), (el, i) => {
      const home = el.style.left || (25 + 3.12 * i) + '%';
      return {el, home, homeX: parseFloat(home) / 100 + .0156, i};
    });
    let width = container.clientWidth, height = container.clientHeight;
    let active = false, last = 0, time = 0, nextLook = 0;
    let tracking = balls[1] || balls[0], guided = null, hadFocus = false;
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(([entry]) => {
        width = entry.contentRect.width;
        height = entry.contentRect.height;
      }).observe(container);
    }

    function reset() {
      active = hadFocus = false;
      guided = null;
      tracking = balls[1] || balls[0];
      time = last = nextLook = 0;
      for (const b of balls) {
        Object.assign(b.el.style, {left:b.home, top:'', bottom:'', transform:''});
        b.x = b.homeX;
        b.y = .957;
      }
    }

    function begin(now) {
      last = now;
      active = true;
      width = container.clientWidth;
      height = container.clientHeight;
      for (const b of balls) {
        Object.assign(b.el.style, {left:'0', top:'0', bottom:'auto'});
        b.y = floor;
        b.vx = b.vy = b.rebounds = 0;
        b.first = true;
        b.wait = b.i === 1 ? 0 : b.i === 13 ? between(.14,.23) : between(.025,.55);
        b.phase = between(0, 2 * Math.PI);
        b.frequency = between(5, 12);
        b.steerUntil = 0;
      }
    }

    // Each pulse of air launches an individual arc. Tall arcs favour the
    // margins, leaving the centre of the pane clear around the cat's eyes.
    function launch(b, asleep) {
      const side = b.x < .5 ? -1 : 1;
      const outer = Math.abs(b.x - .5) > .185;
      const hero = b.first && (b.i === 1 || b.i === 13);
      const roll = Math.random();
      let rise = roll < .49 ? between(.09,.31) : between(.32,.56);
      if (hero || roll > (outer ? .72 : .955)) rise = between(.65,.805);
      if (asleep) rise = between(.022,.15);
      b.g = asleep ? between(2.6,4) : between(4.8,7.6);
      b.vy = -Math.sqrt(2 * b.g * rise);
      const apexTime = -b.vy / b.g;
      if (rise > .56) {
        b.vx = (.5 + side * between(.235,.372) - b.x) / apexTime;
      } else {
        b.vx = between(-.59,.59) + (.5 - b.x) * .32;
        if (asleep) b.vx *= .35;
      }
      b.first = false;
      b.rebounds = Math.random() < .44 ? 1 : 0;
      b.wait = -1;
    }

    // Give one nearby bead an impulse at the start of the paw movement.
    // The solution passes through the target and continues under gravity.
    function guide(focus) {
      const fx = clamp(focus.x, left + .02, right - .02);
      const fy = clamp(focus.y, ceiling + .025, floor - .045);
      let best = Infinity;
      for (const b of balls) {
        const distance = Math.hypot(b.x - fx, b.y - fy);
        if (distance < best) { best = distance; guided = b; }
      }
      const b = guided;
      const t = clamp(.175 + .48 * best, .175, .42);
      b.g = 5.8;
      b.vx = (fx - b.x) / t;
      if (Math.abs(b.vx) < .07) b.vx = .07 * (Math.sign(b.vx) || (fx < .5 ? 1 : -1));
      b.vy = (fy - b.y) / t - .5 * b.g * t;
      b.wait = -1;
      b.first = false;
      b.rebounds = 1;
      b.steerUntil = time + t + .08;
      tracking = b;
      nextLook = time + t + .34;
    }

    function advance(b, dt, asleep) {
      if (b.wait >= 0) {
        b.wait -= dt;
        if (b.wait >= 0) return;
        launch(b, asleep);
      }
      if (time > b.steerUntil) {
        const gust = Math.sin(b.frequency * time + b.phase);
        b.vx += (asleep ? .28 : 1.12) * gust * dt;
        b.vx *= Math.exp(-.62 * dt);
      }
      b.x += b.vx * dt;
      b.y += (b.vy + .5 * b.g * dt) * dt;
      b.vy += b.g * dt;
      if (b.x < left || b.x > right) {
        b.x = clamp(b.x, left, right);
        b.vx *= -.78;
      }
      if (b.y < ceiling) {
        b.y = ceiling;
        b.vy = Math.abs(b.vy) * .48;
      }
      if (b.y >= floor && b.vy > 0) {
        b.y = floor;
        if (b.rebounds > 0 && b.vy > .85) {
          b.rebounds--;
          b.vy *= -between(.32,.5);
          b.vx *= .8;
        } else {
          b.wait = asleep ? between(.25,1.35) : between(.015,.26);
        }
      }
    }

    function step(now, mode, focus, reduce) {
      if (!balls.length) return {x:.5, y:floor};
      const asleep = mode === 'sleep';
      if (reduce || (!asleep && mode !== 'inside' && mode !== 'play')) {
        if (active) reset();
        return {x:tracking.x, y:tracking.y};
      }
      if (!active) begin(now);
      const aiming = mode === 'play' && Number.isFinite(focus?.x) && Number.isFinite(focus?.y);
      if (aiming && !hadFocus) guide(focus);
      hadFocus = aiming;
      // Bound the catch-up after a hidden tab and keep wall impacts stable.
      let remaining = clamp((now - last) / 1000, 0, .08);
      last = now;
      while (remaining > 0) {
        const dt = Math.min(remaining, 1/100);
        time += dt;
        for (const b of balls) advance(b, dt, asleep);
        remaining -= dt;
      }
      if (time >= nextLook) {
        const score = b => b.y + Math.min(0, b.vy) * .095;
        let best = tracking;
        for (const i of bright) {
          const b = balls[i];
          if (b && score(b) < score(best)) best = b;
        }
        if (score(best) + .12 < score(tracking) || tracking.wait >= 0) {
          tracking = best;
          nextLook = time + .44;
        }
      }
      for (const b of balls) {
        b.el.style.transform = 'translate3d(' + (b.x * width).toFixed(2) + 'px,' +
          (b.y * height).toFixed(2) + 'px,0) translate(-50%,-50%)';
      }
      return {x:tracking.x, y:tracking.y};
    }

    reset();
    return {step, reset};
  };
})();
