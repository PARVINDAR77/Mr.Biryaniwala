/* ==========================================================================
   MR. BIRYANIWALA — Vanilla JavaScript Choreography & Interactions
   Zero external libraries · 60fps RAF transforms · file:// compatible
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (val, min, max) => Math.min(max, Math.max(min, val));
  const lerp = (start, end, factor) => start + (end - start) * factor;

  /* ------------------------------------------------------------------------
     DATA — Exact 8 Hero Dishes (copy, pricing, accents & dish-matched particles)
     ------------------------------------------------------------------------ */
  const DISHES = [
    {
      num: '01',
      title: 'Chicken Dum',
      italic: 'Biryani',
      fullName: 'Chicken Dum Biryani',
      category: 'SIGNATURE · DUM',
      bigWord: 'Biriyani',
      price: 23.90,
      priceText: '$23.90',
      accent: '#e8a838',
      accentLight: '#b87612',
      accentTint: '#f5ce7d',
      accentRgb: '232, 168, 56',
      desc: 'Slow-cooked chicken and saffron basmati, sealed under dough and dum-cooked until the lid is opened at your table.',
      img: 'assets/dish-01-chicken-dum-biryani.png',
      steam: true,
      origin: [50, 38],
      particles: [
        // Inner-rim burst erupting straight out of the copper handi mouth
        { src: 'assets/ing-rice.png',       rx: -0.28, ry: -0.34, size: 42, depth: 1.4, rotStart: -60, rotEnd: -22, layer: 'front', alpha: 0.98, burstDelay:  40, dur: 5.4 },
        { src: 'assets/ing-cashew.png',     rx:  0.29, ry: -0.32, size: 36, depth: 1.5, rotStart:  55, rotEnd:  18, layer: 'front', alpha: 0.96, burstDelay:  70, dur: 6.0 },
        { src: 'assets/ing-mint.png',       rx: -0.37, ry: -0.14, size: 42, depth: 1.7, rotStart: -50, rotEnd: -16, layer: 'front', alpha: 0.96, burstDelay:  95, dur: 5.8 },
        { src: 'assets/ing-cardamom.png',   rx:  0.36, ry: -0.10, size: 30, depth: 1.5, rotStart:  45, rotEnd:  24, layer: 'front', alpha: 0.92, burstDelay: 120, dur: 6.4 },
        // Outer fountain halo & back depth-of-field pieces (all above handi base)
        { src: 'assets/ing-rice.png',       rx:  0.08, ry: -0.46, size: 36, depth: 1.6, rotStart:  30, rotEnd:   8, layer: 'back',  alpha: 0.86, burstDelay: 110, dur: 5.6 },
        { src: 'assets/ing-bay-leaf.png',   rx:  0.42, ry: -0.26, size: 48, depth: 1.8, rotStart:  70, rotEnd:  26, layer: 'back',  alpha: 0.88, burstDelay: 145, dur: 6.6 },
        { src: 'assets/ing-star-anise.png', rx: -0.39, ry:  0.08, size: 38, depth: 1.6, rotStart: -65, rotEnd: -14, layer: 'back',  alpha: 0.88, burstDelay: 165, dur: 6.8 },
        { src: 'assets/ing-cashew.png',     rx: -0.18, ry: -0.44, size: 30, depth: 1.7, rotStart: -40, rotEnd: -12, layer: 'back',  alpha: 0.84, burstDelay: 135, dur: 6.1 },
        { src: 'assets/ing-mint.png',       rx:  0.34, ry:  0.08, size: 34, depth: 1.8, rotStart:  50, rotEnd:  28, layer: 'front', alpha: 0.92, burstDelay: 185, dur: 5.9 }
      ]
    },
    {
      num: '02',
      title: 'Butter',
      italic: 'Chicken',
      fullName: 'Butter Chicken',
      category: 'CURRIES · MAKHANI',
      bigWord: 'Makhani',
      price: 22.90,
      priceText: '$22.90',
      accent: '#e8672a',
      accentLight: '#c44a14',
      accentTint: '#f4a373',
      accentRgb: '232, 103, 42',
      desc: 'Charred tandoori chicken folded into a tomato, butter and cream gravy, finished with kasuri methi.',
      img: 'assets/dish-02-butter-chicken.png',
      steam: true,
      origin: [50, 38],
      particles: [
        // Bursting cleanly UP & OUT from the fiery orange gravy crown splash (zero pieces below brass bowl)
        { src: 'assets/ing-mint.png',       rx: -0.32, ry: -0.30, size: 40, depth: 1.6, rotStart: -55, rotEnd: -20, layer: 'front', alpha: 0.96, burstDelay:  45, dur: 5.6 },
        { src: 'assets/ing-clove.png',      rx:  0.31, ry: -0.33, size: 28, depth: 1.5, rotStart:  60, rotEnd:  18, layer: 'front', alpha: 0.94, burstDelay:  75, dur: 6.2 },
        { src: 'assets/ing-cashew.png',     rx: -0.38, ry: -0.06, size: 36, depth: 1.7, rotStart: -48, rotEnd: -14, layer: 'front', alpha: 0.95, burstDelay: 100, dur: 5.9 },
        { src: 'assets/ing-cardamom.png',   rx:  0.37, ry: -0.05, size: 30, depth: 1.6, rotStart:  50, rotEnd:  22, layer: 'front', alpha: 0.92, burstDelay: 120, dur: 6.5 },
        { src: 'assets/ing-bay-leaf.png',   rx:  0.22, ry: -0.43, size: 46, depth: 1.8, rotStart:  68, rotEnd:  24, layer: 'back',  alpha: 0.86, burstDelay: 145, dur: 6.7 },
        { src: 'assets/ing-mint.png',       rx: -0.14, ry: -0.44, size: 32, depth: 1.5, rotStart: -35, rotEnd:  -8, layer: 'back',  alpha: 0.84, burstDelay: 115, dur: 5.8 },
        { src: 'assets/ing-cashew.png',     rx:  0.35, ry:  0.09, size: 30, depth: 1.7, rotStart:  45, rotEnd:  26, layer: 'back',  alpha: 0.86, burstDelay: 165, dur: 6.3 },
        { src: 'assets/ing-clove.png',      rx: -0.33, ry:  0.10, size: 26, depth: 1.5, rotStart: -52, rotEnd: -24, layer: 'back',  alpha: 0.84, burstDelay: 180, dur: 6.4 }
      ]
    },
    {
      num: '03',
      title: 'Tandoori',
      italic: 'Chicken',
      fullName: 'Tandoori Chicken',
      category: 'TANDOOR · FIRE',
      bigWord: 'Tandoori',
      price: 18.90,
      priceText: '$18.90',
      accent: '#e2552a',
      accentLight: '#bd3b16',
      accentTint: '#f29574',
      accentRgb: '226, 85, 42',
      desc: 'Marinated overnight in hung curd and Kashmiri chilli, roasted in a clay oven until the edges blister.',
      img: 'assets/dish-03-tandoori-chicken.png',
      steam: true,
      origin: [50, 46],
      particles: [
        // Bursting closely around the charred tandoori chicken & onion silhouette
        { src: 'assets/ing-onion-ring.png', rx: -0.34, ry: -0.26, size: 48, depth: 1.6, rotStart: -42, rotEnd: -14, layer: 'front', alpha: 0.96, burstDelay:  45, dur: 6.0 },
        { src: 'assets/ing-mint.png',       rx:  0.32, ry: -0.28, size: 40, depth: 1.7, rotStart:  54, rotEnd:  16, layer: 'front', alpha: 0.96, burstDelay:  70, dur: 5.5 },
        { src: 'assets/ing-onion-ring.png', rx:  0.36, ry:  0.04, size: 42, depth: 1.8, rotStart:  40, rotEnd:  18, layer: 'front', alpha: 0.94, burstDelay: 105, dur: 6.4 },
        { src: 'assets/ing-clove.png',      rx: -0.37, ry:  0.04, size: 28, depth: 1.5, rotStart: -60, rotEnd: -18, layer: 'front', alpha: 0.92, burstDelay: 120, dur: 6.3 },
        { src: 'assets/ing-mint.png',       rx: -0.14, ry: -0.40, size: 34, depth: 1.6, rotStart: -36, rotEnd: -10, layer: 'back',  alpha: 0.86, burstDelay: 135, dur: 5.8 },
        { src: 'assets/ing-star-anise.png', rx:  0.18, ry: -0.39, size: 34, depth: 1.5, rotStart:  48, rotEnd:  14, layer: 'back',  alpha: 0.85, burstDelay: 155, dur: 6.7 },
        { src: 'assets/ing-bay-leaf.png',   rx: -0.28, ry:  0.22, size: 42, depth: 1.6, rotStart: -45, rotEnd: -20, layer: 'back',  alpha: 0.84, burstDelay: 175, dur: 6.5 },
        { src: 'assets/ing-cardamom.png',   rx:  0.28, ry:  0.20, size: 28, depth: 1.5, rotStart:  50, rotEnd:  20, layer: 'back',  alpha: 0.86, burstDelay: 190, dur: 6.2 }
      ]
    },
    {
      num: '04',
      title: 'Lamb Seekh',
      italic: 'Kebab',
      fullName: 'Lamb Seekh Kebab',
      category: 'TANDOOR · SKEWER',
      bigWord: 'Seekh',
      price: 19.90,
      priceText: '$19.90',
      accent: '#f08a6a',
      accentLight: '#ba4f2e',
      accentTint: '#f7ba9f',
      accentRgb: '240, 138, 106',
      desc: 'Hand-minced lamb with green chilli, ginger and mint, pressed on iron skewers and fired over charcoal.',
      img: 'assets/dish-04-lamb-seekh-kebab.png',
      steam: true,
      origin: [50, 46],
      particles: [
        // Bursting off the charred skewers & mint chutney swirl
        { src: 'assets/ing-mint.png',       rx: -0.33, ry: -0.28, size: 42, depth: 1.6, rotStart: -52, rotEnd: -18, layer: 'front', alpha: 0.96, burstDelay:  45, dur: 5.6 },
        { src: 'assets/ing-onion-ring.png', rx:  0.34, ry: -0.24, size: 46, depth: 1.7, rotStart:  45, rotEnd:  14, layer: 'front', alpha: 0.96, burstDelay:  75, dur: 6.1 },
        { src: 'assets/ing-cardamom.png',   rx: -0.36, ry:  0.06, size: 30, depth: 1.5, rotStart: -55, rotEnd: -16, layer: 'front', alpha: 0.92, burstDelay: 105, dur: 6.3 },
        { src: 'assets/ing-mint.png',       rx:  0.35, ry:  0.10, size: 36, depth: 1.8, rotStart:  48, rotEnd:  22, layer: 'front', alpha: 0.94, burstDelay: 125, dur: 5.9 },
        { src: 'assets/ing-onion-ring.png', rx: -0.14, ry: -0.39, size: 38, depth: 1.6, rotStart: -35, rotEnd:  -8, layer: 'back',  alpha: 0.86, burstDelay: 140, dur: 6.4 },
        { src: 'assets/ing-clove.png',      rx:  0.18, ry: -0.38, size: 28, depth: 1.5, rotStart:  56, rotEnd:  18, layer: 'back',  alpha: 0.86, burstDelay: 155, dur: 6.6 },
        { src: 'assets/ing-mint.png',       rx: -0.26, ry:  0.22, size: 32, depth: 1.7, rotStart: -44, rotEnd: -14, layer: 'back',  alpha: 0.85, burstDelay: 175, dur: 5.7 },
        { src: 'assets/ing-clove.png',      rx:  0.26, ry:  0.22, size: 26, depth: 1.5, rotStart:  42, rotEnd:  24, layer: 'back',  alpha: 0.84, burstDelay: 190, dur: 6.5 }
      ]
    },
    {
      num: '05',
      title: 'Paneer',
      italic: 'Tikka',
      fullName: 'Paneer Tikka',
      category: 'TANDOOR · VEG',
      bigWord: 'Tikka',
      price: 17.90,
      priceText: '$17.90',
      accent: '#e8a838',
      accentLight: '#b87612',
      accentTint: '#f5ce7d',
      accentRgb: '232, 168, 56',
      desc: 'Cottage cheese, peppers and onion in a spiced yoghurt marinade, charred at the edges.',
      img: 'assets/dish-05-paneer-tikka.png',
      steam: true,
      origin: [50, 46],
      particles: [
        // Radiating tightly between the crossed tikka skewers
        { src: 'assets/ing-onion-ring.png', rx: -0.35, ry: -0.24, size: 46, depth: 1.6, rotStart: -44, rotEnd: -12, layer: 'front', alpha: 0.96, burstDelay:  45, dur: 6.0 },
        { src: 'assets/ing-mint.png',       rx:  0.34, ry: -0.26, size: 40, depth: 1.7, rotStart:  52, rotEnd:  18, layer: 'front', alpha: 0.96, burstDelay:  75, dur: 5.7 },
        { src: 'assets/ing-cashew.png',     rx: -0.36, ry:  0.10, size: 34, depth: 1.5, rotStart: -48, rotEnd: -16, layer: 'front', alpha: 0.94, burstDelay: 100, dur: 6.2 },
        { src: 'assets/ing-bay-leaf.png',   rx:  0.36, ry:  0.10, size: 44, depth: 1.7, rotStart:  58, rotEnd:  20, layer: 'front', alpha: 0.92, burstDelay: 125, dur: 6.5 },
        { src: 'assets/ing-mint.png',       rx:  0.00, ry: -0.41, size: 34, depth: 1.6, rotStart: -25, rotEnd:  10, layer: 'back',  alpha: 0.86, burstDelay: 140, dur: 5.8 },
        { src: 'assets/ing-clove.png',      rx: -0.20, ry: -0.36, size: 26, depth: 1.5, rotStart: -50, rotEnd: -14, layer: 'back',  alpha: 0.85, burstDelay: 155, dur: 6.3 },
        { src: 'assets/ing-cardamom.png',   rx:  0.24, ry: -0.36, size: 28, depth: 1.5, rotStart:  48, rotEnd:  18, layer: 'back',  alpha: 0.84, burstDelay: 170, dur: 6.6 },
        { src: 'assets/ing-onion-ring.png', rx: -0.24, ry:  0.22, size: 38, depth: 1.6, rotStart: -36, rotEnd: -10, layer: 'back',  alpha: 0.85, burstDelay: 185, dur: 6.4 }
      ]
    },
    {
      num: '06',
      title: 'Dal',
      italic: 'Makhani',
      fullName: 'Dal Makhani',
      category: 'SLOW · OVERNIGHT',
      bigWord: 'Dal',
      price: 17.90,
      priceText: '$17.90',
      accent: '#f08a3a',
      accentLight: '#bf5c14',
      accentTint: '#f7bc84',
      accentRgb: '240, 138, 58',
      desc: 'Black lentils and kidney beans simmered through the night with butter and cream.',
      img: 'assets/dish-06-dal-makhani.png',
      steam: true,
      origin: [50, 36],
      particles: [
        // Bursting strictly UPWARD & OUTWARD above the hammered copper rim (zero particles below pot)
        { src: 'assets/ing-star-anise.png', rx: -0.30, ry: -0.30, size: 38, depth: 1.6, rotStart: -60, rotEnd: -16, layer: 'front', alpha: 0.96, burstDelay:  45, dur: 6.2 },
        { src: 'assets/ing-bay-leaf.png',   rx:  0.30, ry: -0.32, size: 46, depth: 1.7, rotStart:  64, rotEnd:  22, layer: 'front', alpha: 0.95, burstDelay:  75, dur: 6.5 },
        { src: 'assets/ing-cardamom.png',   rx: -0.37, ry: -0.06, size: 32, depth: 1.5, rotStart: -50, rotEnd: -18, layer: 'front', alpha: 0.94, burstDelay: 105, dur: 5.9 },
        { src: 'assets/ing-clove.png',      rx:  0.37, ry: -0.06, size: 28, depth: 1.6, rotStart:  54, rotEnd:  20, layer: 'front', alpha: 0.92, burstDelay: 120, dur: 6.3 },
        { src: 'assets/ing-mint.png',       rx: -0.12, ry: -0.42, size: 34, depth: 1.7, rotStart: -35, rotEnd:  -8, layer: 'back',  alpha: 0.86, burstDelay: 135, dur: 5.7 },
        { src: 'assets/ing-clove.png',      rx:  0.14, ry: -0.43, size: 26, depth: 1.5, rotStart:  42, rotEnd:  12, layer: 'back',  alpha: 0.85, burstDelay: 150, dur: 6.4 },
        { src: 'assets/ing-mint.png',       rx:  0.34, ry:  0.08, size: 34, depth: 1.7, rotStart:  46, rotEnd:  24, layer: 'back',  alpha: 0.86, burstDelay: 170, dur: 6.0 },
        { src: 'assets/ing-star-anise.png', rx: -0.32, ry:  0.08, size: 30, depth: 1.5, rotStart: -48, rotEnd: -20, layer: 'back',  alpha: 0.84, burstDelay: 185, dur: 6.6 }
      ]
    },
    {
      num: '07',
      title: 'Garlic Butter',
      italic: 'Naan',
      fullName: 'Garlic Butter Naan',
      category: 'BREAD · TANDOOR',
      bigWord: 'Naan',
      price: 5.00,
      priceText: '$5.00',
      accent: '#e8c27a',
      accentLight: '#9c7120',
      accentTint: '#f5dfb1',
      accentRgb: '232, 194, 122',
      desc: 'Blistered in the tandoor, brushed with garlic butter and torn at the table.',
      img: 'assets/dish-07-garlic-butter-naan.png',
      steam: true,
      origin: [50, 46],
      particles: [
        // Lifting tightly off the puffed garlic-coriander naan crust
        { src: 'assets/ing-mint.png',       rx: -0.32, ry: -0.28, size: 40, depth: 1.6, rotStart: -52, rotEnd: -16, layer: 'front', alpha: 0.96, burstDelay:  45, dur: 5.8 },
        { src: 'assets/ing-cashew.png',     rx:  0.31, ry: -0.26, size: 34, depth: 1.5, rotStart:  48, rotEnd:  16, layer: 'front', alpha: 0.95, burstDelay:  75, dur: 6.3 },
        { src: 'assets/ing-onion-ring.png', rx: -0.36, ry:  0.06, size: 44, depth: 1.7, rotStart: -42, rotEnd: -12, layer: 'front', alpha: 0.94, burstDelay: 105, dur: 6.1 },
        { src: 'assets/ing-bay-leaf.png',   rx:  0.35, ry:  0.08, size: 44, depth: 1.6, rotStart:  56, rotEnd:  22, layer: 'front', alpha: 0.92, burstDelay: 125, dur: 6.6 },
        { src: 'assets/ing-mint.png',       rx:  0.08, ry: -0.40, size: 32, depth: 1.6, rotStart:  30, rotEnd:   8, layer: 'back',  alpha: 0.86, burstDelay: 140, dur: 5.9 },
        { src: 'assets/ing-mint.png',       rx: -0.22, ry:  0.22, size: 32, depth: 1.7, rotStart: -45, rotEnd: -18, layer: 'back',  alpha: 0.85, burstDelay: 165, dur: 6.0 },
        { src: 'assets/ing-clove.png',      rx:  0.24, ry:  0.20, size: 26, depth: 1.5, rotStart:  44, rotEnd:  20, layer: 'back',  alpha: 0.84, burstDelay: 180, dur: 6.4 }
      ]
    },
    {
      num: '08',
      title: 'Mango',
      italic: 'Lassi',
      fullName: 'Mango Lassi',
      category: 'DRINKS · COLD',
      bigWord: 'Lassi',
      price: 7.50,
      priceText: '$7.50',
      accent: '#f2d878',
      accentLight: '#a67f0d',
      accentTint: '#faf0b8',
      accentRgb: '242, 216, 120',
      desc: 'Alphonso mango whipped with thick yoghurt, cardamom and a pinch of saffron.',
      img: 'assets/dish-08-mango-lassi.png',
      steam: false,
      origin: [50, 24],
      particles: [
        // Bursting strictly UP & OUT from the golden mango crown splash at the top lip of the glass
        { src: 'assets/ing-cardamom.png',   rx: -0.26, ry: -0.22, size: 32, depth: 1.6, rotStart: -55, rotEnd: -18, layer: 'front', alpha: 0.96, burstDelay:  45, dur: 5.8 },
        { src: 'assets/ing-cashew.png',     rx:  0.26, ry: -0.22, size: 34, depth: 1.6, rotStart:  54, rotEnd:  16, layer: 'front', alpha: 0.96, burstDelay:  75, dur: 6.2 },
        { src: 'assets/ing-mint.png',       rx: -0.32, ry:  0.04, size: 38, depth: 1.7, rotStart: -48, rotEnd: -16, layer: 'front', alpha: 0.95, burstDelay: 105, dur: 5.6 },
        { src: 'assets/ing-star-anise.png', rx:  0.32, ry:  0.05, size: 32, depth: 1.5, rotStart:  48, rotEnd:  20, layer: 'front', alpha: 0.92, burstDelay: 125, dur: 6.5 },
        { src: 'assets/ing-cashew.png',     rx: -0.10, ry: -0.30, size: 28, depth: 1.5, rotStart: -32, rotEnd:  -6, layer: 'back',  alpha: 0.86, burstDelay: 140, dur: 6.1 },
        { src: 'assets/ing-mint.png',       rx:  0.12, ry: -0.29, size: 30, depth: 1.7, rotStart:  36, rotEnd:  10, layer: 'back',  alpha: 0.86, burstDelay: 155, dur: 5.9 },
        { src: 'assets/ing-cardamom.png',   rx: -0.28, ry:  0.20, size: 26, depth: 1.5, rotStart: -44, rotEnd: -14, layer: 'back',  alpha: 0.84, burstDelay: 175, dur: 6.4 },
        { src: 'assets/ing-cashew.png',     rx:  0.28, ry:  0.20, size: 26, depth: 1.6, rotStart:  40, rotEnd:  18, layer: 'back',  alpha: 0.85, burstDelay: 185, dur: 6.3 }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     SHARED TABLE STATE (for ADD TO TABLE +)
     ------------------------------------------------------------------------ */
  const tableState = {
    items: new Map(), // dishIndex -> quantity
    activeDishIndex: 0
  };

  /* ------------------------------------------------------------------------
     1. GLOBAL LOADER — 0% to 100%, fade out over 0.8s
     ------------------------------------------------------------------------ */
  function initLoader(onComplete) {
    const loader = document.getElementById('loader');
    const countEl = document.getElementById('loaderCount');
    const fillEl = document.getElementById('loaderFill');

    if (!loader || !countEl || !fillEl) {
      document.body.classList.remove('is-loading');
      onComplete();
      return;
    }

    // Preload hero dish 01 immediately
    const preloadFirst = new Image();
    preloadFirst.src = DISHES[0].img;

    if (prefersReducedMotion) {
      countEl.textContent = '100';
      fillEl.style.transform = 'scaleX(1)';
      loader.classList.add('is-done');
      document.body.classList.remove('is-loading');
      onComplete();
      return;
    }

    const duration = 1200;
    const startTime = performance.now();

    function tick(now) {
      const elapsed = now - startTime;
      const raw = clamp(elapsed / duration, 0, 1);
      // Smooth ease-out cubic progression
      const eased = 1 - Math.pow(1 - raw, 3);
      const pct = Math.round(eased * 100);

      countEl.textContent = String(pct);
      fillEl.style.transform = `scaleX(${eased.toFixed(4)})`;

      if (raw < 1) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          loader.classList.add('is-done');
          document.body.classList.remove('is-loading');
          onComplete();
          // Quietly warm browser cache for remaining hero dishes
          DISHES.slice(1).forEach((d) => {
            const im = new Image();
            im.src = d.img;
          });
        }, 180);
      }
    }

    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     2. HERO DISH SLIDER — Auto-advance 4.2s, Accent Swap, Parallax, Particles
     ------------------------------------------------------------------------ */
  function initHeroSlider(updateAddBtnState) {
    const heroEl = document.getElementById('hero');
    const infoEl = document.getElementById('heroInfo');
    const numEl = document.getElementById('heroNumber');
    const catEl = document.getElementById('heroCategory');
    const titleMainEl = document.getElementById('heroTitleMain');
    const titleItalicEl = document.getElementById('heroTitleItalic');
    const descEl = document.getElementById('heroDesc');
    const priceEl = document.getElementById('heroPrice');
    const bigWordWrapEl = document.getElementById('heroWordWrap') || document.querySelector('.hero__word-wrap');
    const bigWordEl = document.getElementById('heroBigWord');
    const dishWrapEl = document.getElementById('heroDishWrap');
    const dishImgEl = document.getElementById('heroDishImg');
    const particlesFrontEl = document.getElementById('heroParticles');
    const particlesBackEl = document.getElementById('heroParticlesBack');
    const steamEl = document.getElementById('heroSteam');
    const parallaxEl = document.getElementById('heroParallax');
    const indexListEl = document.getElementById('heroIndexList');
    const mobileDotsEl = document.getElementById('heroMobileDots');
    const progressFillEl = document.getElementById('heroProgressFill');
    const fractionEl = document.getElementById('heroFractionCurrent');
    const prevBtn = document.getElementById('heroPrevBtn');
    const nextBtn = document.getElementById('heroNextBtn');
    const atmosCanvas = document.getElementById('heroAtmosphere');

    if (!heroEl || !dishImgEl) return { startAuto: () => {} };

    const AUTO_MS = 4200;
    let currentIndex = 0;
    let isTransitioning = false;
    let slideStartTime = performance.now();
    let autoRunning = false;
    let heroInView = true;
    let indexHovered = false;
    let particleNodes = [];

    // Pause off-screen auto-advance so lower sections keep the visitor's chosen accent cleanly
    if ('IntersectionObserver' in window) {
      const heroVisObs = new IntersectionObserver(
        (entries) => {
          const visible = entries[0] ? entries[0].isIntersecting : true;
          if (visible && !heroInView) {
            slideStartTime = performance.now();
          }
          heroInView = visible;
        },
        { threshold: 0.12 }
      );
      heroVisObs.observe(heroEl);
    }

    if (indexListEl) {
      indexListEl.addEventListener('mouseenter', () => { indexHovered = true; });
      indexListEl.addEventListener('mouseleave', () => {
        indexHovered = false;
        slideStartTime = performance.now();
      });
    }

    // Build mobile compact pills
    if (mobileDotsEl) {
      mobileDotsEl.innerHTML = '';
      DISHES.forEach((dish, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'hero__mobile-pill' + (idx === 0 ? ' is-active' : '');
        btn.textContent = `${dish.num} ${dish.bigWord}`;
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
        btn.addEventListener('click', () => goToDish(idx, true));
        mobileDotsEl.appendChild(btn);
      });
    }

    // Bind prev / next minimal controls
    if (prevBtn) prevBtn.addEventListener('click', () => goToDish(currentIndex - 1, true));
    if (nextBtn) nextBtn.addEventListener('click', () => goToDish(currentIndex + 1, true));

    // Bind desktop right-edge dish list clicks
    const indexItems = indexListEl ? Array.from(indexListEl.querySelectorAll('.hero__index-item')) : [];
    indexItems.forEach((item, idx) => {
      const btn = item.querySelector('button');
      if (btn) btn.addEventListener('click', () => goToDish(idx, true));
    });

    /* ----------------------------------------------------------------------
       LIVE ATMOSPHERIC CHARCOAL EMBERS & SPICE DUST CANVAS (60fps, zero libs)
       ---------------------------------------------------------------------- */
    const atmos = {
      ctx: atmosCanvas ? atmosCanvas.getContext('2d') : null,
      w: 0,
      h: 0,
      dpr: Math.min(window.devicePixelRatio || 1, 2),
      rgb: [232, 168, 56],
      hot: true,
      embers: []
    };

    function resizeAtmos() {
      if (!atmosCanvas || !atmos.ctx) return;
      const rect = heroEl.getBoundingClientRect();
      atmos.w = Math.max(1, Math.floor(rect.width));
      atmos.h = Math.max(1, Math.floor(rect.height));
      atmosCanvas.width = Math.floor(atmos.w * atmos.dpr);
      atmosCanvas.height = Math.floor(atmos.h * atmos.dpr);
      atmos.ctx.setTransform(atmos.dpr, 0, 0, atmos.dpr, 0, 0);
    }

    function spawnEmber(fromBurst) {
      const cx = atmos.w * (window.innerWidth <= 860 ? 0.5 : (window.innerWidth <= 1180 ? 0.58 : 0.56));
      const cy = atmos.h * (window.innerWidth <= 860 ? 0.36 : 0.47);
      const angle = Math.random() * Math.PI * 2;
      const spread = fromBurst ? (28 + Math.random() * 90) : (40 + Math.random() * 210);
      const speed = fromBurst ? (1.1 + Math.random() * 2.1) : (0.28 + Math.random() * 0.72);
      return {
        x: cx + Math.cos(angle) * spread * (fromBurst ? 0.45 : 1.0),
        y: cy + Math.sin(angle) * spread * (fromBurst ? 0.4 : 0.65) + (fromBurst ? 0 : 40),
        vx: fromBurst ? Math.cos(angle) * speed * 1.4 : (Math.random() - 0.5) * 0.42,
        vy: fromBurst ? (Math.sin(angle) * speed - 1.0) : -(0.35 + Math.random() * 0.75),
        r: fromBurst ? (1.3 + Math.random() * 2.4) : (0.9 + Math.random() * 2.0),
        life: 0,
        maxLife: fromBurst ? (55 + Math.random() * 65) : (120 + Math.random() * 140),
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.02 + Math.random() * 0.035,
        warmCore: Math.random() > 0.35
      };
    }

    function burstEmbers(count) {
      if (prefersReducedMotion || !atmos.ctx || !atmos.w) return;
      for (let i = 0; i < count; i++) {
        atmos.embers.push(spawnEmber(true));
      }
      if (atmos.embers.length > 76) {
        atmos.embers.splice(0, atmos.embers.length - 76);
      }
    }

    if (atmos.ctx && !prefersReducedMotion) {
      resizeAtmos();
      for (let i = 0; i < 36; i++) {
        const e = spawnEmber(false);
        e.life = Math.random() * e.maxLife;
        atmos.embers.push(e);
      }
      window.addEventListener('resize', resizeAtmos, { passive: true });
    }

    function drawAtmos() {
      if (!atmos.ctx || prefersReducedMotion || !heroInView) return;
      const ctx = atmos.ctx;
      ctx.clearRect(0, 0, atmos.w, atmos.h);

      const [r, g, b] = atmos.rgb;
      for (let i = atmos.embers.length - 1; i >= 0; i--) {
        const e = atmos.embers[i];
        e.life += 1;
        if (e.life >= e.maxLife) {
          if (atmos.embers.length > 36) {
            atmos.embers.splice(i, 1);
          } else {
            atmos.embers[i] = spawnEmber(false);
          }
          continue;
        }

        e.wobble += e.wobbleSpeed;
        e.vx *= 0.985;
        e.x += e.vx + Math.sin(e.wobble) * 0.35 - mouse.cx * 0.35;
        e.y += e.vy - mouse.cy * 0.18;

        const t = e.life / e.maxLife;
        const fade = t < 0.18 ? (t / 0.18) : (1 - (t - 0.18) / 0.82);
        const flicker = 0.72 + 0.28 * Math.sin(e.wobble * 3.2);
        const alpha = clamp(fade * flicker * (atmos.hot ? 0.82 : 0.55), 0, 0.9);

        // Soft luminous outer halo
        const glowR = e.r * 5.2;
        const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, glowR);
        grad.addColorStop(0, `rgba(${e.warmCore ? 255 : r}, ${e.warmCore ? 236 : g}, ${e.warmCore ? 190 : b}, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.35, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.52).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(e.x, e.y, glowR, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Render dish-originated erupting ingredient particles (back + front depth layers)
    let launchNodes = [];

    function renderParticles(dish, immediateLaunch) {
      if (particlesFrontEl) particlesFrontEl.innerHTML = '';
      if (particlesBackEl) particlesBackEl.innerHTML = '';
      particleNodes = [];
      launchNodes = [];

      const [ox, oy] = dish.origin || [50, 42];

      dish.particles.forEach((p, idx) => {
        const container = p.layer === 'back' && particlesBackEl ? particlesBackEl : particlesFrontEl;
        if (!container) return;

        // 1. Parallax anchor sits at the dish's exact eruption origin (mouth / splash / center)
        const anchor = document.createElement('div');
        anchor.className = 'hero-particle';
        anchor.style.left = `${ox}%`;
        anchor.style.top = `${oy}%`;
        anchor.dataset.depth = String(p.depth);

        // 2. Ballistic launch wrapper shoots radially from (0,0) -> (rx, ry)
        const launch = document.createElement('div');
        launch.className = 'hero-particle__launch';
        launch.style.setProperty('--rx', String(p.rx));
        launch.style.setProperty('--ry', String(p.ry));
        launch.style.setProperty('--start-rot', `${p.rotStart}deg`);
        launch.style.setProperty('--end-rot', `${p.rotEnd}deg`);
        launch.style.setProperty('--alpha', String(p.alpha != null ? p.alpha : 0.95));
        launch.style.setProperty('--burst-delay', `${p.burstDelay || 0}ms`);
        launch.style.setProperty('--burst-dur', `${780 + (idx % 4) * 75}ms`);

        // 3. Subtle mid-air radial breathing hover along outward vector
        const radX = Math.sign(p.rx || 1) * (5 + (idx % 3) * 2);
        const radY = (p.ry <= 0 ? -1 : 1) * (6 + (idx % 3) * 2);

        const img = document.createElement('img');
        img.className = 'hero-particle__img';
        img.src = p.src;
        img.alt = '';
        img.decoding = 'async';
        img.style.setProperty('--size', `${p.size}px`);
        img.style.setProperty('--dx', `${radX}px`);
        img.style.setProperty('--dy', `${radY}px`);
        img.style.setProperty('--dur', `${p.dur}s`);
        img.style.setProperty('--delay', `${(-idx * 0.45).toFixed(2)}s`);

        launch.appendChild(img);
        anchor.appendChild(launch);
        container.appendChild(anchor);
        particleNodes.push(anchor);
        launchNodes.push(launch);
      });

      if (immediateLaunch) {
        triggerParticleBurst();
      }
    }

    function triggerParticleBurst() {
      if (!launchNodes.length) return;
      if (prefersReducedMotion) {
        launchNodes.forEach((n) => n.classList.add('is-launched'));
        return;
      }
      // Double-RAF guarantees browser commits tucked-inside-dish start state before launching
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          launchNodes.forEach((n) => n.classList.add('is-launched'));
        });
      });
    }

    function applyAccent(dish) {
      const root = document.documentElement;
      const isLight = root.getAttribute('data-theme') === 'light';
      root.style.setProperty('--a', isLight && dish.accentLight ? dish.accentLight : dish.accent);
      root.style.setProperty('--a-bright', dish.accent);
      root.style.setProperty('--a-tint', dish.accentTint);
      root.style.setProperty('--a-rgb', dish.accentRgb);
      const parts = dish.accentRgb.split(',').map((n) => parseInt(n.trim(), 10));
      if (parts.length === 3) atmos.rgb = parts;
      atmos.hot = Boolean(dish.steam);
    }

    function applyDishData(idx, launchNow) {
      const dish = DISHES[idx];
      currentIndex = idx;
      tableState.activeDishIndex = idx;

      applyAccent(dish);

      numEl.textContent = dish.num;
      catEl.textContent = dish.category;
      titleMainEl.textContent = dish.title;
      titleItalicEl.textContent = dish.italic;
      descEl.textContent = dish.desc;
      priceEl.textContent = dish.priceText;

      bigWordEl.textContent = dish.bigWord;
      bigWordEl.dataset.long = dish.bigWord.length >= 8 ? 'true' : 'false';

      dishImgEl.src = dish.img;
      dishImgEl.alt = dish.fullName;

      if (steamEl) {
        steamEl.classList.toggle('is-hidden', !dish.steam);
      }

      if (fractionEl) {
        fractionEl.textContent = dish.num;
      }

      indexItems.forEach((el, i) => el.classList.toggle('is-active', i === idx));

      if (mobileDotsEl) {
        const pills = mobileDotsEl.querySelectorAll('.hero__mobile-pill');
        pills.forEach((pill, i) => {
          const active = i === idx;
          pill.classList.toggle('is-active', active);
          pill.setAttribute('aria-selected', active ? 'true' : 'false');
        });
      }

      renderParticles(dish, launchNow);
      updateAddBtnState();
    }

    function goToDish(nextIdx, resetTimer) {
      const target = (nextIdx + DISHES.length) % DISHES.length;
      if (target === currentIndex || isTransitioning) {
        if (resetTimer) slideStartTime = performance.now();
        return;
      }

      isTransitioning = true;
      if (resetTimer) slideStartTime = performance.now();

      // Phase 1: Dish fades out & drops 30px while ingredients recoil gently with it
      dishWrapEl.classList.add('is-exiting');
      if (particlesFrontEl) particlesFrontEl.classList.add('is-exiting');
      if (particlesBackEl) particlesBackEl.classList.add('is-exiting');
      infoEl.classList.add('is-swapping');
      if (bigWordWrapEl) bigWordWrapEl.classList.add('is-swapping');

      const exitMs = prefersReducedMotion ? 80 : 320;

      setTimeout(() => {
        if (particlesFrontEl) particlesFrontEl.classList.remove('is-exiting');
        if (particlesBackEl) particlesBackEl.classList.remove('is-exiting');

        // Mount new dish & prime particles tucked INSIDE the dish origin
        applyDishData(target, false);

        // Snap new dish slightly below/smaller before rising in
        dishWrapEl.classList.remove('is-exiting');
        dishWrapEl.classList.add('is-entering');

        // Force reflow so browser registers entering start state
        void dishWrapEl.offsetWidth;

        // Dish rises into place & ingredients + embers erupt straight out of the dish!
        dishWrapEl.classList.remove('is-entering');
        infoEl.classList.remove('is-swapping');
        if (bigWordWrapEl) bigWordWrapEl.classList.remove('is-swapping');
        triggerParticleBurst();
        burstEmbers(18);

        slideStartTime = performance.now();

        setTimeout(() => {
          isTransitioning = false;
        }, prefersReducedMotion ? 60 : 420);
      }, exitMs);
    }

    // Touch swipe support on hero stage for mobile
    let touchStartX = 0;
    let touchStartY = 0;
    heroEl.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    heroEl.addEventListener('touchend', (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        goToDish(dx < 0 ? currentIndex + 1 : currentIndex - 1, true);
      }
    }, { passive: true });

    // Inverse mouse parallax (12–24px opposite cursor)
    const mouse = { tx: 0, ty: 0, cx: 0, cy: 0 };

    if (!prefersReducedMotion) {
      heroEl.addEventListener('mousemove', (e) => {
        if (window.innerWidth <= 860) return;
        const rect = heroEl.getBoundingClientRect();
        mouse.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        mouse.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      }, { passive: true });

      heroEl.addEventListener('mouseleave', () => {
        mouse.tx = 0;
        mouse.ty = 0;
      });
    }

    // Single Hero RAF loop for progress bar auto-advance & smooth inverse parallax
    function heroFrame(now) {
      // Progress & 4.2s auto-advance (runs whenever Hero is visible & not interacting with index/modal)
      const canAdvance = autoRunning && heroInView && !indexHovered && !prefersReducedMotion && !document.body.classList.contains('modal-open');
      if (canAdvance) {
        const elapsed = now - slideStartTime;
        const progress = clamp(elapsed / AUTO_MS, 0, 1);
        if (progressFillEl) {
          progressFillEl.style.transform = `scaleX(${progress.toFixed(4)})`;
        }
        if (elapsed >= AUTO_MS && !isTransitioning) {
          goToDish(currentIndex + 1, true);
        }
      } else if (prefersReducedMotion && progressFillEl) {
        progressFillEl.style.transform = `scaleX(${((currentIndex + 1) / DISHES.length).toFixed(4)})`;
      } else {
        // Keep timer fresh while paused so resuming doesn't skip abruptly
        slideStartTime = now;
      }

      // Smooth multi-plane 3D mouse parallax (dish foreground + ingredients + subtle reverse backdrop word)
      if (!prefersReducedMotion && window.innerWidth > 860 && parallaxEl) {
        mouse.cx = lerp(mouse.cx, mouse.tx, 0.08);
        mouse.cy = lerp(mouse.cy, mouse.ty, 0.08);

        const moveX = (-mouse.cx * 20).toFixed(2);
        const moveY = (-mouse.cy * 16).toFixed(2);
        parallaxEl.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;

        if (bigWordWrapEl && !bigWordWrapEl.classList.contains('is-swapping')) {
          const wordX = (mouse.cx * 10).toFixed(2);
          const wordY = (mouse.cy * 5).toFixed(2);
          bigWordWrapEl.style.transform = `translate3d(calc(-50% + ${wordX}px), ${wordY}px, 0)`;
        }

        for (let i = 0; i < particleNodes.length; i++) {
          const node = particleNodes[i];
          const depth = parseFloat(node.dataset.depth || '1.5');
          const px = (-mouse.cx * 13 * depth).toFixed(2);
          const py = (-mouse.cy * 10 * depth).toFixed(2);
          node.style.transform = `translate3d(${px}px, ${py}px, 0)`;
        }
      } else if (parallaxEl) {
        parallaxEl.style.transform = 'translate3d(0, 0, 0)';
      }

      drawAtmos();

      requestAnimationFrame(heroFrame);
    }

    // Initialize dish 01 tucked inside handi; erupt cleanly right when loader opens!
    applyDishData(0, false);
    requestAnimationFrame(heroFrame);

    return {
      startAuto() {
        slideStartTime = performance.now();
        autoRunning = true;
        triggerParticleBurst();
        burstEmbers(22);
      },
      refreshAccent() {
        applyAccent(DISHES[currentIndex]);
      }
    };
  }

  /* ------------------------------------------------------------------------
     3. SCROLL-REVEAL OBSERVER (40px fade-up over 1s at 12% visibility)
     ------------------------------------------------------------------------ */
  function initRevealObserver() {
    const targets = document.querySelectorAll('.reveal');
    if (!targets.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     4. THE DUM — Word-by-Word Tokenization (preserving inline image chips)
     ------------------------------------------------------------------------ */
  function prepareDumStory() {
    const storyEl = document.getElementById('dumStory');
    if (!storyEl) return [];

    const tokens = [];
    const childNodes = Array.from(storyEl.childNodes);
    const fragment = document.createDocumentFragment();

    childNodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const parts = node.textContent.split(/(\s+)/);
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            fragment.appendChild(document.createTextNode(' '));
          } else {
            const span = document.createElement('span');
            span.className = 'dum-word';
            span.textContent = part;
            fragment.appendChild(span);
            tokens.push({ type: 'word', el: span });
          }
        });
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        fragment.appendChild(node);
        if (node.classList.contains('dum__chip')) {
          tokens.push({ type: 'chip', el: node });
        }
      }
    });

    storyEl.innerHTML = '';
    storyEl.appendChild(fragment);
    return tokens;
  }

  /* ------------------------------------------------------------------------
     5. UNIFIED 60FPS SCROLL CHOREOGRAPHY
        - The Dum word-by-word reveal
        - Five Steps 300vh pinned horizontal track
        - Rice Reveal 280vh zoom & fade into rice-clipped BIRYANI
        - Spices vertical-center active row
        - Butter / Ghee / Patience subtle naan & dal scroll drift
     ------------------------------------------------------------------------ */
  function initScrollChoreography() {
    const dumEl = document.getElementById('dumStory');
    const dumTokens = prepareDumStory();

    const stepsSection = document.getElementById('steps');
    const stepsTrack = document.getElementById('stepsTrack');

    const riceSection = document.getElementById('rice-reveal');
    const ricePhotoLayer = document.getElementById('ricePhotoLayer');
    const ricePhotoImg = ricePhotoLayer ? ricePhotoLayer.querySelector('.rice-reveal__photo') : null;
    const riceCaption = document.getElementById('riceCaption');
    const riceWordLayer = document.getElementById('riceWordLayer');
    const riceWord = document.getElementById('riceWord');

    const spiceRows = Array.from(document.querySelectorAll('#spicesList .spice-row'));
    const spiceStageItems = Array.from(document.querySelectorAll('#spicesStage .spice-stage__item'));
    const spiceStageNum = document.getElementById('spiceStageNum');
    const spiceStageName = document.getElementById('spiceStageName');
    const spiceStageHindi = document.getElementById('spiceStageHindi');
    let lastActiveSpiceIdx = -1;

    function setActiveSpice(idx) {
      if (idx === lastActiveSpiceIdx || !spiceRows[idx]) return;
      lastActiveSpiceIdx = idx;

      for (let i = 0; i < spiceRows.length; i++) {
        spiceRows[i].classList.toggle('is-active', i === idx);
      }

      for (let i = 0; i < spiceStageItems.length; i++) {
        const isCurrent = i === idx;
        const isOpenedBefore = i < idx;
        spiceStageItems[i].classList.toggle('is-active', isCurrent);
        spiceStageItems[i].classList.toggle('is-opened', isOpenedBefore);
      }

      const row = spiceRows[idx];
      if (spiceStageNum) {
        spiceStageNum.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(spiceRows.length).padStart(2, '0')}`;
      }
      if (spiceStageName && row.dataset.name) {
        spiceStageName.textContent = row.dataset.name;
      }
      if (spiceStageHindi && row.dataset.hindi) {
        spiceStageHindi.textContent = row.dataset.hindi;
      }
    }

    // Allow clicking any spice row to scroll it gently to center and open it immediately
    spiceRows.forEach((row, idx) => {
      row.addEventListener('click', () => {
        setActiveSpice(idx);
        row.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
      });
    });

    const craftSection = document.getElementById('craft');
    const craftNaan = document.getElementById('craftNaan');
    const craftDal = document.getElementById('craftDal');

    let stepsCurrentX = 0;
    let stepsTargetX = 0;
    let ticking = false;

    function updateDum(vh) {
      if (!dumEl || !dumTokens.length || prefersReducedMotion) return;
      const rect = dumEl.getBoundingClientRect();
      // Start lighting as top enters lower viewport; finish before bottom exits upper third
      const startY = vh * 0.86;
      const endY = vh * 0.24 - rect.height * 0.65;
      const progress = clamp((startY - rect.top) / Math.max(1, startY - endY), 0, 1);

      const total = dumTokens.length;
      for (let i = 0; i < total; i++) {
        const token = dumTokens[i];
        const wordPos = i / total;
        const local = clamp((progress - wordPos * 0.82) / 0.18, 0, 1);
        if (token.type === 'word') {
          const opacity = 0.14 + local * 0.86;
          token.el.style.opacity = opacity.toFixed(3);
        } else {
          token.el.classList.toggle('is-lit', local > 0.35);
        }
      }
    }

    function updateSteps(vw, vh) {
      if (!stepsSection || !stepsTrack) return;
      if (vw <= 860 || prefersReducedMotion) {
        stepsTrack.style.transform = '';
        stepsCurrentX = 0;
        stepsTargetX = 0;
        return;
      }

      const rect = stepsSection.getBoundingClientRect();
      const scrollable = Math.max(1, stepsSection.offsetHeight - vh);
      const progress = clamp(-rect.top / scrollable, 0, 1);
      const maxX = Math.max(0, stepsTrack.scrollWidth - vw);
      stepsTargetX = progress * maxX;
    }

    function updateRice(vw, vh) {
      if (!riceSection || !ricePhotoLayer || !riceWordLayer || !riceWord) return;
      if (vw <= 860 || prefersReducedMotion) {
        ricePhotoLayer.style.opacity = '';
        if (ricePhotoImg) ricePhotoImg.style.transform = '';
        if (riceCaption) {
          riceCaption.style.opacity = '';
          riceCaption.style.transform = '';
        }
        riceWordLayer.style.opacity = '';
        riceWord.style.transform = '';
        return;
      }

      const rect = riceSection.getBoundingClientRect();
      const scrollable = Math.max(1, riceSection.offsetHeight - vh);
      const p = clamp(-rect.top / scrollable, 0, 1);

      // Full-bleed rice slowly zooms & fades away
      const photoScale = 1 + p * 0.26;
      const photoOpacity = 1 - clamp((p - 0.18) / 0.48, 0, 1);
      if (ricePhotoImg) {
        ricePhotoImg.style.transform = `scale(${photoScale.toFixed(4)})`;
      }
      ricePhotoLayer.style.opacity = photoOpacity.toFixed(3);

      // Bottom-left caption lifts & fades softly
      if (riceCaption) {
        const capFade = 1 - clamp((p - 0.06) / 0.34, 0, 1);
        const capY = -p * 42;
        riceCaption.style.opacity = capFade.toFixed(3);
        riceCaption.style.transform = `translate3d(0, ${capY.toFixed(1)}px, 0)`;
      }

      // Giant rice-filled "BIRYANI" scales up from center on pure black
      const wordFade = clamp((p - 0.26) / 0.36, 0, 1);
      const wordScale = 0.54 + clamp((p - 0.22) / 0.72, 0, 1) * 0.46;
      const bgPosY = 40 + p * 22;

      riceWordLayer.style.opacity = wordFade.toFixed(3);
      riceWord.style.transform = `scale(${wordScale.toFixed(4)})`;
      riceWord.style.backgroundPosition = `50% ${bgPosY.toFixed(1)}%`;
    }

    function updateSpices(vh) {
      if (!spiceRows.length) return;
      const centerY = vh * 0.48;
      let closestIdx = 0;
      let closestDist = Infinity;

      for (let i = 0; i < spiceRows.length; i++) {
        const rect = spiceRows[i].getBoundingClientRect();
        const mid = rect.top + rect.height * 0.5;
        const dist = Math.abs(mid - centerY);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = i;
        }
      }

      setActiveSpice(closestIdx);
    }

    function updateCraft(vh) {
      if (!craftSection || prefersReducedMotion) return;
      const rect = craftSection.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > vh + 120) return;

      const norm = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
      if (craftNaan) {
        craftNaan.style.transform = `translate3d(0, ${(norm * 38).toFixed(1)}px, 0)`;
      }
      if (craftDal) {
        craftDal.style.transform = `translate3d(0, ${(norm * -34).toFixed(1)}px, 0)`;
      }
    }

    const siteHeader = document.getElementById('siteHeader');
    const pullSwitchEl = document.getElementById('pullSwitch');

    function runScrollUpdate() {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const scrolled = window.scrollY > 40;
      if (siteHeader) {
        siteHeader.classList.toggle('is-scrolled', scrolled);
      }
      if (pullSwitchEl) {
        pullSwitchEl.classList.toggle('is-scrolled', scrolled);
      }
      updateDum(vh);
      updateSteps(vw, vh);
      updateRice(vw, vh);
      updateSpices(vh);
      updateCraft(vh);
      ticking = false;
    }

    function requestScrollUpdate() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(runScrollUpdate);
      }
    }

    // Smooth lerp loop specifically for horizontal steps rail so scrolling feels silky
    function stepsLerpLoop() {
      if (stepsTrack && window.innerWidth > 860 && !prefersReducedMotion) {
        const diff = stepsTargetX - stepsCurrentX;
        if (Math.abs(diff) > 0.25) {
          stepsCurrentX = lerp(stepsCurrentX, stepsTargetX, 0.14);
          stepsTrack.style.transform = `translate3d(${(-stepsCurrentX).toFixed(2)}px, 0, 0)`;
        }
      }
      requestAnimationFrame(stepsLerpLoop);
    }

    window.addEventListener('scroll', requestScrollUpdate, { passive: true });
    window.addEventListener('resize', requestScrollUpdate, { passive: true });

    // Initial evaluation on load
    runScrollUpdate();
    if (stepsTrack && window.innerWidth > 860 && !prefersReducedMotion) {
      stepsCurrentX = stepsTargetX;
      stepsTrack.style.transform = `translate3d(${(-stepsCurrentX).toFixed(2)}px, 0, 0)`;
    }
    requestAnimationFrame(stepsLerpLoop);
  }

  /* ------------------------------------------------------------------------
     6. MENU — Cursor-Following Round Dish Preview & Live Filter Pills
     ------------------------------------------------------------------------ */
  function initMenu() {
    const showcase = document.getElementById('menuShowcase');
    const rows = showcase ? Array.from(showcase.querySelectorAll('.menu-row')) : [];
    const preview = document.getElementById('menuPreview');
    const previewImg = document.getElementById('menuPreviewImg');

    const pointer = { tx: -400, ty: -400, cx: -400, cy: -400, visible: false };

    function activateRow(targetRow) {
      rows.forEach((row) => row.classList.toggle('is-active', row === targetRow));
      if (previewImg && targetRow.dataset.img) {
        if (previewImg.getAttribute('src') !== targetRow.dataset.img) {
          previewImg.src = targetRow.dataset.img;
          previewImg.alt = targetRow.dataset.alt || '';
        }
      }
    }

    if (showcase && rows.length) {
      rows.forEach((row) => {
        row.addEventListener('mouseenter', () => {
          activateRow(row);
          if (window.innerWidth > 860 && preview) {
            pointer.visible = true;
            preview.classList.add('is-visible');
          }
        });

        row.addEventListener('click', () => {
          activateRow(row);
        });
      });

      showcase.addEventListener('mousemove', (e) => {
        if (window.innerWidth <= 860 || !preview) return;
        const previewW = preview.offsetWidth || 180;
        const previewH = preview.offsetHeight || 180;
        // Offset cleanly to the right of cursor, clamped inside viewport
        const rawX = e.clientX + 34;
        const clampedX = Math.min(rawX, window.innerWidth - previewW - 20);
        const clampedY = clamp(e.clientY - previewH * 0.5, 20, window.innerHeight - previewH - 20);
        pointer.tx = clampedX;
        pointer.ty = clampedY;
        if (!pointer.visible) {
          pointer.cx = clampedX;
          pointer.cy = clampedY;
          pointer.visible = true;
          preview.classList.add('is-visible');
        }
      }, { passive: true });

      showcase.addEventListener('mouseleave', () => {
        pointer.visible = false;
        if (preview) preview.classList.remove('is-visible');
      });

      // Smooth cursor follower RAF
      function previewLoop() {
        if (preview && pointer.visible && window.innerWidth > 860) {
          const speed = prefersReducedMotion ? 1 : 0.16;
          pointer.cx = lerp(pointer.cx, pointer.tx, speed);
          pointer.cy = lerp(pointer.cy, pointer.ty, speed);
          preview.style.transform = `translate3d(${pointer.cx.toFixed(1)}px, ${pointer.cy.toFixed(1)}px, 0)`;
        }
        requestAnimationFrame(previewLoop);
      }
      requestAnimationFrame(previewLoop);
    }

    // Live Category Filter Pills (11 items)
    const pillsWrap = document.getElementById('menuPills');
    const gridItems = Array.from(document.querySelectorAll('#menuGrid .menu-grid__item'));

    if (pillsWrap && gridItems.length) {
      const pills = Array.from(pillsWrap.querySelectorAll('.menu-pill'));

      pills.forEach((pill) => {
        pill.addEventListener('click', () => {
          const filter = pill.dataset.filter || 'all';
          pills.forEach((p) => {
            const active = p === pill;
            p.classList.toggle('is-active', active);
            p.setAttribute('aria-selected', active ? 'true' : 'false');
          });

          gridItems.forEach((item) => {
            const match = filter === 'all' || item.dataset.category === filter;
            item.classList.toggle('is-hidden', !match);
          });
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. EDITORIAL MODALS — ADD TO TABLE + & RESERVE A TABLE
     ------------------------------------------------------------------------ */
  function initModals() {
    const heroAddBtn = document.getElementById('heroAddBtn');
    const tablePill = document.getElementById('tablePill');
    const tablePillText = document.getElementById('tablePillText');
    const tableModal = document.getElementById('tableModal');
    const tableItemsList = document.getElementById('tableItemsList');
    const tableTotalPrice = document.getElementById('tableTotalPrice');
    const tableClearBtn = document.getElementById('tableClearBtn');
    const tableReserveBtn = document.getElementById('tableReserveBtn');

    const reserveOpenBtn = document.getElementById('reserveOpenBtn');
    const reserveModal = document.getElementById('reserveModal');
    const reserveForm = document.getElementById('reserveForm');
    const reserveDate = document.getElementById('reserveDate');
    const reserveFormError = document.getElementById('reserveFormError');
    const reserveSuccess = document.getElementById('reserveSuccess');
    const reserveSuccessText = document.getElementById('reserveSuccessText');

    // Default reservation date to today
    if (reserveDate) {
      const now = new Date();
      const yyyy = now.getFullYear();
      const mm = String(now.getMonth() + 1).padStart(2, '0');
      const dd = String(now.getDate()).padStart(2, '0');
      const todayStr = `${yyyy}-${mm}-${dd}`;
      reserveDate.value = todayStr;
      reserveDate.min = todayStr;
    }

    function openModal(modal) {
      if (!modal) return;
      modal.hidden = false;
      document.body.classList.add('modal-open');
    }

    function closeModal(modal) {
      if (!modal) return;
      modal.hidden = true;
      if ((tableModal ? tableModal.hidden : true) && (reserveModal ? reserveModal.hidden : true)) {
        document.body.classList.remove('modal-open');
      }
    }

    function updateAddBtnState() {
      if (!heroAddBtn) return;
      const qty = tableState.items.get(tableState.activeDishIndex) || 0;
      if (qty > 0) {
        heroAddBtn.textContent = qty > 1 ? `ADDED (${qty}) ✓` : 'ADDED ✓';
        heroAddBtn.classList.add('is-added');
      } else {
        heroAddBtn.textContent = 'ADD TO TABLE +';
        heroAddBtn.classList.remove('is-added');
      }
    }

    function renderTableSummary() {
      let totalCount = 0;
      let totalAmount = 0;

      tableState.items.forEach((qty, idx) => {
        totalCount += qty;
        totalAmount += DISHES[idx].price * qty;
      });

      if (tablePill && tablePillText) {
        tablePill.hidden = totalCount === 0;
        tablePillText.textContent = `TABLE (${totalCount}) · $${totalAmount.toFixed(2)}`;
      }

      if (tableItemsList && tableTotalPrice) {
        tableItemsList.innerHTML = '';
        if (totalCount === 0) {
          const empty = document.createElement('li');
          empty.className = 'table-modal__item';
          empty.innerHTML = '<span class="mono" style="color: var(--muted)">NO DISHES SELECTED YET</span>';
          tableItemsList.appendChild(empty);
        } else {
          tableState.items.forEach((qty, idx) => {
            const dish = DISHES[idx];
            const li = document.createElement('li');
            li.className = 'table-modal__item';

            const nameSpan = document.createElement('span');
            nameSpan.className = 'table-modal__name';
            nameSpan.textContent = dish.fullName;

            const right = document.createElement('div');
            right.className = 'table-modal__right';

            const qtyBox = document.createElement('div');
            qtyBox.className = 'table-modal__qty';

            const minusBtn = document.createElement('button');
            minusBtn.type = 'button';
            minusBtn.textContent = '−';
            minusBtn.setAttribute('aria-label', `Remove one ${dish.fullName}`);
            minusBtn.addEventListener('click', () => {
              const next = (tableState.items.get(idx) || 0) - 1;
              if (next <= 0) tableState.items.delete(idx);
              else tableState.items.set(idx, next);
              renderTableSummary();
              updateAddBtnState();
            });

            const countSpan = document.createElement('span');
            countSpan.className = 'mono';
            countSpan.textContent = String(qty);

            const plusBtn = document.createElement('button');
            plusBtn.type = 'button';
            plusBtn.textContent = '+';
            plusBtn.setAttribute('aria-label', `Add one ${dish.fullName}`);
            plusBtn.addEventListener('click', () => {
              tableState.items.set(idx, (tableState.items.get(idx) || 0) + 1);
              renderTableSummary();
              updateAddBtnState();
            });

            qtyBox.append(minusBtn, countSpan, plusBtn);

            const priceSpan = document.createElement('span');
            priceSpan.className = 'mono';
            priceSpan.style.color = 'var(--muted)';
            priceSpan.textContent = `$${(dish.price * qty).toFixed(2)}`;

            right.append(qtyBox, priceSpan);
            li.append(nameSpan, right);
            tableItemsList.appendChild(li);
          });
        }
        tableTotalPrice.textContent = `$${totalAmount.toFixed(2)}`;
      }
    }

    if (heroAddBtn) {
      heroAddBtn.addEventListener('click', () => {
        const idx = tableState.activeDishIndex;
        tableState.items.set(idx, (tableState.items.get(idx) || 0) + 1);
        renderTableSummary();
        updateAddBtnState();
      });
    }

    if (tablePill) {
      tablePill.addEventListener('click', () => {
        renderTableSummary();
        openModal(tableModal);
      });
    }

    if (tableClearBtn) {
      tableClearBtn.addEventListener('click', () => {
        tableState.items.clear();
        renderTableSummary();
        updateAddBtnState();
        closeModal(tableModal);
      });
    }

    if (tableReserveBtn) {
      tableReserveBtn.addEventListener('click', () => {
        closeModal(tableModal);
        if (reserveForm) reserveForm.hidden = false;
        if (reserveSuccess) reserveSuccess.hidden = true;
        openModal(reserveModal);
      });
    }

    if (reserveOpenBtn) {
      reserveOpenBtn.addEventListener('click', () => {
        if (reserveForm) reserveForm.hidden = false;
        if (reserveSuccess) reserveSuccess.hidden = true;
        if (reserveFormError) reserveFormError.hidden = true;
        openModal(reserveModal);
      });
    }

    if (reserveForm) {
      reserveForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(reserveForm);
        const guests = String(fd.get('guests') || '4');
        const date = String(fd.get('date') || '').trim();
        const time = String(fd.get('time') || '');
        const name = String(fd.get('name') || '').trim();
        const phone = String(fd.get('phone') || '').trim();

        if (!name || !phone || !date) {
          if (reserveFormError) {
            reserveFormError.textContent = 'PLEASE ENTER YOUR NAME, DATE AND PHONE NUMBER.';
            reserveFormError.hidden = false;
          }
          return;
        }

        if (reserveFormError) reserveFormError.hidden = true;

        let dishNote = '';
        if (tableState.items.size > 0) {
          const names = [];
          tableState.items.forEach((qty, idx) => names.push(`${qty}× ${DISHES[idx].fullName}`));
          dishNote = ` Pre-noted for your table: ${names.join(', ')}.`;
        }

        if (reserveSuccessText) {
          reserveSuccessText.textContent = `Thank you, ${name}. A table for ${guests} on ${date} at ${time} is reserved. Your handi will rest ten minutes off the fire and be opened at your seat.${dishNote}`;
        }

        reserveForm.hidden = true;
        if (reserveSuccess) reserveSuccess.hidden = false;
      });
    }

    // Close triggers (backdrop + close buttons + Escape key)
    document.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', () => {
        const targetId = el.getAttribute('data-close-modal');
        closeModal(document.getElementById(targetId));
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal(tableModal);
        closeModal(reserveModal);
      }
    });

    return { updateAddBtnState };
  }

  /* ------------------------------------------------------------------------
     8. SECTION 8 — TEMPERED OBSIDIAN MIRROR SHATTER ("Grab the perfect combination.")
        Ported directly from GlassShatter.tsx into pure 60fps vanilla Canvas 2D
     ------------------------------------------------------------------------ */
  function initCraftMirrorShatter() {
    const section = document.getElementById('craft');
    const underEl = document.getElementById('craftUnder');
    const canvas = document.getElementById('craftGlassCanvas');
    const replayBtn = document.getElementById('craftReplayBtn');

    if (!section || !underEl || !canvas) return;

    // Physics & fracture constants (exact GlassShatter.tsx calibration)
    const CRACK_SPEED_PX_PER_MS = 3.4;
    const IMPACT_FLASH_DURATION_MS = 230;
    const GRAVITY_PX_PER_S2 = 1520;
    const AIR_DRAG_PER_S = 0.55;
    const MAX_SHATTER_MS = 3400;

    let stage = 'idle'; // 'idle' | 'shattering' | 'revealed'
    let inView = false;
    let rafId = 0;
    let shards = [];
    let bufferCanvas = null;
    let grainTile = null;
    let width = 1440;
    let height = 900;
    let dpr = 1;

    const pointer = { active: false, targetX: 0, targetY: 0, x: 0, y: 0 };
    const impact = { x: 0, y: 0, startTime: 0 };

    // Respect prefers-reduced-motion: bypass glass shatter and show revealed section cleanly
    if (prefersReducedMotion) {
      stage = 'revealed';
      underEl.setAttribute('data-revealed', 'true');
      canvas.hidden = true;
      return;
    }

    function createFilmGrainTile() {
      const tile = document.createElement('canvas');
      tile.width = 128;
      tile.height = 128;
      const ctx = tile.getContext('2d');
      if (!ctx) return tile;
      const img = ctx.createImageData(128, 128);
      const data = img.data;
      for (let i = 0; i < data.length; i += 4) {
        const v = Math.floor(Math.random() * 255);
        data[i] = v;
        data[i + 1] = v;
        data[i + 2] = v;
        data[i + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
      return tile;
    }

    function drawLightBlob(ctx, x, y, radius, rgb, peakAlpha) {
      const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
      grad.addColorStop(0, `rgba(${rgb}, ${peakAlpha})`);
      grad.addColorStop(0.38, `rgba(${rgb}, ${(peakAlpha * 0.48).toFixed(3)})`);
      grad.addColorStop(0.72, `rgba(${rgb}, ${(peakAlpha * 0.14).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawTrackedText(ctx, text, x, y, trackingPx, align) {
      const chars = Array.from(text);
      const widths = chars.map((ch) => ctx.measureText(ch).width);
      const totalWidth =
        widths.reduce((sum, w) => sum + w, 0) +
        Math.max(0, chars.length - 1) * trackingPx;

      let cursorX = x;
      if (align === 'center') cursorX = x - totalWidth / 2;
      else if (align === 'right') cursorX = x - totalWidth;

      const prevAlign = ctx.textAlign;
      ctx.textAlign = 'left';
      for (let i = 0; i < chars.length; i++) {
        ctx.fillText(chars[i], cursorX, y);
        cursorX += widths[i] + trackingPx;
      }
      ctx.textAlign = prevAlign;
    }

    function paintGlassCoverBuffer() {
      if (!bufferCanvas) bufferCanvas = document.createElement('canvas');
      if (!grainTile) grainTile = createFilmGrainTile();

      bufferCanvas.width = Math.max(1, Math.round(width * dpr));
      bufferCanvas.height = Math.max(1, Math.round(height * dpr));

      const ctx = bufferCanvas.getContext('2d');
      if (!ctx) return;

      const serifFont = '"Fraunces", Georgia, "Times New Roman", serif';
      const monoFont = '"DM Mono", ui-monospace, SFMono-Regular, monospace';
      const diag = Math.hypot(width, height);
      const isCompact = width < 700;

      ctx.save();
      ctx.scale(dpr, dpr);

      // 1. Deep obsidian mirror glass base
      ctx.fillStyle = '#050506';
      ctx.fillRect(0, 0, width, height);

      // 2. Four blurred "screen" blended warm mirror atmospheric reflections
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      drawLightBlob(ctx, width * 0.22, height * 0.24, diag * 0.36, '232, 168, 56', 0.34);  // Saffron gold
      drawLightBlob(ctx, width * 0.78, height * 0.30, diag * 0.34, '232, 103, 42', 0.30);  // Tandoor ember
      drawLightBlob(ctx, width * 0.25, height * 0.78, diag * 0.32, '243, 234, 216', 0.16); // Mirror silver-cream
      drawLightBlob(ctx, width * 0.76, height * 0.76, diag * 0.34, '232, 137, 42', 0.34);  // Molten ghee
      ctx.restore();

      // Framing vignette
      const vignette = ctx.createRadialGradient(
        width * 0.5, height * 0.5, diag * 0.14,
        width * 0.5, height * 0.5, diag * 0.65
      );
      vignette.addColorStop(0, 'rgba(5, 5, 6, 0)');
      vignette.addColorStop(1, 'rgba(3, 3, 4, 0.64)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);

      // 3. Subtle tactile film grain
      const grainPattern = ctx.createPattern(grainTile, 'repeat');
      if (grainPattern) {
        ctx.save();
        ctx.globalAlpha = 0.055;
        ctx.globalCompositeOperation = 'overlay';
        ctx.fillStyle = grainPattern;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      }

      // 4. Two translucent diagonal mirror reflection streaks (-32deg)
      ctx.save();
      ctx.translate(width * 0.5, height * 0.5);
      ctx.rotate((-32 * Math.PI) / 180);

      const streak1W = Math.max(115, width * 0.18);
      const streak1X = -width * 0.16;
      const g1 = ctx.createLinearGradient(streak1X, 0, streak1X + streak1W, 0);
      g1.addColorStop(0, 'rgba(255, 252, 245, 0)');
      g1.addColorStop(0.45, 'rgba(255, 252, 245, 0.075)');
      g1.addColorStop(0.55, 'rgba(255, 252, 245, 0.085)');
      g1.addColorStop(1, 'rgba(255, 252, 245, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(streak1X, -diag, streak1W, diag * 2);

      const streak2W = Math.max(36, width * 0.055);
      const streak2X = streak1X + streak1W + Math.max(22, width * 0.04);
      const g2 = ctx.createLinearGradient(streak2X, 0, streak2X + streak2W, 0);
      g2.addColorStop(0, 'rgba(255, 252, 245, 0)');
      g2.addColorStop(0.5, 'rgba(255, 252, 245, 0.058)');
      g2.addColorStop(1, 'rgba(255, 252, 245, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(streak2X, -diag, streak2W, diag * 2);
      ctx.restore();

      // 5. Hairline architectural mirror frame & warm gold corner ticks (top clears fixed header)
      const inset = Math.max(16, Math.min(36, Math.round(Math.min(width, height) * 0.038)));
      const topInset = Math.max(inset, isCompact ? 68 : 82);
      const frameW = width - inset * 2;
      const frameH = height - topInset - inset;

      ctx.strokeStyle = 'rgba(243, 234, 216, 0.14)';
      ctx.lineWidth = 1;
      ctx.strokeRect(inset + 0.5, topInset + 0.5, frameW - 1, frameH - 1);

      const tick = 11;
      ctx.strokeStyle = 'rgba(232, 168, 56, 0.56)';
      ctx.beginPath();
      // Top-left
      ctx.moveTo(inset + 0.5, topInset + tick);
      ctx.lineTo(inset + 0.5, topInset + 0.5);
      ctx.lineTo(inset + tick, topInset + 0.5);
      // Top-right
      ctx.moveTo(width - inset - tick, topInset + 0.5);
      ctx.lineTo(width - inset - 0.5, topInset + 0.5);
      ctx.lineTo(width - inset - 0.5, topInset + tick);
      // Bottom-left
      ctx.moveTo(inset + 0.5, height - inset - tick);
      ctx.lineTo(inset + 0.5, height - inset - 0.5);
      ctx.lineTo(inset + tick, height - inset - 0.5);
      // Bottom-right
      ctx.moveTo(width - inset - tick, height - inset - 0.5);
      ctx.lineTo(width - inset - 0.5, height - inset - 0.5);
      ctx.lineTo(width - inset - 0.5, height - inset - tick);
      ctx.stroke();

      // 6. Corner editorial mono metadata
      const labelSize = isCompact ? 8.5 : 10;
      const labelPad = inset + (isCompact ? 14 : 22);
      const topLabelY = topInset + (isCompact ? 14 : 20);
      const tracking = isCompact ? 1.6 : 2.4;

      ctx.font = `400 ${labelSize}px ${monoFont}`;
      ctx.fillStyle = 'rgba(243, 234, 216, 0.48)';
      ctx.textBaseline = 'top';
      drawTrackedText(ctx, 'SECRET PAIRING · MIRROR', labelPad, topLabelY, tracking, 'left');
      drawTrackedText(ctx, isCompact ? 'HYD · 2026' : 'MR. BIRYANIWALA · 2026', width - labelPad, topLabelY, tracking, 'right');

      ctx.textBaseline = 'bottom';
      drawTrackedText(ctx, isCompact ? 'TAP TO SHATTER' : 'CLICK, TAP OR PRESS ENTER', labelPad, height - labelPad + 2, tracking, 'left');
      drawTrackedText(ctx, 'NAAN · DAL · GHEE', width - labelPad, height - labelPad + 2, tracking, 'right');

      // 7. Monumental centered headline: "Grab the" / "perfect combination."
      const maxTextW = Math.max(240, frameW - (isCompact ? 36 : 96));
      let headlineSize = Math.round(Math.max(36, Math.min(118, Math.min(width * 0.088, height * 0.145))));

      // Measure "perfect combination." to guarantee crisp margins inside the frame at all widths
      ctx.font = `italic 300 ${headlineSize}px ${serifFont}`;
      const measuredW = ctx.measureText('perfect combination.').width;
      if (measuredW > maxTextW) {
        headlineSize = Math.max(28, Math.floor(headlineSize * (maxTextW / measuredW)));
      }

      const lineGap = headlineSize * 0.98;
      const centerY = topInset + frameH * 0.48;

      // Eyebrow
      ctx.font = `400 ${isCompact ? 9 : 10.5}px ${monoFont}`;
      ctx.fillStyle = 'rgba(232, 168, 56, 0.78)';
      ctx.textBaseline = 'middle';
      drawTrackedText(
        ctx,
        'TEMPERED GLASS · BREAK TO REVEAL',
        width * 0.5,
        centerY - lineGap * 1.18,
        isCompact ? 2.0 : 3.2,
        'center'
      );

      // Line 1: "Grab the" — crisp cream Fraunces
      ctx.font = `400 ${headlineSize}px ${serifFont}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#f8f2e6';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
      ctx.shadowBlur = 24;
      ctx.fillText('Grab the', width * 0.5, centerY - lineGap * 0.44);

      // Line 2: "perfect combination." — italic Fraunces with warm gold-to-ghee gradient
      ctx.font = `italic 300 ${headlineSize}px ${serifFont}`;
      const gradSpan = Math.min(width * 0.42, headlineSize * 4.5);
      const textGrad = ctx.createLinearGradient(
        width * 0.5 - gradSpan, centerY,
        width * 0.5 + gradSpan, centerY + lineGap
      );
      textGrad.addColorStop(0, '#f7df9d');
      textGrad.addColorStop(0.5, '#e8a838');
      textGrad.addColorStop(1, '#e87a2a');
      ctx.fillStyle = textGrad;
      ctx.fillText('perfect combination.', width * 0.5, centerY + lineGap * 0.48);
      ctx.shadowBlur = 0;

      // Divider hairline & interactive shatter cue
      const cueY = centerY + lineGap * (isCompact ? 1.82 : 1.46);
      ctx.strokeStyle = 'rgba(232, 168, 56, 0.46)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(width * 0.5 - 24, cueY - 18);
      ctx.lineTo(width * 0.5 + 24, cueY - 18);
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.font = `400 ${isCompact ? 9.5 : 10.5}px ${monoFont}`;
      ctx.fillStyle = 'rgba(243, 234, 216, 0.65)';
      ctx.textBaseline = 'middle';
      drawTrackedText(
        ctx,
        isCompact ? 'TAP ANYWHERE TO BREAK THE MIRROR' : 'CLICK ANYWHERE TO SHATTER THE MIRROR',
        width * 0.5,
        cueY + 6,
        isCompact ? 1.8 : 2.8,
        'center'
      );

      ctx.restore();
    }

    function syncBuffers() {
      const rect = section.getBoundingClientRect();
      width = Math.max(300, Math.round(rect.width));
      height = Math.max(460, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      paintGlassCoverBuffer();
    }

    function buildRadialFractureMesh(impactX, impactY) {
      const maxDist = Math.max(
        Math.hypot(impactX, impactY),
        Math.hypot(width - impactX, impactY),
        Math.hypot(impactX, height - impactY),
        Math.hypot(width - impactX, height - impactY)
      ) * 1.14;

      const isCompact = width < 700;
      const spokes = isCompact ? 14 : 18;
      const ringCount = isCompact ? 6 : 7;
      const minR = isCompact ? 22 : 28;
      const angleStep = (Math.PI * 2) / spokes;

      const rings = [];
      for (let rIdx = 0; rIdx < ringCount; rIdx++) {
        const t = rIdx / (ringCount - 1);
        const baseRadius = minR * Math.pow(maxDist / minR, t);
        const prevRadius = rIdx === 0 ? 0 : minR * Math.pow(maxDist / minR, (rIdx - 1) / (ringCount - 1));
        const bandThickness = baseRadius - prevRadius;
        const isOuter = rIdx === ringCount - 1;

        const ringPts = [];
        const spinOffset = (rIdx % 2) * (angleStep * 0.35);

        for (let s = 0; s < spokes; s++) {
          const baseAngle = s * angleStep + spinOffset;
          const angJit = isOuter ? 0 : (Math.random() - 0.5) * angleStep * 0.54;
          const radJit = isOuter ? 0 : (Math.random() - 0.5) * bandThickness * 0.34;
          const rad = Math.max(8, baseRadius + radJit);
          const ang = baseAngle + angJit;
          ringPts.push({
            x: impactX + Math.cos(ang) * rad,
            y: impactY + Math.sin(ang) * rad
          });
        }
        rings.push(ringPts);
      }

      const rawTriangles = [];
      const origin = { x: impactX, y: impactY };
      const innerRing = rings[0];
      for (let s = 0; s < spokes; s++) {
        rawTriangles.push([origin, innerRing[s], innerRing[(s + 1) % spokes]]);
      }

      for (let rIdx = 0; rIdx < ringCount - 1; rIdx++) {
        const rA = rings[rIdx];
        const rB = rings[rIdx + 1];
        for (let s = 0; s < spokes; s++) {
          const next = (s + 1) % spokes;
          const a0 = rA[s], a1 = rA[next];
          const b0 = rB[s], b1 = rB[next];
          if ((rIdx + s) % 2 === 0) {
            rawTriangles.push([a0, b0, b1]);
            rawTriangles.push([a0, b1, a1]);
          } else {
            rawTriangles.push([a0, b0, a1]);
            rawTriangles.push([a1, b0, b1]);
          }
        }
      }

      const out = [];
      for (let tIdx = 0; tIdx < rawTriangles.length; tIdx++) {
        const [p0, p1, p2] = rawTriangles[tIdx];
        const rawMinX = Math.min(p0.x, p1.x, p2.x);
        const rawMaxX = Math.max(p0.x, p1.x, p2.x);
        const rawMinY = Math.min(p0.y, p1.y, p2.y);
        const rawMaxY = Math.max(p0.y, p1.y, p2.y);

        if (rawMaxX <= 0 || rawMinX >= width || rawMaxY <= 0 || rawMinY >= height) continue;

        const bx = Math.max(0, Math.floor(rawMinX));
        const by = Math.max(0, Math.floor(rawMinY));
        const right = Math.min(width, Math.ceil(rawMaxX));
        const bottom = Math.min(height, Math.ceil(rawMaxY));
        const bw = right - bx;
        const bh = bottom - by;
        if (bw <= 1 || bh <= 1) continue;

        const cx = (p0.x + p1.x + p2.x) / 3;
        const cy = (p0.y + p1.y + p2.y) / 3;
        const dx = cx - impactX;
        const dy = cy - impactY;
        const dist = Math.hypot(dx, dy);
        const normDist = Math.min(1, dist / maxDist);
        const dirX = dist > 0.01 ? dx / dist : Math.cos(Math.random() * Math.PI * 2);
        const dirY = dist > 0.01 ? dy / dist : Math.sin(Math.random() * Math.PI * 2);

        const localPts = [
          { x: p0.x - cx, y: p0.y - cy },
          { x: p1.x - cx, y: p1.y - cy },
          { x: p2.x - cx, y: p2.y - cy }
        ];

        const seatedPts = localPts.map((pt) => {
          const len = Math.hypot(pt.x, pt.y) || 1;
          return {
            x: pt.x + (pt.x / len) * 0.65,
            y: pt.y + (pt.y / len) * 0.65
          };
        });

        const maxRadius = Math.max(
          Math.hypot(localPts[0].x, localPts[0].y),
          Math.hypot(localPts[1].x, localPts[1].y),
          Math.hypot(localPts[2].x, localPts[2].y)
        );

        const crackTime = dist / CRACK_SPEED_PX_PER_MS;
        const releaseTime = crackTime + 85 + normDist * 155 + Math.random() * 60;
        const radialSpeed = (260 + 620 * Math.pow(1 - normDist, 1.35)) * (0.76 + Math.random() * 0.56);
        const upwardBurst = 135 + Math.random() * 215;

        out.push({
          localPts,
          seatedPts,
          bx, by, bw, bh,
          origX: cx, origY: cy,
          dist,
          x: cx, y: cy,
          vx: dirX * radialSpeed + (Math.random() - 0.5) * 90,
          vy: dirY * radialSpeed - upwardBurst,
          rot: 0,
          vRot: (Math.random() < 0.5 ? -1 : 1) * (1.4 + Math.random() * 4.4),
          flip: 0,
          vFlip: (Math.random() < 0.5 ? -1 : 1) * (2.2 + Math.random() * 4.8),
          crackTime,
          releaseTime,
          maxRadius,
          glintOffset: Math.random() * Math.PI * 2,
          alive: true
        });
      }
      return out;
    }

    function drawIdleFrame() {
      if (!bufferCanvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(bufferCanvas, 0, 0, width, height);

      // Damped warm-white specular mirror spotlight following cursor
      if (pointer.active) {
        pointer.x += (pointer.targetX - pointer.x) * 0.14;
        pointer.y += (pointer.targetY - pointer.y) * 0.14;
        const radius = Math.max(190, Math.min(340, Math.min(width, height) * 0.36));
        ctx.globalCompositeOperation = 'screen';
        const spot = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, radius);
        spot.addColorStop(0, 'rgba(255, 248, 232, 0.19)');
        spot.addColorStop(0.42, 'rgba(232, 168, 56, 0.065)');
        spot.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = spot;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function stopLoop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function startLoop() {
      stopLoop();
      let prevTime = performance.now();

      function tick(now) {
        const dt = Math.min((now - prevTime) / 1000, 0.05);
        prevTime = now;

        if (stage === 'revealed') {
          rafId = 0;
          return;
        }

        if (stage === 'idle') {
          if (!inView) {
            rafId = 0;
            return;
          }
          drawIdleFrame();
          rafId = requestAnimationFrame(tick);
          return;
        }

        // Active shattering physics frame
        const ctx = canvas.getContext('2d');
        if (!ctx || !bufferCanvas) {
          rafId = 0;
          return;
        }

        const elapsedMs = now - impact.startTime;
        const crackRadius = elapsedMs * CRACK_SPEED_PX_PER_MS;
        const dragFactor = Math.exp(-AIR_DRAG_PER_S * dt);

        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);

        let aliveCount = 0;

        for (let i = 0; i < shards.length; i++) {
          const s = shards[i];
          if (!s.alive) continue;

          if (elapsedMs < s.releaseTime) {
            // Still seated — cracking outward from impact point
            aliveCount++;
            const pts = s.seatedPts;

            ctx.save();
            ctx.translate(s.origX, s.origY);
            ctx.beginPath();
            ctx.moveTo(pts[0].x, pts[0].y);
            ctx.lineTo(pts[1].x, pts[1].y);
            ctx.lineTo(pts[2].x, pts[2].y);
            ctx.closePath();
            ctx.clip();

            ctx.drawImage(
              bufferCanvas,
              s.bx * dpr, s.by * dpr, s.bw * dpr, s.bh * dpr,
              s.bx - s.origX, s.by - s.origY, s.bw, s.bh
            );
            ctx.restore();

            if (s.dist <= crackRadius) {
              const crackAlpha = Math.min(0.9, 0.46 + (crackRadius - s.dist) / 140);
              ctx.save();
              ctx.translate(s.origX, s.origY);
              ctx.beginPath();
              ctx.moveTo(s.localPts[0].x, s.localPts[0].y);
              ctx.lineTo(s.localPts[1].x, s.localPts[1].y);
              ctx.lineTo(s.localPts[2].x, s.localPts[2].y);
              ctx.closePath();
              ctx.strokeStyle = `rgba(255, 250, 240, ${crackAlpha.toFixed(3)})`;
              ctx.lineWidth = 1.05;
              ctx.stroke();
              ctx.restore();
            }
            continue;
          }

          // Released shard: burst, gravity, air drag, spin & 3D flip
          s.vx *= dragFactor;
          s.vy = (s.vy + GRAVITY_PX_PER_S2 * dt) * dragFactor;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.rot += s.vRot * dt;
          s.flip += s.vFlip * dt;

          if (
            s.y - s.maxRadius > height + 110 ||
            s.x + s.maxRadius < -110 ||
            s.x - s.maxRadius > width + 110
          ) {
            s.alive = false;
            continue;
          }

          aliveCount++;
          const cosFlip = Math.cos(s.flip);
          const scaleX = Math.abs(cosFlip) < 0.04 ? (cosFlip >= 0 ? 0.04 : -0.04) : cosFlip;
          const pts = s.localPts;

          ctx.save();
          ctx.translate(s.x, s.y);
          ctx.rotate(s.rot);
          ctx.scale(scaleX, 1);

          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          ctx.lineTo(pts[1].x, pts[1].y);
          ctx.lineTo(pts[2].x, pts[2].y);
          ctx.closePath();

          ctx.save();
          ctx.clip();
          ctx.drawImage(
            bufferCanvas,
            s.bx * dpr, s.by * dpr, s.bw * dpr, s.bh * dpr,
            s.bx - s.origX, s.by - s.origY, s.bw, s.bh
          );

          // Mirror light-catch specular glint while tumbling
          const glintRaw = Math.max(0, Math.sin(s.flip * 2 + s.glintOffset));
          const glint = Math.pow(glintRaw, 3) * 0.52;
          if (glint > 0.02) {
            ctx.fillStyle = `rgba(255, 250, 236, ${glint.toFixed(3)})`;
            ctx.fillRect(s.bx - s.origX, s.by - s.origY, s.bw, s.bh);
          }
          ctx.restore();

          // Illuminated fracture edge
          ctx.strokeStyle = 'rgba(255, 248, 234, 0.74)';
          ctx.lineWidth = 1.05;
          ctx.stroke();
          ctx.restore();
        }

        // Brief radial impact flash (~230ms)
        if (elapsedMs < IMPACT_FLASH_DURATION_MS) {
          const flashT = 1 - elapsedMs / IMPACT_FLASH_DURATION_MS;
          const alpha = flashT * flashT * 0.76;
          const flashR = Math.max(width, height) * (0.28 + (1 - flashT) * 0.42);
          const flashGrad = ctx.createRadialGradient(impact.x, impact.y, 0, impact.x, impact.y, flashR);
          flashGrad.addColorStop(0, `rgba(255, 252, 244, ${alpha.toFixed(3)})`);
          flashGrad.addColorStop(0.45, `rgba(248, 212, 146, ${(alpha * 0.44).toFixed(3)})`);
          flashGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.globalCompositeOperation = 'screen';
          ctx.fillStyle = flashGrad;
          ctx.fillRect(0, 0, width, height);
        }

        ctx.restore();

        if (aliveCount === 0 || elapsedMs > MAX_SHATTER_MS) {
          shards = [];
          stage = 'revealed';
          canvas.hidden = true;
          canvas.classList.remove('is-shattering');
          if (replayBtn) {
            replayBtn.hidden = false;
            requestAnimationFrame(() => replayBtn.classList.add('is-visible'));
          }
          rafId = 0;
          return;
        }

        rafId = requestAnimationFrame(tick);
      }

      rafId = requestAnimationFrame(tick);
    }

    function triggerShatter(impactX, impactY) {
      if (stage !== 'idle') return;
      if (!bufferCanvas || bufferCanvas.width <= 1) syncBuffers();

      shards = buildRadialFractureMesh(impactX, impactY);
      impact.x = impactX;
      impact.y = impactY;
      impact.startTime = performance.now();

      canvas.blur();
      canvas.classList.add('is-shattering');
      stage = 'shattering';
      underEl.setAttribute('data-revealed', 'true');

      section.classList.remove('is-shaking');
      void section.offsetWidth;
      section.classList.add('is-shaking');

      startLoop();
    }

    function resetMirror() {
      stopLoop();
      shards = [];
      stage = 'idle';
      underEl.setAttribute('data-revealed', 'false');
      section.classList.remove('is-shaking');
      if (replayBtn) {
        replayBtn.classList.remove('is-visible');
        replayBtn.hidden = true;
      }
      canvas.hidden = false;
      canvas.classList.remove('is-shattering');
      syncBuffers();
      drawIdleFrame();
      if (inView) startLoop();
    }

    section.addEventListener('animationend', () => {
      section.classList.remove('is-shaking');
    });

    canvas.addEventListener('click', (e) => {
      const rect = canvas.getBoundingClientRect();
      triggerShatter(e.clientX - rect.left, e.clientY - rect.top);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (stage !== 'idle') return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (!pointer.active) {
        pointer.x = x;
        pointer.y = y;
      }
      pointer.active = true;
      pointer.targetX = x;
      pointer.targetY = y;
      if (!rafId && inView) startLoop();
    });

    canvas.addEventListener('pointerleave', () => {
      pointer.active = false;
    });

    canvas.addEventListener('keydown', (e) => {
      if (stage !== 'idle') return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerShatter(width * 0.5, height * 0.5);
      }
    });

    if (replayBtn) {
      replayBtn.addEventListener('click', resetMirror);
    }

    // Only animate idle spotlight while #craft is visible in the viewport
    if ('IntersectionObserver' in window) {
      const visObs = new IntersectionObserver(
        (entries) => {
          inView = entries[0] ? entries[0].isIntersecting : false;
          if (inView && stage === 'idle') {
            if (!bufferCanvas) syncBuffers();
            drawIdleFrame();
            startLoop();
          } else if (!inView && stage === 'idle') {
            stopLoop();
          }
        },
        { threshold: 0.05 }
      );
      visObs.observe(section);
    } else {
      inView = true;
    }

    window.addEventListener('resize', () => {
      if (stage === 'idle') {
        syncBuffers();
        drawIdleFrame();
      }
    }, { passive: true });

    // Wait for Google Fonts before painting final crisp Fraunces/DM Mono cover text
    const paintInitial = () => {
      syncBuffers();
      drawIdleFrame();
      if (inView && stage === 'idle') startLoop();
    };

    paintInitial();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (stage === 'idle') {
          syncBuffers();
          drawIdleFrame();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     9. SECTION 6 — TANDOOR FIRELIGHT LANTERN & RISING CHARCOAL EMBERS
        Ported directly from Flashlight.tsx into pure 60fps vanilla Canvas 2D
     ------------------------------------------------------------------------ */
  function initTandoorFirelight() {
    const section = document.getElementById('tandoor');
    const embersCanvas = document.getElementById('tandoorEmbersCanvas');
    const darkCanvas = document.getElementById('tandoorDarkCanvas');
    const amberTint = document.getElementById('tandoorAmberTint');
    const toggleBtn = document.getElementById('tandoorTorchToggle');
    const cueEl = document.getElementById('tandoorCue');

    if (!section || !embersCanvas || !darkCanvas) return;
    if (prefersReducedMotion) {
      section.classList.add('is-floodlit');
      return;
    }

    // Exact Flashlight.tsx lantern calibration tuned for Tandoor coal fire
    const EMBER_COUNT = 68;
    const LERP_FACTOR_60HZ = 0.12;
    const IDLE_WANDER_DELAY_MS = 2800;
    const CLICK_PULSE_PX = 140;
    const PULSE_DECAY_PER_S = 3.4;
    const MIN_LIGHT_RADIUS = 195;
    const MAX_LIGHT_RADIUS = 340;

    let width = 1440;
    let height = 900;
    let dpr = 1;
    let inView = false;
    let torchEnabled = true;
    let rafId = 0;
    let embers = [];
    const startTime = performance.now();

    const light = {
      x: 500,
      y: 420,
      targetX: 500,
      targetY: 420,
      pulse: 0,
      smoothNoise: 0,
      lastInputTime: startTime - IDLE_WANDER_DELAY_MS, // Start gracefully sweeping on first view
      wanderActive: true,
      wanderOriginTime: startTime
    };

    function createEmbers(w, h) {
      const list = [];
      for (let i = 0; i < EMBER_COUNT; i++) {
        list.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vy: -(10 + Math.random() * 26), // Rising gently like tandoor coal sparks
          driftAmp: 8 + Math.random() * 20,
          driftFreq: 0.5 + Math.random() * 0.9,
          driftPhase: Math.random() * Math.PI * 2,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 1.6 + Math.random() * 2.8,
          radius: 1.2 + Math.random() * 1.9,
          warmth: Math.random() // 0 = incandescent gold, 1 = deep ember orange-red
        });
      }
      return list;
    }

    function syncCanvases() {
      const rect = section.getBoundingClientRect();
      width = Math.max(300, Math.round(rect.width));
      height = Math.max(480, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      [embersCanvas, darkCanvas, amberTint].forEach((c) => {
        if (!c) return;
        c.width = Math.round(width * dpr);
        c.height = Math.round(height * dpr);
      });

      embers = createEmbers(width, height);

      if (light.x > width || light.y > height) {
        light.x = width * 0.5;
        light.y = height * 0.55;
        light.targetX = light.x;
        light.targetY = light.y;
      }
    }

    function pointToLocal(clientX, clientY) {
      const rect = section.getBoundingClientRect();
      return {
        x: clamp(clientX - rect.left, 0, rect.width),
        y: clamp(clientY - rect.top, 0, rect.height)
      };
    }

    section.addEventListener('pointermove', (e) => {
      if (!torchEnabled) return;
      const pt = pointToLocal(e.clientX, e.clientY);
      light.targetX = pt.x;
      light.targetY = pt.y;
      light.lastInputTime = performance.now();
      light.wanderActive = false;
    }, { passive: true });

    section.addEventListener('pointerdown', (e) => {
      if (!torchEnabled) return;
      if (e.target && e.target.closest && e.target.closest('#tandoorTorchToggle')) return;
      const pt = pointToLocal(e.clientX, e.clientY);
      light.targetX = pt.x;
      light.targetY = pt.y;
      light.lastInputTime = performance.now();
      light.wanderActive = false;
      // +140px warm coal firelight flare on click/tap
      light.pulse = CLICK_PULSE_PX;
    }, { passive: true });

    section.addEventListener('touchmove', (e) => {
      if (!torchEnabled || !e.touches.length) return;
      const pt = pointToLocal(e.touches[0].clientX, e.touches[0].clientY);
      light.targetX = pt.x;
      light.targetY = pt.y;
      light.lastInputTime = performance.now();
      light.wanderActive = false;
    }, { passive: true });

    if (toggleBtn) {
      const labelSpan = toggleBtn.querySelector('span:last-child');
      toggleBtn.addEventListener('click', () => {
        torchEnabled = !torchEnabled;
        section.classList.toggle('is-floodlit', !torchEnabled);
        toggleBtn.setAttribute('aria-pressed', torchEnabled ? 'true' : 'false');
        if (labelSpan) {
          labelSpan.textContent = torchEnabled ? 'FIRELIGHT ON' : 'TORCH MODE';
        }
        if (cueEl) {
          cueEl.textContent = torchEnabled
            ? 'MOVE CURSOR TO EXPLORE · CLICK TO STOKE THE COALS'
            : 'FULL LIGHTING ACTIVE · SWITCH BACK TO EXPLORE BY FIRELIGHT';
        }
      });
    }

    let prevTime = performance.now();

    function stopLoop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function startLoop() {
      if (rafId) return;
      prevTime = performance.now();

      function tick(now) {
        if (!inView) {
          rafId = 0;
          return;
        }

        const dt = Math.min((now - prevTime) / 1000, 0.05);
        prevTime = now;
        const elapsedSec = (now - startTime) * 0.001;

        // 1. Idle Lissajous wander sweeping gracefully across "Made for fire." & all 3 Tandoor cards
        if (torchEnabled && now - light.lastInputTime > IDLE_WANDER_DELAY_MS) {
          if (!light.wanderActive) {
            light.wanderActive = true;
            light.wanderOriginTime = now;
          }
          const wt = (now - light.wanderOriginTime) * 0.001;
          light.targetX = width * (0.5 + 0.34 * Math.sin(wt * 0.62 + 0.35));
          light.targetY = height * (0.54 + 0.24 * Math.sin(wt * 0.94));
        }

        // Frame-rate normalized ~0.12 pointer lerp
        const lerpAlpha = 1 - Math.pow(1 - LERP_FACTOR_60HZ, dt * 60);
        light.x += (light.targetX - light.x) * lerpAlpha;
        light.y += (light.targetY - light.y) * lerpAlpha;

        // Exponential decay of click/tap fire-flare pulse
        if (light.pulse > 0.25) {
          light.pulse *= Math.exp(-PULSE_DECAY_PER_S * dt);
        } else {
          light.pulse = 0;
        }

        // Clamped lantern radius + multi-harmonic organic flame flicker
        const baseRadius = clamp(width * 0.23, MIN_LIGHT_RADIUS, MAX_LIGHT_RADIUS);
        const targetNoise = (Math.random() - 0.5) * 2;
        light.smoothNoise += (targetNoise - light.smoothNoise) * 0.22;
        const flicker =
          1 +
          Math.sin(elapsedSec * 7.4) * 0.018 +
          Math.sin(elapsedSec * 17.8 + 1.3) * 0.012 +
          Math.sin(elapsedSec * 31.2) * 0.006 +
          light.smoothNoise * 0.018;

        const activeRadius = (baseRadius + light.pulse) * flicker;

        // 2. Render Layer 1: Hearth bottom coal glow + ~68 rising glowing embers
        const eCtx = embersCanvas.getContext('2d');
        if (eCtx) {
          eCtx.save();
          eCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
          eCtx.clearRect(0, 0, width, height);

          // Subtle charcoal hearth warmth along lower edge
          const hearthGrad = eCtx.createLinearGradient(0, height * 0.65, 0, height);
          hearthGrad.addColorStop(0, 'rgba(226, 85, 42, 0)');
          hearthGrad.addColorStop(1, 'rgba(226, 85, 42, 0.11)');
          eCtx.fillStyle = hearthGrad;
          eCtx.fillRect(0, height * 0.65, width, height * 0.35);

          for (let i = 0; i < embers.length; i++) {
            const em = embers[i];
            em.y += em.vy * dt;
            if (em.y < -16) {
              em.y = height + 14;
              em.x = Math.random() * width;
            }
            const drawX = em.x + Math.sin(elapsedSec * em.driftFreq + em.driftPhase) * em.driftAmp;
            const tw = 0.5 + 0.5 * Math.sin(elapsedSec * em.twinkleSpeed + em.twinklePhase);
            const alpha = 0.16 + tw * tw * 0.82;

            const glowR = em.radius * 5.4;
            const gCol = Math.round(196 - em.warmth * 96);
            const bCol = Math.round(92 - em.warmth * 64);

            const grad = eCtx.createRadialGradient(drawX, em.y, 0, drawX, em.y, glowR);
            grad.addColorStop(0, `rgba(255, ${gCol}, ${bCol}, ${(alpha * 0.92).toFixed(3)})`);
            grad.addColorStop(0.4, `rgba(240, ${Math.max(40, gCol - 35)}, 28, ${(alpha * 0.34).toFixed(3)})`);
            grad.addColorStop(1, 'rgba(226, 85, 42, 0)');
            eCtx.fillStyle = grad;
            eCtx.beginPath();
            eCtx.arc(drawX, em.y, glowR, 0, Math.PI * 2);
            eCtx.fill();

            eCtx.fillStyle = `rgba(255, 242, 204, ${(alpha * 0.95).toFixed(3)})`;
            eCtx.beginPath();
            eCtx.arc(drawX, em.y, em.radius * 0.62, 0, Math.PI * 2);
            eCtx.fill();
          }
          eCtx.restore();
        }

        // 3. Render Layer 3 & Layer 4 when torch mode is active (pure Canvas 2D — zero DOM mutations)
        if (torchEnabled) {
          if (amberTint && amberTint.getContext) {
            const tCtx = amberTint.getContext('2d');
            if (tCtx) {
              tCtx.save();
              tCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
              tCtx.clearRect(0, 0, width, height);
              const tintR = activeRadius * 1.18;
              const pulseBoost = (light.pulse / CLICK_PULSE_PX) * 0.14;
              const peakA = (0.28 + pulseBoost).toFixed(3);
              const midA = (0.13 + pulseBoost * 0.5).toFixed(3);
              const tintGrad = tCtx.createRadialGradient(light.x, light.y, 0, light.x, light.y, tintR);
              tintGrad.addColorStop(0, `rgba(255, 168, 66, ${peakA})`);
              tintGrad.addColorStop(0.42, `rgba(226, 94, 38, ${midA})`);
              tintGrad.addColorStop(0.72, 'rgba(164, 58, 18, 0.03)');
              tintGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
              tCtx.fillStyle = tintGrad;
              tCtx.beginPath();
              tCtx.arc(light.x, light.y, tintR, 0, Math.PI * 2);
              tCtx.fill();
              tCtx.restore();
            }
          }

          const dCtx = darkCanvas.getContext('2d');
          if (dCtx) {
            dCtx.save();
            dCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
            dCtx.globalCompositeOperation = 'source-over';
            dCtx.clearRect(0, 0, width, height);
            dCtx.fillStyle = 'rgba(4, 3, 3, 0.87)';
            dCtx.fillRect(0, 0, width, height);

            // Soft destination-out firelight beam (exact Flashlight.tsx stop curve)
            dCtx.globalCompositeOperation = 'destination-out';
            const hole = dCtx.createRadialGradient(light.x, light.y, 0, light.x, light.y, activeRadius);
            hole.addColorStop(0, 'rgba(0, 0, 0, 1)');
            hole.addColorStop(0.36, 'rgba(0, 0, 0, 0.92)');
            hole.addColorStop(0.72, 'rgba(0, 0, 0, 0.35)');
            hole.addColorStop(1, 'rgba(0, 0, 0, 0)');

            dCtx.fillStyle = hole;
            dCtx.beginPath();
            dCtx.arc(light.x, light.y, activeRadius, 0, Math.PI * 2);
            dCtx.fill();
            dCtx.restore();
          }
        }

        rafId = requestAnimationFrame(tick);
      }

      rafId = requestAnimationFrame(tick);
    }

    syncCanvases();

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          inView = entries[0] ? entries[0].isIntersecting : false;
          if (inView) {
            syncCanvases();
            startLoop();
          } else {
            stopLoop();
          }
        },
        { threshold: 0.04 }
      );
      obs.observe(section);
    } else {
      inView = true;
      startLoop();
    }

    window.addEventListener('resize', () => {
      if (inView) syncCanvases();
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     10. HERO PHYSICAL BRASS PULL-CORD LIGHT/DARK SWITCH
         Ported from LightSwitch.tsx (stiffness 520, damping 9, mass 0.6 + radial flash)
     ------------------------------------------------------------------------ */
  function initPullCordThemeSwitch(onThemeChange) {
    const wrapEl = document.getElementById('pullSwitch');
    const cordEl = document.getElementById('pullSwitchCord');
    const beadEl = document.getElementById('pullSwitchBead');
    const glowEl = document.getElementById('pullSwitchGlow');
    const hintEl = document.getElementById('pullSwitchHint');
    const flashEl = document.getElementById('themeFlash');

    if (!wrapEl || !cordEl || !beadEl) return;

    const PULL_THRESHOLD_PX = 28;
    const MAX_PULL_PX = 64;
    const getRestCordLen = () => (window.innerWidth <= 860 ? 60 : 64);
    const STIFFNESS = 520;
    const DAMPING = 9;
    const MASS = 0.6;

    let isDark = true; // Site boots in late-night dark mode
    let beadY = 0;
    let velocity = 0;
    let springRaf = 0;
    let isDragging = false;
    let dragStartClientY = 0;
    let maxDragDelta = 0;
    let activePointerId = null;

    function renderCord() {
      const len = Math.max(18, getRestCordLen() + beadY);
      cordEl.style.height = `${len.toFixed(2)}px`;
      const scale = beadEl.classList.contains('is-pressing') ? 1.1 : 1;
      beadEl.style.transform = `translate3d(0, ${beadY.toFixed(2)}px, 0) scale(${scale})`;

      const armed = beadY > PULL_THRESHOLD_PX;
      beadEl.classList.toggle('is-armed', armed);

      if (glowEl) {
        let glowOpacity = 0;
        if (beadY > 0) {
          if (beadY <= PULL_THRESHOLD_PX) {
            glowOpacity = (beadY / PULL_THRESHOLD_PX) * 0.65;
          } else {
            glowOpacity = 0.65 + clamp((beadY - PULL_THRESHOLD_PX) / (MAX_PULL_PX - PULL_THRESHOLD_PX), 0, 1) * 0.35;
          }
        }
        glowEl.style.opacity = glowOpacity.toFixed(3);
      }
    }

    function stopSpring() {
      if (springRaf) {
        cancelAnimationFrame(springRaf);
        springRaf = 0;
      }
    }

    // Exact underdamped spring bounce back to y=0 (stiffness 520, damping 9, mass 0.6)
    function springBackToRest() {
      stopSpring();
      if (prefersReducedMotion) {
        beadY = 0;
        velocity = 0;
        renderCord();
        return;
      }

      let lastTime = performance.now();
      function step(now) {
        const dt = Math.min((now - lastTime) / 1000, 0.04);
        lastTime = now;

        // 4 sub-steps keep stiffness=520 unconditionally stable
        const subSteps = 4;
        const subDt = dt / subSteps;
        for (let i = 0; i < subSteps; i++) {
          const force = -STIFFNESS * beadY - DAMPING * velocity;
          const accel = force / MASS;
          velocity += accel * subDt;
          beadY += velocity * subDt;
        }

        renderCord();

        if (Math.abs(beadY) < 0.15 && Math.abs(velocity) < 1.2) {
          beadY = 0;
          velocity = 0;
          renderCord();
          springRaf = 0;
          return;
        }
        springRaf = requestAnimationFrame(step);
      }
      springRaf = requestAnimationFrame(step);
    }

    function fireRadialFlash(switchingToDark) {
      if (!flashEl || prefersReducedMotion) return;
      const rect = beadEl.getBoundingClientRect();
      const fx = Math.round(rect.left + rect.width * 0.5);
      const fy = Math.round(rect.top + rect.height * 0.5);

      flashEl.style.setProperty('--flash-x', `${fx}px`);
      flashEl.style.setProperty('--flash-y', `${fy}px`);
      flashEl.style.transformOrigin = `${fx}px ${fy}px`;

      flashEl.classList.remove('is-flash-light', 'is-flash-dark');
      void flashEl.offsetWidth;
      flashEl.classList.add(switchingToDark ? 'is-flash-dark' : 'is-flash-light');
    }

    function commitToggle() {
      isDark = !isDark;
      const root = document.documentElement;
      if (isDark) {
        root.removeAttribute('data-theme');
      } else {
        root.setAttribute('data-theme', 'light');
      }

      wrapEl.classList.add('has-toggled');
      beadEl.setAttribute('aria-checked', isDark ? 'true' : 'false');
      beadEl.setAttribute(
        'aria-label',
        isDark
          ? 'Pull or click brass cord to switch to warm daylight mode'
          : 'Pull or click brass cord to switch to late-night dark mode'
      );

      if (hintEl) {
        hintEl.textContent = isDark ? 'PULL FOR DAY' : 'PULL FOR NIGHT';
      }

      if (typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate(10);
      }

      if (onThemeChange) onThemeChange();
      fireRadialFlash(isDark);
    }

    // Brisk physical pull animation for direct clicks or keyboard Enter/Space
    function triggerSimulatedPull() {
      stopSpring();

      if (prefersReducedMotion) {
        commitToggle();
        return;
      }

      beadEl.classList.add('is-pressing');
      const start = performance.now();
      const pullDur = 140;
      const targetPull = 44;

      function pullStep(now) {
        const t = clamp((now - start) / pullDur, 0, 1);
        const eased = 1 - Math.pow(1 - t, 2);
        beadY = eased * targetPull;
        renderCord();
        if (t < 1) {
          springRaf = requestAnimationFrame(pullStep);
        } else {
          springRaf = 0;
          beadEl.classList.remove('is-pressing');
          commitToggle();
          velocity = -40;
          springBackToRest();
        }
      }
      springRaf = requestAnimationFrame(pullStep);
    }

    beadEl.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      e.preventDefault();
      stopSpring();
      isDragging = true;
      activePointerId = e.pointerId;
      dragStartClientY = e.clientY;
      maxDragDelta = 0;
      beadEl.classList.add('is-pressing');
      try { beadEl.setPointerCapture(e.pointerId); } catch (_) {}
      renderCord();
    });

    beadEl.addEventListener('pointermove', (e) => {
      if (!isDragging || e.pointerId !== activePointerId) return;
      const dy = e.clientY - dragStartClientY;
      if (dy > maxDragDelta) maxDragDelta = dy;
      if (dy <= 0) {
        beadY = dy * 0.1;
      } else if (dy <= MAX_PULL_PX) {
        beadY = dy;
      } else {
        beadY = MAX_PULL_PX + (dy - MAX_PULL_PX) * 0.12;
      }
      renderCord();
    });

    function finishDrag(e) {
      if (!isDragging || (activePointerId !== null && e.pointerId !== activePointerId)) return;
      isDragging = false;
      activePointerId = null;
      beadEl.classList.remove('is-pressing');

      if (beadY > PULL_THRESHOLD_PX) {
        commitToggle();
        velocity = 0;
        springBackToRest();
      } else if (maxDragDelta < 8) {
        triggerSimulatedPull();
      } else {
        velocity = 0;
        springBackToRest();
      }
    }

    beadEl.addEventListener('pointerup', finishDrag);
    beadEl.addEventListener('pointercancel', finishDrag);

    beadEl.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      if (e.repeat) return;
      e.preventDefault();
      triggerSimulatedPull();
    });

    window.addEventListener('resize', renderCord, { passive: true });
    renderCord();
  }

  /* ------------------------------------------------------------------------
     BOOTSTRAP
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    const modals = initModals();
    const hero = initHeroSlider(modals.updateAddBtnState);
    initPullCordThemeSwitch(hero.refreshAccent);
    initRevealObserver();
    initScrollChoreography();
    initMenu();
    initTandoorFirelight();
    initCraftMirrorShatter();

    initLoader(() => {
      hero.startAuto();
    });
  });
})();
