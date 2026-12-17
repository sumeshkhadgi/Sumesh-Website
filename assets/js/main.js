
(() => {
  const body = document.body;
  const nav = document.querySelector('.nav');
  const menu = document.querySelector('.menu');
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
    }));
  }
  const themeButton = document.querySelector('.theme-toggle');
  const savedTheme = localStorage.getItem('sumesh-theme');
  if (savedTheme === 'dark') body.classList.add('dark');
  if (themeButton) themeButton.addEventListener('click', () => {
    body.classList.toggle('dark');
    localStorage.setItem('sumesh-theme', body.classList.contains('dark') ? 'dark' : 'light');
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
    filterButtons.forEach(item => item.classList.toggle('active', item === button));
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
