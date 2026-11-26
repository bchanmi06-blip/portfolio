(() => {
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const validSections = new Set(navLinks.map((link) => link.dataset.section));
  const revealSections = Array.from(document.querySelectorAll('.reveal-section'));

  function setActiveSection(sectionName, updateHash = false) {
    const target = validSections.has(sectionName) ? sectionName : 'profile';

    navLinks.forEach((link) => {
      const isMatch = link.dataset.section === target;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    if (updateHash && window.location.hash !== `#${target}`) {
      history.replaceState(null, '', `#${target}`);
    }
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const sectionName = link.dataset.section;
      setActiveSection(sectionName, true);

      const targetEl = document.getElementById(sectionName);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  window.addEventListener('hashchange', () => {
    const hashSection = window.location.hash.replace('#', '').toLowerCase();
    setActiveSection(hashSection || 'profile', false);
  });

  const initialSection = window.location.hash.replace('#', '').toLowerCase();
  setActiveSection(initialSection || 'profile', false);

  // Smooth reveal when scrolling into each section (Pages 2–8)
  if (revealSections.length > 0) {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14 }
      );
      revealSections.forEach((section) => observer.observe(section));
    } else {
      revealSections.forEach((section) => section.classList.add('is-visible'));
    }
  }

  // Populate cross-stitch SVG wordmark ('PORTFOLIO' on Page 3)
  const XSTITCH_GLYPHS = {
    P: ['11111 ', '11  11', '11  11', '11111 ', '11    ', '11    ', '11    '],
    O: [' 1111 ', '11  11', '11  11', '11  11', '11  11', '11  11', ' 1111 '],
    R: ['11111 ', '11  11', '11  11', '11111 ', '11 11 ', '11  11', '11  11'],
    T: ['111111', '  11  ', '  11  ', '  11  ', '  11  ', '  11  ', '  11  '],
    F: ['111111', '11    ', '11    ', '11111 ', '11    ', '11    ', '11    '],
    L: ['11    ', '11    ', '11    ', '11    ', '11    ', '11    ', '111111'],
    I: ['1111', ' 11 ', ' 11 ', ' 11 ', ' 11 ', ' 11 ', '1111'],
  };

  function buildCrossStitchWord(svgEl) {
    const word = (svgEl.dataset.xstitchWord || '').toUpperCase();
    const container = svgEl.querySelector('.xstitch-letters');
    if (!word || !container) return [];

    const cell = 16;
    const pad = 2.3;
    const colsMap = new Map();
    let colOffset = 0;

    for (const ch of word) {
      const grid = XSTITCH_GLYPHS[ch];
      if (!grid) {
        colOffset += 3;
        continue;
      }
      grid.forEach((row, r) => {
        for (let c = 0; c < row.length; c += 1) {
          if (row[c] === '1') {
            const gx = colOffset + c;
            if (!colsMap.has(gx)) colsMap.set(gx, []);
            colsMap.get(gx).push([gx * cell, r * cell]);
          }
        }
      });
      colOffset += grid[0].length + 2;
    }

    const ns = 'http://www.w3.org/2000/svg';
    const sortedKeys = Array.from(colsMap.keys()).sort((a, b) => a - b);
    return sortedKeys.map((key, idx) => {
      const d = colsMap
        .get(key)
        .map(([x, y]) => {
          const x1 = (x + pad).toFixed(1);
          const y1 = (y + pad).toFixed(1);
          const x2 = (x + cell - pad).toFixed(1);
          const y2 = (y + cell - pad).toFixed(1);
          return `M${x1} ${y1}L${x2} ${y2}M${x2} ${y1}L${x1} ${y2}`;
        })
        .join('');
      const path = document.createElementNS(ns, 'path');
      path.setAttribute('class', 'xstitch-col');
      path.setAttribute('data-col', String(idx));
      path.setAttribute('d', d);
      container.appendChild(path);
      return path;
    });
  }

  // Scroll-driven Stitch Lines + Vertical Stitch Tracker
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const scrollStitchLines = Array.from(document.querySelectorAll('[data-scroll-stitch]'));
  const stitchGroups = Array.from(document.querySelectorAll('[data-stitch-group]'));
  const galleryTitleSvg = document.querySelector('[data-xstitch-word]');
  const xstitchCols = galleryTitleSvg ? buildCrossStitchWord(galleryTitleSvg) : [];
  const leadThread = galleryTitleSvg
    ? galleryTitleSvg.querySelector('[data-thread-scroll]')
    : null;
  const tracker = document.querySelector('.stitch-tracker');
  const trackerStops = tracker ? Array.from(tracker.querySelectorAll('.tracker-stop')) : [];
  const allSections = Array.from(document.querySelectorAll('main > section[id]'));

  let stopMetrics = [];

  const clamp01 = (v) => Math.max(0, Math.min(1, v));

  function computeStopPositions() {
    if (!tracker || trackerStops.length === 0) return;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    stopMetrics = trackerStops
      .map((btn) => {
        const targetId = btn.dataset.target;
        const el = document.getElementById(targetId);
        if (!el) return null;
        const top = el.getBoundingClientRect().top + window.scrollY;
        const ratio = clamp01(top / maxScroll);
        btn.style.setProperty('--stop-pos', `${(ratio * 100).toFixed(2)}%`);
        return { btn, el, targetId, ratio };
      })
      .filter(Boolean);
  }

  trackerStops.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetEl = document.getElementById(btn.dataset.target);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  function updateTrackerSurface() {
    if (!tracker || allSections.length === 0) return;
    const midY = window.innerHeight * 0.5;
    const current = allSections.find((sec) => {
      const rect = sec.getBoundingClientRect();
      return rect.top <= midY && rect.bottom >= midY;
    });

    if (!current) return;
    const isDarkRightEdge = current.dataset.surface === 'dark';
    tracker.classList.toggle('is-on-dark', isDarkRightEdge);
  }

  function updateScrollEffects() {
    const vh = window.innerHeight || 1;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const scrollProgress = clamp01(window.scrollY / maxScroll);

    // 1. Vertical Red Stitch Scroll Tracker
    if (tracker) {
      tracker.style.setProperty('--scroll-progress', scrollProgress.toFixed(4));
      let activeIndex = 0;
      stopMetrics.forEach((item, idx) => {
        if (scrollProgress >= item.ratio - 0.03) {
          activeIndex = idx;
        }
      });
      stopMetrics.forEach((item, idx) => {
        item.btn.classList.toggle('is-passed', scrollProgress >= item.ratio - 0.005);
        item.btn.classList.toggle('is-active', idx === activeIndex);
      });
      updateTrackerSurface();
    }

    // 2. Horizontal Scroll-Driven Stitch Lines & Fabric Seams
    if (!prefersReducedMotion.matches) {
      scrollStitchLines.forEach((line) => {
        const rect = line.getBoundingClientRect();
        // Start sewing as line enters lower 98% of viewport, finish by 72%
        const raw = (vh * 0.98 - rect.top) / (vh * 0.26);
        const progress = clamp01(raw);
        line.style.setProperty('--stitch-draw', progress.toFixed(3));
      });

      stitchGroups.forEach((group) => {
        const line = group.querySelector('[data-scroll-stitch]');
        if (!line) return;
        const val = parseFloat(line.style.getPropertyValue('--stitch-draw') || '0');
        group.classList.toggle('is-knotted', val >= 0.92);
      });

      // 2b. Page 3 Cross-Stitch 'PORTFOLIO' lead thread + columns stitched on scroll
      if (galleryTitleSvg && xstitchCols.length > 0) {
        const rect = galleryTitleSvg.getBoundingClientRect();
        if (leadThread) {
          const threadRaw = (vh * 0.96 - rect.top) / (vh * 0.24);
          leadThread.style.setProperty('--thread-draw', clamp01(threadRaw).toFixed(3));
        }
        const wordRaw = (vh * 0.9 - rect.top) / (vh * 0.34);
        const progress = clamp01(wordRaw);
        const total = xstitchCols.length;
        xstitchCols.forEach((col, idx) => {
          const threshold = (idx + 0.4) / total;
          col.classList.toggle('is-stitched', progress >= threshold);
        });
      }
    } else {
      scrollStitchLines.forEach((line) => line.style.setProperty('--stitch-draw', '1'));
      stitchGroups.forEach((group) => group.classList.add('is-knotted'));
      if (leadThread) leadThread.style.setProperty('--thread-draw', '1');
      xstitchCols.forEach((col) => col.classList.add('is-stitched'));
    }
  }

  let ticking = false;
  const requestScrollTick = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        updateScrollEffects();
      });
    }
  };

  window.addEventListener('scroll', requestScrollTick, { passive: true });
  window.addEventListener(
    'resize',
    () => {
      computeStopPositions();
      requestScrollTick();
    },
    { passive: true }
  );
  window.addEventListener('load', () => {
    computeStopPositions();
    updateScrollEffects();
  });

  computeStopPositions();
  updateScrollEffects();
})();
