(function () {
  'use strict';

  const menuBtn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('navLinks');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('mobile-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
  }

  // Interactive Dish-to-Spice Finder
  const dishMap = {
    biryani: {
      name: 'Shahi Biryani Masala',
      img: 'assets/packs/08_biryani_masala.jpg',
      notes: 'Star Anise • Cardamom • Mace',
      heat: 'Aroma: Rich & Royal',
      desc: 'Infuses basmati rice and layered dum biryanis with unmistakable royal spice fragrance.',
      product: 'Biryani Masala'
    },
    curry: {
      name: 'Chicken & Garam Masala',
      img: 'assets/packs/05_chicken_masala.jpg',
      notes: 'Byadgi Chilli • Cloves • Cinnamon',
      heat: 'Heat: Balanced & Robust',
      desc: 'Restaurant-style color and rich gravy depth crafted for memorable Sunday curries.',
      product: 'Chicken Masala'
    },
    sambar: {
      name: 'South Indian Sambar Powder',
      img: 'assets/packs/07_sambar_powder.jpg',
      notes: 'Coriander • Fenugreek • Curry Leaf',
      heat: 'Profile: Tangy & Aromatic',
      desc: 'Roasted spice and lentil blend tailored for authentic hotel-style tiffin and meal sambar.',
      product: 'Sambar Powder'
    },
    tadka: {
      name: 'Pure Turmeric & Cumin',
      img: 'assets/packs/01_turmeric_powder.jpg',
      notes: 'High-Curcumin Haldi • Roasted Jeera',
      heat: 'Purity: 100% Single-Origin',
      desc: 'Natural golden hue and warm earthy aroma for everyday dals, sabzis, and tadkas.',
      product: 'Turmeric Powder'
    },
    chaat: {
      name: 'Zesty Chaat Masala',
      img: 'assets/packs/09_chaat_masala.jpg',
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
      document.getElementById('modalImg').src = card.dataset.img;
      document.getElementById('modalImg').alt = card.dataset.title;
      document.getElementById('modalTitle').textContent = card.dataset.title;
      document.getElementById('modalCat').textContent = card.dataset.catLabel;
      document.getElementById('modalWeight').textContent = card.dataset.weight;
      document.getElementById('modalDesc').textContent = card.dataset.desc;
      document.getElementById('modalInquiryBtn').href = 'request-sample-kit/index.html?product=' + encodeURIComponent(card.dataset.title);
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
