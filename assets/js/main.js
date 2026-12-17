
(() => {
  const body = document.body;
  const nav = document.querySelector('.nav');
  const menu = document.querySelector('.menu');
  const setMenuOpen = open => {
    nav?.classList.toggle('open', open);
    menu?.setAttribute('aria-expanded', String(open));
  };
  if (menu && nav) {
    menu.addEventListener('click', () => {
      setMenuOpen(!nav.classList.contains('open'));
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      setMenuOpen(false);
    }));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        setMenuOpen(false);
        menu.focus();
      }
    });
  }
  const themeButton = document.querySelector('.theme-toggle');
  let savedTheme = null;
  try {
    savedTheme = window.localStorage.getItem('sumesh-theme');
  } catch (error) {
    if (!(error instanceof DOMException && error.name === 'SecurityError')) throw error;
  }
  if (savedTheme === 'dark') body.classList.add('dark');
  if (themeButton) themeButton.setAttribute('aria-pressed', String(body.classList.contains('dark')));
  if (themeButton) themeButton.addEventListener('click', () => {
    body.classList.toggle('dark');
    const dark = body.classList.contains('dark');
    themeButton.setAttribute('aria-pressed', String(dark));
    try {
      window.localStorage.setItem('sumesh-theme', dark ? 'dark' : 'light');
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'SecurityError')) throw error;
    }
  });

  const search = document.querySelector('[data-search]');
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('[data-card]')];
  let activeFilter = 'all';
  function updateCards() {
    const term = (search?.value || '').trim().toLowerCase();
    let shown = 0;
    cards.forEach(card => {
      const categoryMatch = activeFilter === 'all' || card.dataset.category === activeFilter;
      const textMatch = !term || card.textContent.toLowerCase().includes(term) || (card.dataset.search || '').toLowerCase().includes(term);
      const visible = categoryMatch && textMatch;
      card.hidden = !visible;
      if (visible) shown++;
    });
    const empty = document.querySelector('[data-empty]');
    if (empty) empty.hidden = shown !== 0;
  }
  filterButtons.forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    updateCards();
  }));
  if (search) search.addEventListener('input', updateCards);
  updateCards();

  const modal = document.querySelector('.modal-backdrop');
  if (modal) {
    const close = () => modal.classList.remove('show');
    modal.querySelectorAll('[data-close-modal]').forEach(button => button.addEventListener('click', close));
    modal.addEventListener('click', event => { if (event.target === modal) close(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
    document.querySelectorAll('[data-modal-title]').forEach(card => card.addEventListener('click', () => {
      const title = modal.querySelector('[data-modal-heading]');
      const description = modal.querySelector('[data-modal-description]');
      if (title) title.textContent = card.dataset.modalTitle;
      if (description) description.textContent = card.dataset.modalDescription || '';
      modal.classList.add('show');
    }));
  }
})();
