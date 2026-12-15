document.querySelectorAll('[data-scroll-steps]').forEach(guide => {
  const counter = guide.querySelector('.scroll-steps-counter');
  const rows = Array.from(guide.querySelectorAll('.scroll-steps-list > li'));
  if (!counter || !rows.length) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const width = Math.max(2, String(rows.length).length);
  counter.style.setProperty('--step-digit-count', width);
  const digits = Array.from({ length: width }, () => {
    const slot = document.createElement('span');
    slot.className = 'scroll-steps-digit';
    counter.append(slot);
    return slot;
  });
  let active = -1;
  let renderedPair;
  let frame = null;

  const numberAt = index => String(index + 1).padStart(width, '0');

  const render = () => {
    frame = null;
    const style = getComputedStyle(counter);
    const pinned = style.position === 'sticky';
    const digitSize = parseFloat(style.fontSize);
    // Match the divider to the visible top of a resting digit, just below the clip edge.
    const line = pinned ? parseFloat(style.top) + digitSize * .18 : window.innerHeight * .5;
    const distance = Math.min(digitSize * .65, window.innerHeight * .24);
    const start = line + distance / 2;
    let next = 0;
    let phase = 1;

    for (let index = 1; index < rows.length; index++) {
      const top = rows[index].getBoundingClientRect().top;
      if (top > start) break;
      next = index;
      phase = Math.min(1, (start - top) / distance);
    }

    const current = phase >= .5 ? next : next - 1;
    const rolling = pinned && !motion.matches && phase > 0 && phase < 1;
    const activeRow = rolling ? next : current;
    if (activeRow !== active) {
      rows[active]?.removeAttribute('data-active');
      rows[activeRow].setAttribute('data-active', '');
      active = activeRow;
    }

    const from = numberAt(rolling ? next - 1 : current);
    const to = numberAt(rolling ? next : current);
    const pair = from + ':' + to;
    counter.style.setProperty('--step-roll', phase);
    if (pair === renderedPair) return;
    renderedPair = pair;

    digits.forEach((slot, index) => {
      if (slot.textContent === to[index] && from[index] === to[index]) return;
      const incoming = document.createElement('span');
      incoming.textContent = to[index];
      slot.replaceChildren(incoming);
      if (from[index] === to[index]) return;
      const outgoing = document.createElement('span');
      outgoing.textContent = from[index];
      outgoing.className = 'scroll-steps-outgoing';
      incoming.className = 'scroll-steps-incoming';
      slot.prepend(outgoing);
    });
  };

  const schedule = () => {
    if (frame === null) frame = requestAnimationFrame(render);
  };
  guide.setAttribute('data-enhanced', '');
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  motion.addEventListener('change', schedule);
  window.addEventListener('pageshow', schedule);
  window.addEventListener('load', schedule, { once: true });
  document.fonts?.ready.then(schedule);
  render();
});
