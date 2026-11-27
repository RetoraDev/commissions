(function () {
  function shuffle(array) {
    for (var i = array.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var temp = array[i];
      array[i] = array[j];
      array[j] = temp;
    }
    return array;
  }

  let items = [
    { src: './images/itch-io-link.png', title: 'Interactive Commissions Table. Visit <a href="https://retora.itch.io/commissions" target="_blank">https://retora.itch.io/commissions</a> or scan de QR' },
    ...shuffle([
      { src: './images/fresh-and-sexy.png', title: 'Fresh And Sexy', nsfw: true },
      { src: './images/a-cow-girl.png', title: 'A Cow Girl', nsfw: true },
      { src: './images/a-cow-girl-palette.png', title: 'A Cow Girl (palette)', nsfw: true },
      { src: './images/lineless-portrait.png', title: 'Lineless Style Portrait' },
      { src: './images/pink-haired-girl-palette.png', title: 'Pink Haired Girl (palette)' },
      { src: './images/python-machine-learning.gif', title: 'Python Machine Learning' },
      { src: './images/lady-of-red.png', title: 'Lady Of Red' },
      { src: './images/lady-of-red-palette.png', title: 'Lady Of Red (palette)' },
      { src: './images/breasts-color-study.png', title: 'Breasts Color Study', nsfw: true },
      { src: './images/pixel-art-nsfw-palette.png', title: 'Pixel Art NSFW Palette' },
      { src: './images/konoha-ninja-1.png', title: 'Konoha Ninja' },
      { src: './images/konoha-ninja-2.png', title: 'Konoha Ninja' },
      { src: './images/ayaka.png', title: 'Call Her Ayaka' },
      { src: './images/ayaka-recolored.png', title: 'Call Her Ayaka (Recolored)' },
      { src: './images/schoolgirl.png', title: '64x64 School Girl' },
      { src: './images/give-me-a-huge-like.png', title: 'Give Me A Huge Like!', nsfw: true },
      { src: './images/yet-another-miku-representation.png', title: 'Yet Another Miku Representation' },
      { src: './images/sticker-style-face.gif', title: 'Sticker Style Face' },
      { src: './images/halloween-anim.gif', title: 'Suika-chan. A loop made for Halloween' },
      { src: './images/its-heart-shaped.png', timelapseSrc: './images/its-heart-shaped-timelapse.mp4', title: 'It\'s heart-shaped', nsfw: true },
      { src: './images/furry-commission.png', title: 'A furry commission I made' },
      { src: './images/ridiculous-woman-proportions-practice.png', timelapseSrc: './images/ridiculous-woman-proportions-practice-timelapse.webm', title: 'Ridiculous Woman Proportions Practice', nsfw: true },
      { src: './images/lips-practice.png', timelapseSrc: './images/lips-timelapse.mp4', title: 'Lips Practice' },
      { src: './images/blonde-girl.png', timelapseSrc: './images/blonde-girl-timelapse.mp4', title: 'Blonde Girl', nsfw: true },
      { src: './images/elf-girl-nsfw.png', title: 'Elf Girl NSFW', nsfw: true },
      { src: './images/commission.png', timelapseSrc: './images/commission_timelapse.mp4', title: 'A commission I made' },
      { src: './images/elf-butt.png', title: 'Elf Butt', nsfw: true },
      { src: './images/nude.png', title: 'Nude', nsfw: true },
      { src: './images/nude-tick-line.png', timelapseSrc: './images/nude-tick-line-timelapse.webm', title: 'Tick Line Style Nude', nsfw: true },
      { src: './images/boxer.png', title: 'Boxer Girl', nsfw: true },
      { src: './images/ash.png', title: 'A commission I made', nsfw: true },
      { src: './images/just... stay....gif', title: 'Just... Stay...' },
      { src: './images/Layla.png', timelapseSrc: './images/Layla_timelapse.webm', title: 'Layla' },
      { src: './images/Mizuki_And_Sumire.png', timelapseSrc: './images/Mizuki_And_Sumire_timelapse.mp4', title: 'Mizuki & Sumire' },
      { src: './images/sfw.png', title: ':)' },
      { src: './images/nsfw.png', title: '7v7', nsfw: true },
      { src: './images/sprite 2.png', title: 'This one was a bonus for a commission I made' },
      { src: './images/silica.png', title: 'A commission' },
      { src: './images/sprite_with_scanlines.png', title: 'Another commission' },
      { src: './images/cartoon-style-commission.png', timelapseSrc: './images/cartoon-style-commission-timelapse.webm', title: 'Another commission, in cartoon style', nsfw: true },
      { src: './images/random-pink-haired-girl-for-practice.png', timelapseSrc: './images/random-pink-haired-girl-for-practice-timelapse.webm', title: 'Random pink-haired girl for practice', nsfw: true },
    ])
  ];

  // ---------- DOM ----------
  const hideNsfwBtn = document.getElementById('hideNsfwBtn');
  const grid = document.getElementById('imageGrid');
  const lightbox = document.getElementById('lightbox');
  const stage = document.getElementById('lightboxStage');
  const playBtn = document.getElementById('playBtn');
  const closeBtn = document.getElementById('closeBtn');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const counter = document.getElementById('counter');
  const lightboxTitleBand = document.getElementById('lightboxTitleBand');
  const lightboxTitleInner = document.getElementById('lightboxTitleInner');
  const timelapse = document.getElementById('timelapse');
  const timelapseVideo = document.getElementById('timelapseVideo');
  const timelapseClose = document.getElementById('timelapseCloseBtn');

  let currentIndex = 0;
  let isOpen = false;
  let isAnimating = false;
  let playTimelapseHandler;

  const revealed = new Set();
  const ANIM_DURATION = 260;
  const ANIM_EASING = 'cubic-bezier(0.2, 0.9, 0.3, 1)';

  const EYE_OFF_HTML = `
    Click To Reveal
  `;

  // ---------- HELPERS ----------
  function readLBPadding() {
    const cs = getComputedStyle(document.documentElement);
    const probe = document.createElement('div');
    probe.style.position = 'absolute';
    probe.style.visibility = 'hidden';
    probe.style.height = cs.getPropertyValue('--lb-pad-top').trim();
    probe.style.width = cs.getPropertyValue('--lb-pad-x').trim();
    document.body.appendChild(probe);
    const topPx = probe.getBoundingClientRect().height || 0;
    const xPx = probe.getBoundingClientRect().width || 0;
    probe.style.height = cs.getPropertyValue('--lb-pad-bottom').trim();
    const bottomPx = probe.getBoundingClientRect().height || 0;
    document.body.removeChild(probe);
    return { top: topPx, bottom: bottomPx, x: xPx };
  }

  // Computes fit scale for an img element given its current wrap dimensions
  function computeFitScale(img, wrap) {
    const pad = readLBPadding();
    const availW = Math.max(1, wrap.clientWidth - pad.x * 2);
    const availH = Math.max(1, wrap.clientHeight - pad.top - pad.bottom);
    const nw = img.naturalWidth || img.width || 1;
    const nh = img.naturalHeight || img.height || 1;
    return Math.min(availW / nw, availH / nh);
  }

  // ---------- MARQUEE ----------
  function setupMarquee(bandEl, text) {
    bandEl.classList.remove('marquee');
    const inner = bandEl.querySelector('.marquee-inner') || bandEl;
    inner.textContent = text;
    inner.style.transform = '';
    requestAnimationFrame(() => {
      const cw = bandEl.clientWidth;
      const tw = inner.scrollWidth;
      if (tw > cw && cw > 0) {
        inner.innerHTML = text + ('&nbsp;'.repeat(8)) + text;
        bandEl.classList.add('marquee');
      }
    });
  }

  // ---------- BUILD GRID ----------
  function buildGrid() {
    grid.innerHTML = '';
    items.forEach((item, index) => {
      const card = document.createElement('div');
      card.className = 'card';
      if (item.nsfw) card.classList.add('nsfw');
      if (item.nsfw && revealed.has(index)) card.classList.add('revealed');
      card.dataset.index = index;
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Open image ${index + 1}${item.title ? ': ' + item.title : ''}`);

      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.title || `pixel artwork ${index + 1}`;
      img.loading = 'lazy';
      card.appendChild(img);

      if (item.nsfw) {
        const toggle = document.createElement('button');
        toggle.className = 'nsfw-toggle';
        toggle.setAttribute('aria-label', 'Reveal NSFW image');
        toggle.innerHTML = EYE_OFF_HTML;
        toggle.addEventListener('click', (e) => {
          e.stopPropagation();
          revealed.add(index);
          card.classList.add('revealed');
          const lbSlide = stage.querySelector(`.lightbox-slide[data-index="${index}"]`);
          if (lbSlide) lbSlide.classList.add('revealed');
        });
        card.appendChild(toggle);
      }

      if (item.title) {
        const band = document.createElement('div');
        band.className = 'title-band';
        const inner = document.createElement('span');
        inner.className = 'marquee-inner';
        inner.textContent = item.title;
        band.appendChild(inner);
        card.appendChild(band);
        requestAnimationFrame(() => setupMarquee(band, item.title));
      }

      card.addEventListener('click', (e) => {
        if (e.target.closest('.nsfw-toggle')) return;
        openLightbox(index);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(index);
        }
      });

      grid.appendChild(card);
    });
  }

  // ---------- LIGHTBOX SLIDE ----------
  // Builds the DOM but does NOT attach zoom yet.
  function createSlide(index) {
    const item = items[index];
    const slide = document.createElement('div');
    slide.className = 'lightbox-slide';
    if (item.nsfw) slide.classList.add('nsfw');
    if (item.nsfw && revealed.has(index)) slide.classList.add('revealed');
    slide.dataset.index = index;
    slide.dataset.timelapse = item.timelapseSrc || null;

    const zoomWrap = document.createElement('div');
    zoomWrap.className = 'zoom-wrap';

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.title || `pixel artwork ${index + 1}`;
    img.draggable = false;
    zoomWrap.appendChild(img);

    slide.appendChild(zoomWrap);

    if (item.nsfw) {
      const toggle = document.createElement('button');
      toggle.className = 'lightbox-nsfw-toggle';
      toggle.setAttribute('aria-label', 'Reveal NSFW image');
      toggle.innerHTML = EYE_OFF_HTML;
      toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        revealed.add(index);
        slide.classList.add('revealed');
        const card = grid.querySelector(`.card[data-index="${index}"]`);
        if (card) card.classList.add('revealed');
      });
      slide.appendChild(toggle);
    }

    return slide;
  }

  function setCounter() {
    counter.textContent = `${currentIndex + 1} / ${items.length}`;
  }

  function updateTitleBand(index) {
    const item = items[index];
    if (item.title) {
      lightboxTitleBand.classList.add('visible');
      lightboxTitleInner.textContent = item.title;
      requestAnimationFrame(() => {
        lightboxTitleBand.classList.remove('marquee');
        lightboxTitleInner.style.transform = '';
        const cw = lightboxTitleBand.clientWidth;
        const tw = lightboxTitleInner.scrollWidth;
        if (tw > cw && cw > 0) {
          lightboxTitleInner.innerHTML = item.title + ('&nbsp;'.repeat(8)) + item.title;
          lightboxTitleBand.classList.add('marquee');
        } else {
          lightboxTitleInner.textContent = item.title;
        }
      });
    } else {
      lightboxTitleBand.classList.remove('visible');
      lightboxTitleBand.classList.remove('marquee');
      lightboxTitleInner.textContent = '';
    }
  }

  function openLightbox(index) {
    currentIndex = index;
    stage.innerHTML = '';
    const slide = createSlide(index);
    stage.appendChild(slide);
    setCounter();
    updateTitleBand(index);
    lightbox.classList.add('open');
    isOpen = true;
    document.body.style.overflow = 'hidden';
    closeBtn.focus({ preventScroll: true });
    // Attach zoom; it computes fit scale on image load
    attachZoom(slide);
    checkTimelapse(slide, index);
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    isOpen = false;
    document.body.style.overflow = '';
    stage.innerHTML = '';
    lightboxTitleBand.classList.remove('visible', 'marquee');
    closeBtn.blur();
    const card = grid.querySelector(`.card[data-index="${currentIndex}"]`);
    if (card) card.focus({ preventScroll: true });
  }

  // ---------- TIMELAPSE ----------
  function checkTimelapse(slide, index) {
    if (slide.dataset.timelapse != "null") {
      playBtn.style.display = 'flex';
      
      if (playTimelapseHandler) {
        playBtn.removeEventListener('click', playTimelapseHandler);
      }
      
      playTimelapseHandler = function () {
        playTimelapse(slide, index);
      };
      
      playBtn.addEventListener('click', playTimelapseHandler);
    } else {
      playBtn.style.display = 'none';
      
      if (playTimelapseHandler) {
        playBtn.removeEventListener('click', playTimelapseHandler);
      }
    }
  }
  
  function playTimelapse(slide, index) {
    const src = slide.dataset.timelapse;
    
    if (!src) return;
    
    timelapseVideo.src = src;
    timelapseVideo.play();
    
    closeLightbox();
    timelapse.classList.add('open');
    
    timelapseClose.addEventListener('click', () => closeTimelapse(index), { once: true });
  }

  function closeTimelapse(index) {
    timelapseVideo.pause();
    timelapseVideo.src = '';
    timelapse.classList.remove('open');
    openLightbox(index);
  }
  
  // ---------- ZOOM ----------
  // The zoom state is stored on the slide element so we can inspect it externally
  // (slide._zoom.multiplier > 1.05 == zoomed).
  function attachZoom(slide) {
    const img = slide.querySelector('.zoom-wrap img');
    const wrap = slide.querySelector('.zoom-wrap');
    if (!img) return;

    let fitScale = 1;
    let scale = 1;
    let tx = 0, ty = 0;
    const MIN_SCALE = 1;
    const MAX_SCALE = 6;

    // Expose state for navigation guards
    slide._zoom = { get multiplier() { return scale; } };

    function apply() {
      const renderScale = fitScale * scale;
      img.style.transform = `translate(${tx}px, ${ty}px) scale(${renderScale})`;
    }

    function resetFit() {
      fitScale = computeFitScale(img, wrap);
      scale = 1;
      tx = 0; ty = 0;
      apply();
    }

    // Apply fit IMMEDIATELY if image is loaded. If not, apply as soon as possible,
    // WITHOUT a transition, so the incoming slide animates in already-fit.
    function applyFitWhenReady() {
      if (img.complete && img.naturalWidth) {
        // synchronous fit
        resetFit();
      } else {
        // best-effort early fit using attribute width (data URIs have intrinsic dims)
        // then refine on load
        const nw = img.naturalWidth || parseFloat(img.getAttribute('width')) || 1;
        const nh = img.naturalHeight || parseFloat(img.getAttribute('height')) || 1;
        if (nw > 1 && nh > 1) {
          const pad = readLBPadding();
          const availW = Math.max(1, wrap.clientWidth - pad.x * 2);
          const availH = Math.max(1, wrap.clientHeight - pad.top - pad.bottom);
          fitScale = Math.min(availW / nw, availH / nh);
          apply();
        }
        img.addEventListener('load', () => resetFit(), { once: true });
      }
    }

    // Use rAF so wrap has correct dimensions (it's already appended, but ensure layout)
    requestAnimationFrame(() => applyFitWhenReady());

    function zoomToPoint(newScale, pointX, pointY, animated) {
      newScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, newScale));
      if (newScale === scale) return;
      if (animated) img.style.transition = 'transform 0.28s ease';
      else img.style.transition = 'none';

      if (newScale === 1) {
        scale = 1; tx = 0; ty = 0;
      } else {
        const ratio = newScale / scale;
        tx = pointX - (pointX - tx) * ratio;
        ty = pointY - (pointY - ty) * ratio;
        scale = newScale;
      }
      apply();
      if (animated) setTimeout(() => { img.style.transition = 'none'; }, 300);
      pinchState.baseScale = scale;
      pinchState.baseTx = tx;
      pinchState.baseTy = ty;
    }

    // Wheel zoom (only zoom, no navigation — navigation handled at lightbox level)
    wrap.addEventListener('wheel', (e) => {
      if (!isOpen) return;
      e.preventDefault();
      const rect = wrap.getBoundingClientRect();
      const px = e.clientX - rect.left - rect.width / 2;
      const py = e.clientY - rect.top - rect.height / 2;
      const delta = e.deltaY > 0 ? -0.18 : 0.18;
      zoomToPoint(scale + delta, px, py, false);
    }, { passive: false });

    const mc = new Hammer.Manager(wrap, { touchAction: 'none' });
    const pinch = new Hammer.Pinch();
    const pan = new Hammer.Pan({ threshold: 0, pointers: 1 });
    pinch.recognizeWith(pan);
    mc.add([pinch, pan]);

    const pinchState = { baseScale: 1, baseTx: 0, baseTy: 0 };

    mc.on('pinchstart', () => {
      pinchState.baseScale = scale;
      pinchState.baseTx = tx;
      pinchState.baseTy = ty;
    });

    mc.on('pinchmove', (e) => {
      const newScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, pinchState.baseScale * e.scale));
      const ratio = newScale / pinchState.baseScale;
      const rect = wrap.getBoundingClientRect();
      const cx = e.center.x - rect.left - rect.width / 2;
      const cy = e.center.y - rect.top - rect.height / 2;
      tx = cx - (cx - pinchState.baseTx) * ratio;
      ty = cy - (cy - pinchState.baseTy) * ratio;
      scale = newScale;
      if (scale === 1) { tx = 0; ty = 0; }
      apply();
    });

    mc.on('panstart', () => {
      if (scale > 1) {
        pinchState.baseTx = tx;
        pinchState.baseTy = ty;
      }
    });

    mc.on('panmove', (e) => {
      if (scale > 1) {
        tx = pinchState.baseTx + e.deltaX;
        ty = pinchState.baseTy + e.deltaY;
        apply();
      }
    });

    const doubleTap = new Hammer.Tap({ taps: 2, interval: 320, posThreshold: 40 });
    mc.add(doubleTap);
    mc.on('tap', (e) => {
      if (e.tapCount !== 2) return;
      if (scale > 1.05) { zoomToPoint(1, 0, 0, true); return; }
      const rect = wrap.getBoundingClientRect();
      const px = e.center.x - rect.left - rect.width / 2;
      const py = e.center.y - rect.top - rect.height / 2;
      zoomToPoint(2.8, px, py, true);
    });

    const onResize = () => {
      if (!isOpen) return;
      const prevScale = scale;
      fitScale = computeFitScale(img, wrap);
      if (prevScale <= 1.05) { scale = 1; tx = 0; ty = 0; }
      apply();
    };
    window.addEventListener('resize', onResize);
    slide._cleanupZoom = () => window.removeEventListener('resize', onResize);
  }

  // Checks the current slide's zoom multiplier
  function currentSlideIsZoomed() {
    const slide = stage.querySelector('.lightbox-slide');
    if (!slide || !slide._zoom) return false;
    return slide._zoom.multiplier > 1.05;
  }

  // ---------- ANIMATE SWAP ----------
  function animateTo(newIndex, direction) {
    if (isAnimating || newIndex === currentIndex) return;
    if (newIndex < 0) newIndex = items.length - 1;
    if (newIndex >= items.length) newIndex = 0;

    isAnimating = true;
    const oldSlide = stage.querySelector('.lightbox-slide');
    const newSlide = createSlide(newIndex);
    newSlide.style.transform = `translateX(${direction > 0 ? 100 : -100}%)`;
    newSlide.style.opacity = '1';
    stage.appendChild(newSlide);

    attachZoom(newSlide);
    checkTimelapse(newSlide, newIndex);

    void newSlide.offsetWidth;

    const oldTargetX = direction > 0 ? -100 : 100;
    oldSlide.style.transition = `transform ${ANIM_DURATION}ms ${ANIM_EASING}, opacity ${ANIM_DURATION}ms ${ANIM_EASING}`;
    newSlide.style.transition = `transform ${ANIM_DURATION}ms ${ANIM_EASING}, opacity ${ANIM_DURATION}ms ${ANIM_EASING}`;
    oldSlide.style.transform = `translateX(${oldTargetX}%)`;
    oldSlide.style.opacity = '0.4';
    newSlide.style.transform = 'translateX(0%)';

    currentIndex = newIndex;
    setCounter();
    updateTitleBand(newIndex);

    const cleanup = () => {
      if (oldSlide._cleanupZoom) oldSlide._cleanupZoom();
      if (oldSlide.parentNode) oldSlide.parentNode.removeChild(oldSlide);
      newSlide.style.transition = '';
      newSlide.style.transform = '';
      newSlide.style.opacity = '';
      isAnimating = false;
    };
    newSlide.addEventListener('transitionend', cleanup, { once: true });
    setTimeout(() => { if (isAnimating) cleanup(); }, ANIM_DURATION + 80);
  }

  // ---------- TOUCH SWIPE NAVIGATION ----------
  const hammer = new Hammer(lightbox, { touchAction: 'none' });
  hammer.get('pan').set({ direction: Hammer.DIRECTION_HORIZONTAL, threshold: 8 });
  hammer.get('swipe').set({ direction: Hammer.DIRECTION_HORIZONTAL, velocity: 0.3 });

  let incomingSlide = null;
  let panActive = false;

  hammer.on('panstart', (e) => {
    if (!isOpen || isAnimating) return;
    if (e.target.closest('.lightbox-close') || e.target.closest('.lightbox-counter')
        || e.target.closest('.lightbox-nsfw-toggle') || e.target.closest('.lightbox-nav')) return;
    if (currentSlideIsZoomed()) return;
    panActive = true;
    const currentSlide = stage.querySelector('.lightbox-slide:not(.incoming)');
    if (currentSlide) currentSlide.style.transition = 'none';
    incomingSlide = null;
  });

  hammer.on('panmove', (e) => {
    if (!panActive || !isOpen || isAnimating) return;
    const deltaX = e.deltaX;
    const currentSlide = stage.querySelector('.lightbox-slide:not(.incoming)');
    if (!currentSlide) return;

    if (incomingSlide === null && Math.abs(deltaX) > 4) {
      const dir = deltaX < 0 ? 1 : -1;
      const nextIdx = (currentIndex + dir + items.length) % items.length;
      incomingSlide = createSlide(nextIdx);
      incomingSlide.classList.add('incoming');
      incomingSlide.style.transition = 'none';
      incomingSlide.style.transform = `translateX(${dir > 0 ? 100 : -100}%)`;
      incomingSlide.style.opacity = '0.85';
      stage.appendChild(incomingSlide);
      attachZoom(incomingSlide);
      checkTimelapse(incomingSlide, nextIdx);
    }
    if (!incomingSlide) return;

    const screenWidth = window.innerWidth;
    const progress = Math.min(1, Math.abs(deltaX) / screenWidth);

    currentSlide.style.transform = `translateX(${deltaX}px)`;
    currentSlide.style.opacity = String(1 - progress * 0.7);

    const dir = deltaX < 0 ? 1 : -1;
    const startPct = dir > 0 ? 100 : -100;
    incomingSlide.style.transform = `translateX(${startPct * (1 - progress)}%)`;
    incomingSlide.style.opacity = String(0.5 + progress * 0.5);
  });

  hammer.on('panend', (e) => {
    if (!panActive || !isOpen || isAnimating) { panActive = false; return; }
    panActive = false;

    const deltaX = e.deltaX;
    const velocityX = e.velocityX;
    const screenWidth = window.innerWidth;
    const threshold = Math.min(80, screenWidth * 0.18);
    const fastSwipe = Math.abs(velocityX) > 0.5;

    const currentSlide = stage.querySelector('.lightbox-slide:not(.incoming)');
    if (!currentSlide) return;

    let shouldNavigate = false;
    let dir = 0;
    if (fastSwipe) { shouldNavigate = true; dir = velocityX > 0 ? -1 : 1; }
    else if (Math.abs(deltaX) > threshold) { shouldNavigate = true; dir = deltaX > 0 ? -1 : 1; }

    if (shouldNavigate && incomingSlide) {
      isAnimating = true;
      const finalIndex = parseInt(incomingSlide.dataset.index, 10);

      incomingSlide.style.transition = `transform ${ANIM_DURATION}ms ${ANIM_EASING}, opacity ${ANIM_DURATION}ms ${ANIM_EASING}`;
      currentSlide.style.transition = `transform ${ANIM_DURATION}ms ${ANIM_EASING}, opacity ${ANIM_DURATION}ms ${ANIM_EASING}`;

      const offX = dir > 0 ? -100 : 100;
      currentSlide.style.transform = `translateX(${offX}%)`;
      currentSlide.style.opacity = '0.3';
      incomingSlide.style.transform = 'translateX(0%)';
      incomingSlide.style.opacity = '1';

      currentIndex = finalIndex;
      setCounter();
      updateTitleBand(currentIndex);

      const cleanup = () => {
        if (currentSlide._cleanupZoom) currentSlide._cleanupZoom();
        if (currentSlide.parentNode) currentSlide.parentNode.removeChild(currentSlide);
        incomingSlide.style.transition = '';
        incomingSlide.style.transform = '';
        incomingSlide.style.opacity = '';
        incomingSlide.classList.remove('incoming');
        incomingSlide = null;
        isAnimating = false;
      };
      incomingSlide.addEventListener('transitionend', cleanup, { once: true });
      setTimeout(() => { if (isAnimating) cleanup(); }, ANIM_DURATION + 80);
    } else {
      currentSlide.style.transition = `transform ${ANIM_DURATION}ms ${ANIM_EASING}, opacity ${ANIM_DURATION}ms ${ANIM_EASING}`;
      currentSlide.style.transform = 'translateX(0%)';
      currentSlide.style.opacity = '1';
      if (incomingSlide) {
        incomingSlide.style.transition = `transform ${ANIM_DURATION}ms ${ANIM_EASING}, opacity ${ANIM_DURATION}ms ${ANIM_EASING}`;
        const offX = deltaX < 0 ? 100 : -100;
        incomingSlide.style.transform = `translateX(${offX}%)`;
        incomingSlide.style.opacity = '0';
        const tmp = incomingSlide;
        setTimeout(() => {
          if (tmp && tmp.parentNode) tmp.parentNode.removeChild(tmp);
          incomingSlide = null;
        }, ANIM_DURATION);
      }
      setTimeout(() => {
        currentSlide.style.transition = '';
        currentSlide.style.transform = '';
        currentSlide.style.opacity = '';
      }, ANIM_DURATION);
    }
  });

  hammer.on('swipe', (e) => {
    if (!isOpen || isAnimating || incomingSlide) return;
    if (e.target.closest('.lightbox-close') || e.target.closest('.lightbox-counter')
        || e.target.closest('.lightbox-nsfw-toggle') || e.target.closest('.lightbox-nav')) return;
    if (currentSlideIsZoomed()) return;
    const dir = e.direction === Hammer.DIRECTION_LEFT ? 1 : -1;
    const nextIdx = (currentIndex + dir + items.length) % items.length;
    animateTo(nextIdx, dir);
  });

  // ---------- DESKTOP NAV ----------
  // Nav buttons
  prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (currentSlideIsZoomed()) return;
    animateTo(currentIndex - 1, -1);
  });
  nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (currentSlideIsZoomed()) return;
    animateTo(currentIndex + 1, 1);
  });

  // Close
  closeBtn.addEventListener('click', (e) => { e.stopPropagation(); closeLightbox(); });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target === stage) {
      const slide = e.target.closest('.lightbox-slide');
      if (!slide) closeLightbox();
    }
  });

  // Keyboard
  document.addEventListener('keydown', (e) => {
    if (!isOpen) return;
    if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); return; }
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      e.preventDefault();
      if (currentSlideIsZoomed()) return;
      animateTo(currentIndex - 1, -1);
    } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      e.preventDefault();
      if (currentSlideIsZoomed()) return;
      animateTo(currentIndex + 1, 1);
    }
  });

  // Mouse wheel navigation when NOT zoomed.
  // Note: zoom-wrap intercepts wheel for zoom; on the stage background (not over image)
  // wheel scrolls through images. Also, when scale is at fit (1x), wheel-down over the
  // image still zooms in — that's correct behavior. Navigation by wheel is enabled
  // on the lightbox background and the stage padding area.
  let wheelCooldown = 0;
  stage.addEventListener('wheel', (e) => {
    if (!isOpen || isAnimating) return;
    // Only navigate if not zoomed in — otherwise let image zoom handle it
    if (currentSlideIsZoomed()) return;
    // Also skip if the event target is inside the zoom-wrap (so wheel over image = zoom,
    // and wheel over background = navigate). Actually zoom-wrap covers the full area,
    // so we instead detect: if wheel is over an image that's zoomable, prefer zoom.
    // Simpler: only navigate if wheel over the stage area that isn't the image.
    const img = e.target.closest('.zoom-wrap img');
    if (img) {
      // Let the zoom-wrap handler deal with it (it prevents default & zooms)
      return;
    }
    e.preventDefault();
    const now = Date.now();
    if (now - wheelCooldown < 300) return;
    wheelCooldown = now;
    if (e.deltaY > 0) animateTo(currentIndex + 1, 1);
    else if (e.deltaY < 0) animateTo(currentIndex - 1, -1);
  }, { passive: false });
  
  hideNsfwBtn.addEventListener('click', () => {
    hideNsfwBtn.disabled = true;
    items = items.filter(it => !it.nsfw);
    buildGrid();
  });

  // ---------- INIT ----------
  buildGrid();
  window.addEventListener('resize', () => {
    document.querySelectorAll('.card .title-band').forEach((band) => {
      const idx = parseInt(band.closest('.card').dataset.index, 10);
      const item = items[idx];
      if (item && item.title) setupMarquee(band, item.title);
    });
    if (isOpen) updateTitleBand(currentIndex);
  });
})();