(() => {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const totalSlides = slides.length;
  let currentIndex = 0;
  let isPresentMode = false;

  const progressBar = document.getElementById('progressBar');
  const slideCounter = document.getElementById('slideCounter');
  const presentStatus = document.getElementById('presentStatus');
  const presentToggle = document.getElementById('presentToggle');
  const heroPresentBtn = document.getElementById('heroPresentBtn');
  const exitPresentBtn = document.getElementById('exitPresentBtn');
  const prevSlideBtn = document.getElementById('prevSlideBtn');
  const nextSlideBtn = document.getElementById('nextSlideBtn');
  const printBtn = document.getElementById('printBtn');
  const finalPrintBtn = document.getElementById('finalPrintBtn');

  const navLinks = Array.from(document.querySelectorAll('[data-slide-link]'));
  const dots = Array.from(document.querySelectorAll('[data-dot]'));
  const drawerLinks = Array.from(document.querySelectorAll('[data-drawer-slide]'));

  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const toast = document.getElementById('toast');

  const pad = (n) => String(n).padStart(2, '0');

  function updateUI(index) {
    currentIndex = Math.max(0, Math.min(index, totalSlides - 1));
    const displayNum = `${pad(currentIndex + 1)} / ${pad(totalSlides)}`;

    if (slideCounter) slideCounter.textContent = displayNum;
    if (presentStatus) presentStatus.textContent = displayNum;
    if (progressBar) {
      progressBar.style.width = `${((currentIndex + 1) / totalSlides) * 100}%`;
    }

    slides.forEach((s, i) => s.classList.toggle('active-slide', i === currentIndex));
    dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
    navLinks.forEach((l) => {
      l.classList.toggle('active', Number(l.dataset.slideLink) === currentIndex);
    });
    drawerLinks.forEach((l) => {
      l.classList.toggle('active', Number(l.dataset.drawerSlide) === currentIndex);
    });

    if (prevSlideBtn) prevSlideBtn.disabled = currentIndex === 0;
    if (nextSlideBtn) nextSlideBtn.disabled = currentIndex === totalSlides - 1;

    if (isPresentMode && slides[currentIndex]) {
      slides[currentIndex].scrollTop = 0;
    }
  }

  function goToSlide(index) {
    const targetIndex = Math.max(0, Math.min(index, totalSlides - 1));
    updateUI(targetIndex);
    if (!isPresentMode && slides[targetIndex]) {
      slides[targetIndex].scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function setPresentMode(enable) {
    isPresentMode = enable;
    document.body.classList.toggle('present-mode', enable);
    if (presentToggle) {
      presentToggle.setAttribute('aria-pressed', String(enable));
    }
    updateUI(currentIndex);
    showToast(enable ? '已進入投影片簡報模式（可用 ← → 換頁，ESC 退出）' : '已切換回自由捲動模式');
  }

  // Mobile Drawer
  function toggleDrawer(open) {
    if (!mobileDrawer || !drawerBackdrop) return;
    mobileDrawer.hidden = !open;
    drawerBackdrop.hidden = !open;
    if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', String(open));
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', () => toggleDrawer(true));
  if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', () => toggleDrawer(false));
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', () => toggleDrawer(false));

  // Navigation clicks
  dots.forEach((dot) => {
    dot.addEventListener('click', () => goToSlide(Number(dot.dataset.dot)));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      goToSlide(Number(link.dataset.slideLink));
    });
  });

  drawerLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      toggleDrawer(false);
      goToSlide(Number(link.dataset.drawerSlide));
    });
  });

  document.querySelectorAll('[data-jump]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      goToSlide(Number(el.dataset.jump));
    });
  });

  document.querySelector('.brand')?.addEventListener('click', (e) => {
    e.preventDefault();
    goToSlide(0);
  });

  // Presentation Mode Controls
  presentToggle?.addEventListener('click', () => setPresentMode(!isPresentMode));
  heroPresentBtn?.addEventListener('click', () => setPresentMode(true));
  exitPresentBtn?.addEventListener('click', () => setPresentMode(false));
  prevSlideBtn?.addEventListener('click', () => goToSlide(currentIndex - 1));
  nextSlideBtn?.addEventListener('click', () => goToSlide(currentIndex + 1));

  // Print / Save PDF
  const handlePrint = () => window.print();
  printBtn?.addEventListener('click', handlePrint);
  finalPrintBtn?.addEventListener('click', handlePrint);

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (e.key === 'ArrowRight' || (isPresentMode && e.key === ' ')) {
      e.preventDefault();
      goToSlide(currentIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToSlide(currentIndex - 1);
    } else if (e.key === 'Escape' && isPresentMode) {
      setPresentMode(false);
    } else if (e.key.toLowerCase() === 'p' && !e.ctrlKey && !e.metaKey) {
      setPresentMode(!isPresentMode);
    }
  });

  // Touch swipe in presentation mode
  let touchStartX = 0;
  let touchStartY = 0;
  document.addEventListener('touchstart', (e) => {
    if (!isPresentMode) return;
    touchStartX = e.changedTouches[0].clientX;
    touchStartY = e.changedTouches[0].clientY;
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    if (!isPresentMode) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0) goToSlide(currentIndex + 1);
      else goToSlide(currentIndex - 1);
    }
  }, { passive: true });

  // IntersectionObserver to track active slide in scroll mode
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (isPresentMode) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.slide);
            if (!Number.isNaN(idx)) updateUI(idx);
          }
        });
      },
      { threshold: 0.45 }
    );
    slides.forEach((slide) => observer.observe(slide));
  }

  // Career Stage Filter (Slide 3)
  const stageTabs = Array.from(document.querySelectorAll('.stage-tab'));
  const timelineCards = Array.from(document.querySelectorAll('[data-stage-item]'));
  stageTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const stage = tab.dataset.stage;
      stageTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      timelineCards.forEach((card) => {
        const show = stage === 'all' || card.dataset.stageItem === stage;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  // Skill Category Filter (Slide 7)
  const skillFilters = Array.from(document.querySelectorAll('.skill-filter'));
  const skillItems = Array.from(document.querySelectorAll('[data-skill-item]'));
  skillFilters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.skillCat;
      skillFilters.forEach((b) => b.classList.toggle('active', b === btn));
      skillItems.forEach((item) => {
        const show = cat === 'all' || item.dataset.skillItem === cat;
        item.classList.toggle('is-hidden', !show);
      });
    });
  });

  // Copy to clipboard buttons
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`已複製：${value}`);
      } catch {
        showToast(`請手動複製：${value}`);
      }
    });
  });

  // Footer year
  const yearEl = document.getElementById('yearNow');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Initialize
  updateUI(0);
})();
