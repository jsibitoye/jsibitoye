// Progressive enhancement: navigation, discovery, and contact work without JavaScript.
const header = document.querySelector('[data-header]');
const menuButton = header?.querySelector('.menu-toggle');
const navigation = header?.querySelector('.site-nav');
const menuLabel = menuButton?.querySelector('[data-menu-label]');
if (header && menuButton && navigation) {
  header.dataset.enhanced = 'true';
  menuButton.hidden = false;
  const closeMenu = (returnFocus = false) => {
    menuButton.setAttribute('aria-expanded', 'false');
    if (menuLabel) menuLabel.textContent = 'Menu';
    header.classList.remove('menu-open');
    if (returnFocus) menuButton.focus();
  };
  menuButton.addEventListener('click', () => {
    const opening = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(opening));
    if (menuLabel) menuLabel.textContent = opening ? 'Close' : 'Menu';
    header.classList.toggle('menu-open', opening);
  });
  navigation.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') closeMenu(true);
  });
  document.addEventListener('click', event => { if (!header.contains(event.target)) closeMenu(); });
  header.addEventListener('focusout', () => {
    requestAnimationFrame(() => { if (!header.contains(document.activeElement)) closeMenu(); });
  });
  window.matchMedia('(min-width: 861px)').addEventListener('change', () => closeMenu());
}

document.querySelectorAll('[data-collection]').forEach(collection => {
  const items = [...collection.querySelectorAll('[data-item]')];
  const input = collection.querySelector('[data-search-input]');
  const buttons = [...collection.querySelectorAll('[data-filter]')];
  const status = collection.querySelector('.result-count');
  const emptyState = collection.querySelector('.empty-state');
  const itemLabel = collection.dataset.itemLabel || (items[0]?.classList.contains('research-row') ? 'publications' : 'projects');
  if (!input || !items.length) return;
  collection.querySelectorAll('.collection-tools').forEach(element => { element.hidden = false; });
  let category = 'all';
  const filter = () => {
    const terms = input.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const item of items) {
      const match = (category === 'all' || item.dataset.category === category) && terms.every(term => item.dataset.search.includes(term));
      item.hidden = !match;
      if (match) count += 1;
    }
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
    if (status) {
      status.hidden = false;
      status.textContent = terms.length === 0 && category === 'all'
        ? `${items.length} ${itemLabel}`
        : `${count} of ${items.length} ${itemLabel} shown`;
    }
    if (emptyState) emptyState.hidden = count > 0;
  };
  input.addEventListener('input', filter);
  buttons.forEach(button => button.addEventListener('click', () => { category = button.dataset.filter; filter(); }));
  collection.querySelector('[data-reset]')?.addEventListener('click', () => { input.value = ''; category = 'all'; filter(); input.focus(); });
  filter();
});

document.querySelectorAll('.copy-email').forEach(button => {
  if (!navigator.clipboard?.writeText) return;
  button.hidden = false;
  button.addEventListener('click', async () => {
    const status = button.closest('.contact-details')?.querySelector('.copy-status');
    try {
      await navigator.clipboard.writeText(button.dataset.email);
      if (status) status.textContent = 'Email address copied.';
    } catch {
      if (status) status.textContent = 'Copy unavailable. You can select the email address above or click it to open your mail app.';
    }
  });
});

// Motion is enhancement only: never intercept scrolling, navigation, or focus.
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
let revealObserver;
const revealTargets = [...document.querySelectorAll('.hero-copy > *, .portrait, .page-heading, .section-heading, .project-card, .research-row, .about-preview > *, .contact-grid > *, .about-portrait, .about-story, .expertise-list article, .education-list article, .credential-card, .recognition-card, .community-card, .community-preview, .career-list article')];
if (!motionPreference.matches && 'IntersectionObserver' in window) {
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
  revealTargets.forEach((element, index) => {
    element.classList.add('reveal');
    if (element.parentElement?.classList.contains('hero-copy')) {
      element.style.setProperty('--reveal-delay', `${Math.min(index, 4) * 65}ms`);
    }
    revealObserver.observe(element);
  });
  // Keyboard users never wait for an entrance effect to find the focused control.
  document.addEventListener('focusin', event => event.target.closest('.reveal')?.classList.add('is-visible'));
}
motionPreference.addEventListener('change', event => {
  if (event.matches) {
    revealObserver?.disconnect();
    revealTargets.forEach(element => element.classList.add('is-visible'));
  }
});
if (header) {
  let scheduled = false;
  const updateHeader = () => { header.classList.toggle('is-scrolled', window.scrollY > 20); scheduled = false; };
  updateHeader();
  window.addEventListener('scroll', () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(updateHeader); }
  }, { passive: true });
}
