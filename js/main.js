/* Sourya Masala Pvt Ltd — Shared UI & Accessibility Controller */
(function () {
  'use strict';

  // Mobile navigation toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('mobile-open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // Product catalogue filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');
  const catalogueCount = document.getElementById('catalogueCount');

  function applyFilter(filter) {
    let visibleCount = 0;
    filterBtns.forEach(function (btn) {
      const isActive = btn.dataset.filter === filter;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
    productCards.forEach(function (card) {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !match);
      if (match) visibleCount += 1;
    });
    if (catalogueCount) {
      catalogueCount.textContent = 'Showing ' + visibleCount + ' of ' + productCards.length + ' products';
    }
  }

  if (filterBtns.length > 0) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.dataset.filter);
      });
    });
  }

  // Product specification modal
  const modal = document.getElementById('productModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  let lastFocusedEl = null;

  function openProductModal(card) {
    if (!modal || !card) return;
    lastFocusedEl = document.activeElement;
    document.getElementById('modalImg').src = card.dataset.img;
    document.getElementById('modalImg').alt = card.dataset.title + ' 200g packshot';
    document.getElementById('modalTitle').textContent = card.dataset.title;
    document.getElementById('modalCat').textContent = card.dataset.catLabel;
    document.getElementById('modalWeight').textContent = card.dataset.weight;
    document.getElementById('modalDesc').textContent = card.dataset.desc;

    const modalInquiryBtn = document.getElementById('modalInquiryBtn');
    if (modalInquiryBtn) {
      modalInquiryBtn.href = 'contact-us/index.html?product=' + encodeURIComponent(card.dataset.title);
    }

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProductModal() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('[data-open-product]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      openProductModal(trigger.closest('.product-card'));
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProductModal);
  }
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeProductModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
      closeProductModal();
    }
  });

  // FAQ accordion
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  // B2B Inquiry Form validation & submission
  const inquiryForm = document.getElementById('b2bInquiryForm');
  if (inquiryForm) {
    const blendsInput = document.getElementById('blends');
    const params = new URLSearchParams(window.location.search);
    const preselectedProduct = params.get('product');
    if (preselectedProduct && blendsInput && !blendsInput.value) {
      blendsInput.value = preselectedProduct;
    }

    function setFieldError(inputId, message) {
      const input = document.getElementById(inputId);
      const errEl = document.getElementById(inputId + 'Error');
      if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
      if (errEl) errEl.textContent = message || '';
    }

    function validateInquiryForm() {
      let valid = true;
      const business = document.getElementById('businessName').value.trim();
      const blends = document.getElementById('blends').value.trim();
      const city = document.getElementById('deliveryCity').value.trim();

      setFieldError('businessName', '');
      setFieldError('blends', '');
      setFieldError('deliveryCity', '');

      if (business.length < 2) {
        setFieldError('businessName', 'Please enter your business or company name.');
        valid = false;
      }
      if (blends.length < 2) {
        setFieldError('blends', 'Please specify at least one spice or masala blend.');
        valid = false;
      }
      if (city.length < 2) {
        setFieldError('deliveryCity', 'Please enter your delivery city and state.');
        valid = false;
      }
      return valid;
    }

    function buildMessage() {
      const business = document.getElementById('businessName').value.trim();
      const buyerType = document.getElementById('buyerType').value;
      const blends = document.getElementById('blends').value.trim();
      const city = document.getElementById('deliveryCity').value.trim();
      const notes = document.getElementById('notes').value.trim();
      return (
        'Hello Sourya Masala B2B Desk,\n\n' +
        'Business Name: ' + business + '\n' +
        'Buyer Type: ' + buyerType + '\n' +
        'Selected Blends: ' + blends + '\n' +
        'Delivery City: ' + city + '\n' +
        (notes ? 'Notes: ' + notes + '\n' : '') +
        '\nPlease share a B2B Sample Kit / trade quotation.'
      );
    }

    function showStatus(text, isError) {
      const statusEl = document.getElementById('formStatus');
      if (!statusEl) return;
      statusEl.textContent = text;
      statusEl.className = 'form-status visible ' + (isError ? 'error' : 'success');
    }

    inquiryForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateInquiryForm()) {
        showStatus('Please complete the highlighted required fields.', true);
        return;
      }
      const msg = encodeURIComponent(buildMessage());
      showStatus('Opening WhatsApp B2B Desk with your inquiry details.', false);
      window.open('https://wa.me/917995274737?text=' + msg, '_blank', 'noopener,noreferrer');
    });

    const emailBtn = document.getElementById('sendEmailBtn');
    if (emailBtn) {
      emailBtn.addEventListener('click', function () {
        if (!validateInquiryForm()) {
          showStatus('Please complete the highlighted required fields.', true);
          return;
        }
        const body = encodeURIComponent(buildMessage());
        const subject = encodeURIComponent('B2B Bulk Spice & Masala Inquiry - Sourya Masala');
        showStatus('Opening your email client addressed to sales@souryamasala.com.', false);
        window.location.href = 'mailto:sales@souryamasala.com?subject=' + subject + '&body=' + body;
      });
    }
  }
})();
