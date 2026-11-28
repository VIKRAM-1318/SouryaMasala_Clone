(function () {
  'use strict';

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
      document.getElementById('finderImg').src = item.img;
      document.getElementById('finderImg').alt = item.name;
      document.getElementById('finderName').textContent = item.name;
      document.getElementById('finderNotes').textContent = item.notes;
      document.getElementById('finderHeat').textContent = item.heat;
      document.getElementById('finderDesc').textContent = item.desc;
      document.getElementById('finderLink').href = 'request-sample-kit/index.html?product=' + encodeURIComponent(item.product);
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
      const title = card.dataset.title;
      const info = makingProcesses[title];
      document.getElementById('modalImg').src = card.dataset.img;
      document.getElementById('modalImg').alt = title;
      document.getElementById('modalTitle').textContent = title;
      document.getElementById('modalCat').textContent = card.dataset.catLabel;
      document.getElementById('modalDesc').textContent = card.dataset.desc;
      const ingEl = document.getElementById('modalIngredients');
      if (ingEl && info) ingEl.innerHTML = '<strong>Key Ingredients:</strong> ' + info.ingredients;
      const procEl = document.getElementById('modalProcess');
      if (procEl && info) {
        procEl.innerHTML = info.steps
          .map((s, idx) => `<li class="process-step"><span class="step-badge">0${idx + 1}</span><div><strong>${s[0]}</strong><span>${s[1]}</span></div></li>`)
          .join('');
      }
      document.getElementById('modalInquiryBtn').href = 'request-sample-kit/index.html?product=' + encodeURIComponent(title);
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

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

  const form = document.getElementById('b2bInquiryForm');
  if (form) {
    const pre = new URLSearchParams(window.location.search).get('product');
    if (pre && document.getElementById('blends')) document.getElementById('blends').value = pre;

    const validate = () => {
      let ok = true;
      ['businessName', 'blends', 'deliveryCity'].forEach((id) => {
        const el = document.getElementById(id);
        const err = document.getElementById(id + 'Error');
        const bad = !el.value.trim();
        if (err) err.textContent = bad ? 'Required field' : '';
        if (bad) ok = false;
      });
      return ok;
    };

    const buildMsg = () =>
      `Hello Sourya Masala B2B Desk,\nBusiness: ${document.getElementById('businessName').value.trim()}\nBuyer Type: ${document.getElementById('buyerType').value}\nBlends: ${document.getElementById('blends').value.trim()}\nCity: ${document.getElementById('deliveryCity').value.trim()}\nNotes: ${document.getElementById('notes').value.trim()}`;

    const setStatus = (msg, err) => {
      const s = document.getElementById('formStatus');
      s.textContent = msg;
      s.className = 'form-status visible ' + (err ? 'error' : 'success');
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validate()) return setStatus('Please fill in all required fields.', true);
      setStatus('Opening WhatsApp B2B Desk...', false);
      window.open('https://wa.me/917995274737?text=' + encodeURIComponent(buildMsg()), '_blank', 'noopener,noreferrer');
    });

    const emailBtn = document.getElementById('sendEmailBtn');
    if (emailBtn) {
      emailBtn.addEventListener('click', () => {
        if (!validate()) return setStatus('Please fill in all required fields.', true);
        setStatus('Opening email client...', false);
        window.location.href = 'mailto:sales@souryamasala.com?subject=' + encodeURIComponent('B2B Bulk Spice Inquiry - Sourya Masala') + '&body=' + encodeURIComponent(buildMsg());
      });
    }
  }
})();
