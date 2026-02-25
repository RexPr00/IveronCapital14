(function () {
  const body = document.body;
  const focusableSel = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex="0"]';

  const lock = () => body.style.overflow = 'hidden';
  const unlock = () => body.style.overflow = '';

  document.querySelectorAll('[data-lang-toggle]').forEach((toggle) => {
    const wrap = toggle.closest('.lang');
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      wrap.classList.toggle('open');
    });
  });
  document.addEventListener('click', () => {
    document.querySelectorAll('.lang.open').forEach((x) => x.classList.remove('open'));
  });

  const drawer = document.querySelector('[data-drawer]');
  const backdrop = document.querySelector('[data-drawer-backdrop]');
  const burger = document.querySelector('[data-burger]');
  const closeDrawerBtn = document.querySelector('[data-drawer-close]');
  let trapRoot = null;

  const trapFocus = (e) => {
    if (!trapRoot || e.key !== 'Tab') return;
    const items = [...trapRoot.querySelectorAll(focusableSel)];
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  const openDrawer = () => {
    drawer?.classList.add('open');
    backdrop?.classList.add('open');
    lock();
    trapRoot = drawer;
    document.addEventListener('keydown', trapFocus);
    drawer?.querySelector(focusableSel)?.focus();
  };
  const closeDrawer = () => {
    drawer?.classList.remove('open');
    backdrop?.classList.remove('open');
    unlock();
    trapRoot = null;
    document.removeEventListener('keydown', trapFocus);
    burger?.focus();
  };
  burger?.addEventListener('click', openDrawer);
  closeDrawerBtn?.addEventListener('click', closeDrawer);
  backdrop?.addEventListener('click', closeDrawer);

  const privacyModal = document.querySelector('[data-modal]');
  const modalOpeners = document.querySelectorAll('[data-open-privacy]');
  const modalClosers = document.querySelectorAll('[data-close-privacy]');

  const openModal = () => {
    privacyModal?.classList.add('open');
    lock();
    trapRoot = privacyModal;
    document.addEventListener('keydown', trapFocus);
    privacyModal?.querySelector(focusableSel)?.focus();
  };
  const closeModal = () => {
    privacyModal?.classList.remove('open');
    unlock();
    trapRoot = null;
    document.removeEventListener('keydown', trapFocus);
  };
  modalOpeners.forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); openModal(); }));
  modalClosers.forEach((b) => b.addEventListener('click', closeModal));
  privacyModal?.addEventListener('click', (e) => { if (e.target === privacyModal) closeModal(); });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (drawer?.classList.contains('open')) closeDrawer();
      if (privacyModal?.classList.contains('open')) closeModal();
    }
  });

  const amountButtons = [...document.querySelectorAll('[data-amount]')];
  const monthRange = document.querySelector('[data-month-range]');
  const monthValue = document.querySelector('[data-month-value]');
  const lowEl = document.querySelector('[data-low]');
  const baseEl = document.querySelector('[data-base]');
  const highEl = document.querySelector('[data-high]');
  let amount = 50000;

  const formatUSD = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
  const project = () => {
    const months = Number(monthRange?.value || 12);
    if (monthValue) monthValue.textContent = `${months} months`;
    const low = amount * Math.pow(1.08, months / 12);
    const base = amount * Math.pow(1.12, months / 12);
    const high = amount * Math.pow(1.15, months / 12);
    if (lowEl) lowEl.textContent = formatUSD(low);
    if (baseEl) baseEl.textContent = formatUSD(base);
    if (highEl) highEl.textContent = formatUSD(high);
  };

  amountButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      amountButtons.forEach((x) => x.classList.remove('active'));
      btn.classList.add('active');
      amount = Number(btn.dataset.amount);
      project();
    });
  });
  monthRange?.addEventListener('input', project);
  project();

  const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('in');
  }), { threshold: 0.2 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
})();
