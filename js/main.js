(function () {
  'use strict';

  // Global Error Handler & Safe Execution Helper
  window.addEventListener('error', (event) => {
    if (event && event.target && event.target.tagName === 'IMG') {
      event.target.style.visibility = 'hidden';
      return;
    }
    console.warn('[SouryaMasala] Caught runtime error:', event.message || event.error);
  }, true);

  window.addEventListener('unhandledrejection', (event) => {
    console.warn('[SouryaMasala] Unhandled promise rejection:', event.reason);
  });

  function safeRun(label, fn) {
    try {
      fn();
    } catch (err) {
      console.warn(`[SouryaMasala] Error in ${label}:`, err);
    }
  }

  const menuBtn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('navLinks');
  if (menuBtn && nav) {
    const setMenuOpen = (open) => {
      nav.classList.toggle('mobile-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
    };
    menuBtn.addEventListener('click', () => {
      setMenuOpen(!nav.classList.contains('mobile-open'));
    });
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
    document.addEventListener('click', (e) => {
      if (nav.classList.contains('mobile-open') && !nav.contains(e.target) && !menuBtn.contains(e.target)) {
        setMenuOpen(false);
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('mobile-open')) {
        setMenuOpen(false);
      }
    });
  }

  // Interactive Dish-to-Spice Finder
  const dishMap = {
    biryani: {
      name: 'Shahi Biryani Masala',
      img: 'assets/packs/08_biryani_masala.png',
      notes: 'Star Anise • Cardamom • Mace',
      heat: 'Aroma: Rich & Royal',
      desc: 'Infuses basmati rice and layered dum biryanis with unmistakable royal spice fragrance.',
      product: 'Biryani Masala'
    },
    curry: {
      name: 'Chicken & Garam Masala',
      img: 'assets/packs/05_chicken_masala.png',
      notes: 'Byadgi Chilli • Cloves • Cinnamon',
      heat: 'Heat: Balanced & Robust',
      desc: 'Restaurant-style color and rich gravy depth crafted for memorable Sunday curries.',
      product: 'Chicken Masala'
    },
    sambar: {
      name: 'South Indian Sambar Powder',
      img: 'assets/packs/07_sambar_powder.png',
      notes: 'Coriander • Fenugreek • Curry Leaf',
      heat: 'Profile: Tangy & Aromatic',
      desc: 'Roasted spice and lentil blend tailored for authentic hotel-style tiffin and meal sambar.',
      product: 'Sambar Powder'
    },
    tadka: {
      name: 'Pure Turmeric & Cumin',
      img: 'assets/packs/01_turmeric_powder.png',
      notes: 'High-Curcumin Haldi • Roasted Jeera',
      heat: 'Purity: 100% Single-Origin',
      desc: 'Natural golden hue and warm earthy aroma for everyday dals, sabzis, and tadkas.',
      product: 'Turmeric Powder'
    },
    chaat: {
      name: 'Zesty Chaat Masala',
      img: 'assets/packs/09_chaat_masala.png',
      notes: 'Black Salt • Amchur • Roasted Cumin',
      heat: 'Profile: Tangy & Savory',
      desc: 'Instant street-style punch for fresh fruits, snacks, salads, and tandoori platters.',
      product: 'Chaat Masala'
    }
  };

  document.querySelectorAll('.finder-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const item = dishMap[tab.dataset.dish];
      if (!item) return;
      document.querySelectorAll('.finder-tab').forEach((t) => t.classList.toggle('active', t === tab));
      const finderImg = document.getElementById('finderImg');
      const finderName = document.getElementById('finderName');
      const finderNotes = document.getElementById('finderNotes');
      const finderHeat = document.getElementById('finderHeat');
      const finderDesc = document.getElementById('finderDesc');
      if (finderImg) {
        finderImg.src = item.img;
        finderImg.alt = item.name;
      }
      if (finderName) finderName.textContent = item.name;
      if (finderNotes) finderNotes.textContent = item.notes;
      if (finderHeat) finderHeat.textContent = item.heat;
      if (finderDesc) finderDesc.textContent = item.desc;
      const finderLink = document.getElementById('finderLink');
      if (finderLink) {
        if (finderLink.hasAttribute('data-finder-kit')) {
          finderLink.setAttribute('data-finder-kit', item.product);
          finderLink.href = '#sample-kit';
        } else {
          finderLink.href = 'request-sample-kit/index.html?product=' + encodeURIComponent(item.product);
        }
      }
      const finderResult = document.querySelector('.finder-result');
      if (finderResult) {
        finderResult.classList.remove('is-switching');
        void finderResult.offsetWidth;
        finderResult.classList.add('is-switching');
      }
    });
  });

  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.product-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      cards.forEach((c) => c.classList.toggle('hidden', f !== 'all' && c.dataset.category !== f));
    });
  });

  const makingProcesses = {
    'Turmeric Powder': {
      ingredients: '100% Pure Sun-Cured Turmeric Rhizomes (Zero artificial colors or fillers)',
      steps: [
        ['Rhizome Selection', 'Mature, high-curcumin turmeric fingers are handpicked and cleaned.'],
        ['Natural Sun-Curing', 'Slowly sun-dried to lock in vibrant natural golden color and aroma.'],
        ['Cool-Grind Milling', 'Milled at controlled temperatures to retain natural essential oils.'],
        ['QR Traceable Packing', 'Hygienically sealed at Adavibudugur with batch & QR traceability.']
      ]
    },
    'Coriander Powder': {
      ingredients: '100% Pure Whole Coriander Seeds',
      steps: [
        ['Seed Cleaning', 'Bold, aromatic coriander seeds are de-stoned and graded cleanly.'],
        ['Gentle Warm Roasting', 'Lightly roasted to awaken citrusy, nutty essential oils.'],
        ['Precision Grinding', 'Milled to an even texture that thickens and balances gravies.'],
        ['Aroma-Lock Sealing', 'Packed immediately in moisture-resistant pouches for lasting freshness.']
      ]
    },
    'Cumin Powder': {
      ingredients: '100% Pure Roasted Cumin (Jeera) Seeds',
      steps: [
        ['Harvest Grading', 'Oil-rich whole cumin seeds are cleaned and sorted for uniformity.'],
        ['Slow Roasting', 'Controlled roasting develops deep, warm, earthy jeera character.'],
        ['Fine Cool Milling', 'Ground gently so volatile aromatic oils stay intact.'],
        ['Batch-Tested Packing', 'Sealed fresh with FSSAI quality verification and batch code.']
      ]
    },
    'Garam Masala': {
      ingredients: 'Cinnamon, Green Cardamom, Cloves, Black Pepper, Star Anise, Cumin & Coriander',
      steps: [
        ['Whole Spice Sourcing', 'Select aromatic whole spices sourced from premier spice belts.'],
        ['Individual Dry Roasting', 'Each spice is roasted at its ideal temperature for balanced warmth.'],
        ['Precision Blending', 'Blended and ground in calibrated ratios for consistent kitchen flavor.'],
        ['Freshness Sealing', 'Sealed in aroma-locking packs with factory-stamped QR traceability.']
      ]
    },
    'Chicken Masala': {
      ingredients: 'Byadgi & Guntur Chillies, Coriander, Turmeric, Cumin, Cloves, Cinnamon & Bay Leaf',
      steps: [
        ['Dual-Origin Chilli Pairing', 'Byadgi for deep natural red color paired with Guntur for authentic heat.'],
        ['Spice Roasting', 'Whole spices are slow-roasted to release full-bodied curry aroma.'],
        ['Essential-Oil Milling', 'Ground uniformly so gravies cook evenly in home & HoReCa kitchens.'],
        ['Quality-Certified Packing', 'Batch-checked and sealed at our Adavibudugur facility.']
      ]
    },
    'Mutton Masala': {
      ingredients: 'Byadgi & Guntur Chillies, Black Pepper, Cardamom, Cloves, Mace, Coriander & Cumin',
      steps: [
        ['Bold Spice Selection', 'Hearty whole spices chosen to complement slow-cooked meat gravies.'],
        ['Deep Roast Profiling', 'Roasted carefully to build rich, lingering warmth without bitterness.'],
        ['Balanced Grinding', 'Precision-milled for clean oil release during slow simmering.'],
        ['Traceable Packaging', 'Hygienically packed with batch number and QR code.']
      ]
    },
    'Sambar Powder': {
      ingredients: 'Coriander, Red Chilli, Toor Dal, Fenugreek, Cumin, Turmeric & Curry Leaves',
      steps: [
        ['Lentil & Spice Sorting', 'Clean-sorted toor dal, fenugreek, curry leaves, and whole spices.'],
        ['Traditional Roasting', 'Dry-roasted to bring out authentic South Indian tiffin-style aroma.'],
        ['Even-Aroma Milling', 'Ground to blend smoothly into simmering dal without clumping.'],
        ['Moisture-Protected Seal', 'Sealed fresh to preserve roasted aroma for up to 12 months.']
      ]
    },
    'Biryani Masala': {
      ingredients: 'Coriander, Cumin, Green Cardamom, Star Anise, Cinnamon, Cloves, Bay Leaf & Nutmeg',
      steps: [
        ['Royal Spice Selection', 'Fragrant whole spices selected for layered dum biryani aroma.'],
        ['Controlled Low Roasting', 'Gently warmed to unlock delicate floral and woody spice notes.'],
        ['Fine Aromatic Blending', 'Precision-milled to infuse basmati rice evenly from top to bottom.'],
        ['Aroma-Locked Packing', 'Packed immediately with batch & QR traceability.']
      ]
    },
    'Chaat Masala': {
      ingredients: 'Black Salt, Dry Mango (Amchur), Cumin, Black Pepper, Coriander, Ginger & Mint',
      steps: [
        ['Tangy Ingredient Pairing', 'Sun-dried amchur paired with mineral-rich black salt and mint.'],
        ['Cumin & Spice Roasting', 'Roasted cumin and peppercorn notes balanced for zesty punch.'],
        ['Crisp Micro-Milling', 'Milled ultra-fine for effortless sprinkling on fruits, snacks & chaats.'],
        ['Moisture-Proof Packing', 'Sealed tight to prevent caking and retain crisp tanginess.']
      ]
    }
  };

  const modal = document.getElementById('productModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-product]').forEach((el) => {
    el.addEventListener('click', () => {
      const card = el.closest('.product-card');
      if (!modal || !card) return;
      const title = card.dataset.title || '';
      const info = makingProcesses[title];
      const modalImg = document.getElementById('modalImg');
      const modalTitle = document.getElementById('modalTitle');
      const modalCat = document.getElementById('modalCat');
      const modalDesc = document.getElementById('modalDesc');
      if (modalImg) {
        modalImg.src = card.dataset.img || '';
        modalImg.alt = title;
      }
      if (modalTitle) modalTitle.textContent = title;
      if (modalCat) modalCat.textContent = card.dataset.catLabel || '';
      if (modalDesc) modalDesc.textContent = card.dataset.desc || '';
      const ingEl = document.getElementById('modalIngredients');
      if (ingEl && info) ingEl.innerHTML = '<strong>Key Ingredients:</strong> ' + info.ingredients;
      const procEl = document.getElementById('modalProcess');
      if (procEl && info) {
        procEl.innerHTML = info.steps
          .map((s, idx) => `<li class="process-step"><span class="step-badge">0${idx + 1}</span><div><strong>${s[0]}</strong><span>${s[1]}</span></div></li>`)
          .join('');
      }
      const modalBtn = document.getElementById('modalInquiryBtn');
      if (modalBtn) {
        modalBtn.dataset.modalProduct = title;
        modalBtn.href = document.getElementById('sample-kit')
          ? '#sample-kit'
          : 'request-sample-kit/index.html?product=' + encodeURIComponent(title);
      }
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  // Sample Kit Multi-Product Builder
  const selectedKit = new Set();
  const blendsInput = document.getElementById('blends');
  const kitTray = document.getElementById('kitTray');
  const kitTrayCount = document.getElementById('kitTrayCount');
  const kitTrayList = document.getElementById('kitTrayList');
  const mobileStickyOrder = document.getElementById('mobileStickyOrder');

  function syncKitUI(updateInput = true) {
    const items = Array.from(selectedKit);
    document.querySelectorAll('[data-add-kit]').forEach((btn) => {
      const active = selectedKit.has(btn.dataset.addKit);
      btn.classList.toggle('in-kit', active);
      btn.setAttribute('aria-pressed', String(active));
      btn.textContent = active ? '✓ Added' : '+ Add to Kit';
    });
    document.querySelectorAll('[data-kit-chip]').forEach((chip) => {
      chip.classList.toggle('selected', selectedKit.has(chip.dataset.kitChip));
    });
    if (updateInput && blendsInput) {
      blendsInput.value = items.join(', ');
    }
    if (kitTray && kitTrayCount && kitTrayList) {
      kitTray.hidden = items.length === 0;
      kitTrayCount.textContent = `${items.length} ${items.length === 1 ? 'spice' : 'spices'} selected`;
      kitTrayList.textContent = items.join(' • ');
    }
    if (mobileStickyOrder) {
      mobileStickyOrder.textContent = items.length > 0
        ? `Order Sample Kit (${items.length})`
        : 'Order Sample Kit';
    }
  }

  function toggleKitItem(name) {
    if (!name) return;
    if (selectedKit.has(name)) {
      selectedKit.delete(name);
    } else {
      selectedKit.add(name);
    }
    syncKitUI(true);
  }

  function addKitItem(name) {
    if (!name) return;
    selectedKit.add(name);
    syncKitUI(true);
  }

  document.querySelectorAll('[data-add-kit]').forEach((btn) => {
    btn.addEventListener('click', () => toggleKitItem(btn.dataset.addKit));
  });

  document.querySelectorAll('[data-kit-chip]').forEach((chip) => {
    chip.addEventListener('click', () => toggleKitItem(chip.dataset.kitChip));
  });

  const finderKitLink = document.getElementById('finderLink');
  if (finderKitLink && finderKitLink.hasAttribute('data-finder-kit')) {
    finderKitLink.addEventListener('click', () => {
      addKitItem(finderKitLink.getAttribute('data-finder-kit'));
    });
  }

  const modalInquiryBtn = document.getElementById('modalInquiryBtn');
  if (modalInquiryBtn && document.getElementById('sample-kit')) {
    modalInquiryBtn.addEventListener('click', () => {
      addKitItem(modalInquiryBtn.dataset.modalProduct);
      closeModal();
    });
  }

  const kitTrayClear = document.getElementById('kitTrayClear');
  if (kitTrayClear) {
    kitTrayClear.addEventListener('click', () => {
      selectedKit.clear();
      syncKitUI(true);
    });
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  // About Our Company Tabs (Mission / Vision / Values)
  document.querySelectorAll('[data-about-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.aboutTab;
      document.querySelectorAll('[data-about-tab]').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      document.querySelectorAll('[data-about-panel]').forEach((panel) => {
        const show = panel.dataset.aboutPanel === target;
        panel.hidden = !show;
        panel.classList.remove('active');
        if (show) {
          void panel.offsetWidth;
          panel.classList.add('active');
        }
      });
    });
  });

  // Why Choose Sourya Accordion
  document.querySelectorAll('.why-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.why-item');
      const open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
      const sign = btn.querySelector('.why-toggle');
      if (sign) sign.textContent = open ? '−' : '+';
    });
  });

  const form = document.getElementById('b2bInquiryForm');
  if (form) {
    const pre = new URLSearchParams(window.location.search).get('product');
    if (pre && document.getElementById('blends')) document.getElementById('blends').value = pre;

    const validate = () => {
      let ok = true;
      ['businessName', 'contactPhone', 'blends', 'deliveryCity'].forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const err = document.getElementById(id + 'Error');
        const val = el.value.trim();
        let msg = '';
        if (!val) {
          msg = 'Required field';
        } else if (id === 'contactPhone' && val.replace(/\D/g, '').length < 7) {
          msg = 'Enter a valid phone number';
        }
        if (err) err.textContent = msg;
        if (msg) ok = false;
      });
      return ok;
    };

    const getVal = (id) => {
      const el = document.getElementById(id);
      return el ? el.value.trim() : '';
    };

    const buildMsg = () => {
      const phone = getVal('contactPhone');
      const vol = getVal('monthlyVolume');
      const lines = [
        'Hello Sourya Masala Desk,',
        `Name / Business: ${getVal('businessName')}`,
        phone ? `Phone / WhatsApp: ${phone}` : null,
        `Buyer Type: ${getVal('buyerType')}`,
        `Selected Blends: ${getVal('blends')}`,
        `City: ${getVal('deliveryCity')}`,
        vol ? `Monthly Need: ${vol}` : null,
        `Notes: ${getVal('notes') || 'None'}`
      ].filter(Boolean);
      return lines.join('\n');
    };

    const setStatus = (msg, err) => {
      const s = document.getElementById('formStatus');
      if (!s) return;
      s.textContent = msg;
      s.className = 'form-status visible ' + (err ? 'error' : 'success');
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      try {
        if (!validate()) return setStatus('Please fill in all required fields.', true);
        const waUrl = 'https://wa.me/917995274737?text=' + encodeURIComponent(buildMsg());
        setStatus('Opening WhatsApp B2B Desk...', false);
        const win = window.open(waUrl, '_blank', 'noopener,noreferrer');
        if (!win) window.location.href = waUrl;
      } catch (err) {
        console.warn('[SouryaMasala] Form submit error:', err);
        setStatus('Could not open WhatsApp automatically. Please contact +91 79952 74737.', true);
      }
    });

    const emailBtn = document.getElementById('sendEmailBtn');
    if (emailBtn) {
      emailBtn.addEventListener('click', () => {
        try {
          if (!validate()) return setStatus('Please fill in all required fields.', true);
          setStatus('Opening email client...', false);
          window.location.href = 'mailto:sales@souryamasala.com?subject=' + encodeURIComponent('B2B Bulk Spice Inquiry - Sourya Masala') + '&body=' + encodeURIComponent(buildMsg());
        } catch (err) {
          console.warn('[SouryaMasala] Email error:', err);
          setStatus('Could not open email client. Please email sales@souryamasala.com.', true);
        }
      });
    }
  }

  // Rolling Number Counter Effect (About Us Metrics)
  const rollNums = document.querySelectorAll('.roll-num[data-target]');
  if (rollNums.length) {
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animateCounter = (el) => {
      if (el.dataset.counted) return;
      el.dataset.counted = 'true';
      const target = Number(el.dataset.target) || 0;
      const suffix = el.dataset.suffix || '';
      if (reduceMotion) {
        el.textContent = target + suffix;
        return;
      }
      const duration = 1600;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = Math.round(target * eased);
        el.textContent = val + suffix;
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.textContent = target + suffix;
        }
      };
      window.requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.25 });
      rollNums.forEach((el) => obs.observe(el));
    } else {
      rollNums.forEach(animateCounter);
    }
  }

  // Brand Showcase Auto-Scrolling Carousel
  const showcaseCarousel = document.getElementById('showcaseCarousel');
  const showcaseTrack = document.getElementById('showcaseTrack');
  const showcaseDots = document.querySelectorAll('.showcase-dot');
  const showcasePrev = document.getElementById('showcasePrev');
  const showcaseNext = document.getElementById('showcaseNext');

  if (showcaseCarousel && showcaseTrack) {
    const totalSlides = showcaseTrack.children.length;
    let currentSlide = 0;
    let slidePaused = false;
    let touchStartX = 0;

    function goToSlide(index) {
      currentSlide = (index + totalSlides) % totalSlides;
      showcaseTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
      showcaseDots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
    }

    if (showcasePrev) showcasePrev.addEventListener('click', () => goToSlide(currentSlide - 1));
    if (showcaseNext) showcaseNext.addEventListener('click', () => goToSlide(currentSlide + 1));
    showcaseDots.forEach((dot) => {
      dot.addEventListener('click', () => goToSlide(Number(dot.dataset.slide) || 0));
    });

    showcaseCarousel.addEventListener('mouseenter', () => { slidePaused = true; });
    showcaseCarousel.addEventListener('mouseleave', () => { slidePaused = false; });
    showcaseCarousel.addEventListener('touchstart', (e) => {
      slidePaused = true;
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    showcaseCarousel.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) goToSlide(currentSlide + (dx < 0 ? 1 : -1));
      window.setTimeout(() => { slidePaused = false; }, 2500);
    }, { passive: true });

    if (!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      window.setInterval(() => {
        if (!slidePaused) goToSlide(currentSlide + 1);
      }, 5000);
    }
  }

  // Seamless Infinite Customer Reviews Marquee + Prev/Next Buttons
  const reviewsMarquee = document.querySelector('.customers-marquee');
  const reviewsTrack = document.querySelector('.customers-grid.customers-track');
  const reviewsPrev = document.getElementById('reviewsPrev');
  const reviewsNext = document.getElementById('reviewsNext');

  if (reviewsMarquee && reviewsTrack) {
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion) {
      Array.from(reviewsTrack.children).forEach((card) => {
        const clone = card.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        reviewsTrack.appendChild(clone);
      });
    }

    let paused = false;
    let rafId = null;

    function tickReviews() {
      if (!paused && !reduceMotion) {
        reviewsMarquee.scrollLeft += 0.55;
        const half = reviewsTrack.scrollWidth / 2;
        if (half > 0 && reviewsMarquee.scrollLeft >= half) {
          reviewsMarquee.scrollLeft -= half;
        }
      }
      rafId = window.requestAnimationFrame(tickReviews);
    }

    reviewsMarquee.addEventListener('mouseenter', () => { paused = true; });
    reviewsMarquee.addEventListener('mouseleave', () => { paused = false; });
    reviewsMarquee.addEventListener('touchstart', () => { paused = true; }, { passive: true });
    reviewsMarquee.addEventListener('touchend', () => {
      window.setTimeout(() => { paused = false; }, 2000);
    }, { passive: true });

    const stepReview = (dir) => {
      const card = reviewsTrack.querySelector('.customer-card');
      const step = card ? card.offsetWidth + 22 : 340;
      const half = reviewsTrack.scrollWidth / 2;
      if (dir < 0 && reviewsMarquee.scrollLeft <= 5 && half > 0) {
        reviewsMarquee.scrollLeft += half;
      }
      paused = true;
      reviewsMarquee.scrollBy({ left: dir * step, behavior: 'smooth' });
      window.setTimeout(() => { paused = false; }, 1600);
    };

    if (reviewsPrev) reviewsPrev.addEventListener('click', () => stepReview(-1));
    if (reviewsNext) reviewsNext.addEventListener('click', () => stepReview(1));

    if (!reduceMotion) rafId = window.requestAnimationFrame(tickReviews);
  }

  // Running 3D-Styled Anime Masala Mascot (Time-zone aware, end-to-end across all pages)
  (function initAnimeMascot() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const hour = new Date().getHours();
    const timeGreeting = hour >= 5 && hour < 12
      ? 'Good morning'
      : hour >= 12 && hour < 17
        ? 'Good afternoon'
        : hour >= 17 && hour < 21
          ? 'Good evening'
          : 'Late-night cravings';

    const lines = [
      `${timeGreeting}, gorgeous~ 😉 Looking for something hot & unforgettable? Taste a pinch of Sourya Masala and watch your kitchen fall in love~ ❤️`,
      'Hey cutie~ ✨ One spoonful of our sun-cured masala turns an ordinary meal into pure romance on a plate! Order your Sample Kit~ 😘',
      'Don\'t just look at me like that, chef~ 🔥 Try our Royal Biryani & Garam Masala—guaranteed to steal your heart~ 🌶️',
      'Before I run off~ 😉 Let me spice up your day! Grab a Sample Kit now and taste the magic yourself~ 💋'
    ];

    const sampleHref = document.getElementById('sample-kit')
      ? '#sample-kit'
      : (window.location.pathname.includes('/index.html') || !window.location.pathname.match(/\/[^/]+\/index\.html$/))
        ? 'request-sample-kit/index.html'
        : '../request-sample-kit/index.html';

    const wrap = document.createElement('aside');
    wrap.className = 'anime-mascot';
    wrap.setAttribute('aria-label', 'Sourya Masala Mascot');
    wrap.innerHTML = `
      <svg class="anime-sprite" viewBox="0 0 84 100" aria-hidden="true">
        <defs>
          <radialGradient id="skin3d" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#ffebd9"/>
            <stop offset="65%" stop-color="#f7c8a4"/>
            <stop offset="100%" stop-color="#d99a70"/>
          </radialGradient>
          <linearGradient id="hair3d" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#4a251d"/>
            <stop offset="50%" stop-color="#26120e"/>
            <stop offset="100%" stop-color="#120705"/>
          </linearGradient>
          <linearGradient id="dress3d" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ef4444"/>
            <stop offset="55%" stop-color="#b91c1c"/>
            <stop offset="100%" stop-color="#611212"/>
          </linearGradient>
          <linearGradient id="gold3d" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fef08a"/>
            <stop offset="50%" stop-color="#f59e0b"/>
            <stop offset="100%" stop-color="#b45309"/>
          </linearGradient>
        </defs>
        <!-- Ground 3D Shadow -->
        <ellipse cx="42" cy="94" rx="20" ry="4" fill="rgba(0,0,0,0.35)"/>
        <!-- Hair back -->
        <path d="M22 33 C14 46, 17 62, 24 66 L58 66 C65 62, 68 46, 60 33 Z" fill="url(#hair3d)"/>
        <!-- Legs -->
        <g class="anime-leg-l">
          <rect x="31" y="69" width="7.5" height="19" rx="3.7" fill="url(#skin3d)"/>
          <ellipse cx="34.5" cy="89" rx="6" ry="3.4" fill="url(#dress3d)"/>
        </g>
        <g class="anime-leg-r">
          <rect x="44" y="69" width="7.5" height="19" rx="3.7" fill="url(#skin3d)"/>
          <ellipse cx="47.5" cy="89" rx="6" ry="3.4" fill="url(#dress3d)"/>
        </g>
        <!-- 3D Dress & Apron -->
        <path d="M26 49 L56 49 L61 74 L21 74 Z" fill="url(#dress3d)"/>
        <path d="M31 51 L51 51 L53 72 L29 72 Z" fill="#fff7ed"/>
        <ellipse cx="41" cy="61" rx="6.5" ry="3.8" fill="#920b0b" stroke="url(#gold3d)" stroke-width="1.3"/>
        <!-- Waving Arm holding 3D Masala Pouch -->
        <g class="anime-arm-wave">
          <path d="M55 51 L68 40" stroke="url(#skin3d)" stroke-width="6.5" stroke-linecap="round"/>
          <rect x="63" y="28" width="13" height="16" rx="2.5" fill="url(#gold3d)" stroke="#fef08a" stroke-width="1.2"/>
          <text x="69.5" y="39" text-anchor="middle" font-size="7" font-weight="700" fill="#fff">S</text>
        </g>
        <!-- Left Arm -->
        <path d="M27 51 L16 61" stroke="url(#skin3d)" stroke-width="6.5" stroke-linecap="round"/>
        <!-- 3D Face -->
        <circle cx="41" cy="34" r="16.5" fill="url(#skin3d)"/>
        <!-- Bangs & Hair Highlight -->
        <path d="M23 31 C24 17, 58 17, 59 31 C55 24, 48 25, 43 29 C39 24, 30 24, 23 31 Z" fill="url(#hair3d)"/>
        <path d="M29 22 Q41 19 52 22" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.8" stroke-linecap="round"/>
        <!-- 3D Chef Headband -->
        <rect x="25" y="18" width="32" height="6.5" rx="3.2" fill="url(#dress3d)" stroke="url(#gold3d)" stroke-width="1.3"/>
        <!-- Expressive Anime Eyes -->
        <ellipse cx="34" cy="35" rx="2.9" ry="3.6" fill="#1e1613"/>
        <circle cx="35.1" cy="33.5" r="1.2" fill="#ffffff"/>
        <circle cx="33.2" cy="36.2" r="0.6" fill="#fde047"/>
        <path d="M44 35 Q47.5 31 51 35" fill="none" stroke="#1e1613" stroke-width="2.2" stroke-linecap="round"/>
        <!-- Blush & Flirty Smile -->
        <ellipse cx="29.5" cy="40" rx="3.2" ry="1.7" fill="#fb7185" opacity="0.65"/>
        <ellipse cx="52" cy="40" rx="3.2" ry="1.7" fill="#fb7185" opacity="0.65"/>
        <path d="M37 42 Q41 46 45 42" fill="none" stroke="#991b1b" stroke-width="1.8" stroke-linecap="round"/>
      </svg>
      <div class="anime-bubble">
        <button type="button" class="anime-bubble-close" aria-label="Close mascot message">&times;</button>
        <p id="animeLine"></p>
        <a href="${sampleHref}" class="anime-bubble-cta">Order Sample Kit &rarr;</a>
      </div>
    `;
    document.body.appendChild(wrap);

    const lineEl = wrap.querySelector('#animeLine');
    const closeEl = wrap.querySelector('.anime-bubble-close');
    const corners = ['corner-bl', 'corner-br'];
    let idx = 0;
    let dismissed = false;
    let hideTimer = null;
    let visitTimer = null;

    function finishMascot() {
      dismissed = true;
      clearTimeout(hideTimer);
      clearInterval(visitTimer);
      wrap.classList.remove('is-active', 'is-running');
      window.setTimeout(() => {
        if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
      }, 450);
    }

    function runVisit() {
      if (dismissed || idx >= lines.length) {
        finishMascot();
        return;
      }
      const corner = corners[idx % corners.length];
      wrap.classList.remove('corner-bl', 'corner-br', 'is-active', 'is-exit-right', 'is-exit-left');
      wrap.classList.add(corner);
      void wrap.offsetWidth;
      wrap.classList.add('is-active', 'is-running');
      lineEl.textContent = lines[idx];
      idx += 1;

      window.setTimeout(() => {
        wrap.classList.remove('is-running');
      }, 3200);

      clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => {
        wrap.classList.add('is-running');
        wrap.classList.remove('is-active');
        wrap.classList.add(corner === 'corner-bl' ? 'is-exit-right' : 'is-exit-left');
        window.setTimeout(() => {
          wrap.classList.remove('is-running', 'is-exit-right', 'is-exit-left');
          if (idx >= lines.length) {
            finishMascot();
          }
        }, 5200);
      }, 9000);
    }

    closeEl.addEventListener('click', finishMascot);

    window.setTimeout(runVisit, 5000);
    visitTimer = window.setInterval(runVisit, 27000);
  })();
})();
