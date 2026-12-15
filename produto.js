const steps = document.querySelectorAll('.roi-steps button');
steps.forEach(step => {
  const description = step.querySelector('strong').nextSibling;
  const span = document.createElement('span');
  span.className = 'step-description';
  span.textContent = description.textContent;
  description.replaceWith(span);
  step.addEventListener('click', () => {
    steps.forEach(item => {
      item.setAttribute('aria-pressed', String(item === step));
      document.getElementById(item.getAttribute('aria-controls')).hidden = item !== step;
    });
  });
});
;(() => {
  const mobile = matchMedia('(max-width: 767px) and (prefers-reduced-motion: no-preference)');
  document.querySelectorAll('#radar .roi-strip').forEach((row, index) => {
    const cards = [...row.children];
    const track = document.createElement('div');
    track.className = 'roi-track';
    const reverse = index === 1;
    if (reverse) track.style.animationDirection = 'reverse';
    let animation, startX, startTime, pointer, timer;

    function update() {
      clearTimeout(timer);
      pointer = undefined;
      if (!mobile.matches) {
        if (animation) {
          animation.cancel();
          animation = null;
          row.replaceChildren(...cards);
          row.classList.remove('is-moving');
        }
        return;
      }
      row.scrollLeft = 0;
      row.classList.add('is-moving');
      const copies = cards.map(card => {
        const copy = card.cloneNode(true);
        copy.setAttribute('aria-hidden', 'true');
        return copy;
      });
      track.replaceChildren(...cards, ...copies);
      row.replaceChildren(track);
      animation = track.getAnimations()[0];
    }

    row.addEventListener('pointerdown', event => {
      if (!animation || !event.isPrimary || event.button !== 0) return;
      clearTimeout(timer);
      pointer = event.pointerId;
      row.setPointerCapture(pointer);
      animation.pause();
      startTime = animation.currentTime || 0;
      startX = event.clientX;
    });
    row.addEventListener('pointermove', event => {
      if (!animation || pointer !== event.pointerId) return;
      const duration = animation.effect.getTiming().duration;
      const delta = (event.clientX - startX) * (reverse ? 1 : -1);
      const time = startTime + delta * duration / (track.getBoundingClientRect().width / 2);
      animation.currentTime = (time % duration + duration) % duration;
    });
    row.addEventListener('lostpointercapture', event => {
      if (event.pointerId !== pointer) return;
      pointer = undefined;
      timer = setTimeout(() => animation?.play(), 650);
    });
    mobile.addEventListener('change', update);
    update();
  });
})();

// On phones and tablets the animated images work without native playback controls.
if (matchMedia('(min-width: 1025px) and (pointer: fine)').matches && !navigator.maxTouchPoints) {
  document.querySelectorAll('img[data-desktop-video]').forEach(image => {
    const video = document.createElement('video');
    video.muted = video.defaultMuted = video.loop = video.playsInline = true;
    video.disablePictureInPicture = video.disableRemotePlayback = true;
    video.style.pointerEvents = 'none';
    video.setAttribute('aria-label', image.alt);
    video.src = image.dataset.desktopVideo;
    function fallback() {
      if (video.isConnected) video.replaceWith(image);
    }
    video.addEventListener('playing', () => {
      video.id = image.id;
      image.replaceWith(video);
    }, { once: true });
    video.addEventListener('error', fallback);
    function resume() {
      if (!document.hidden && video.paused) video.play().catch(fallback);
    }
    video.addEventListener('pause', resume);
    document.addEventListener('visibilitychange', resume);
    resume();
  });
}
