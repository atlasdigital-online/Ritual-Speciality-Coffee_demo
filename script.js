const header = document.querySelector('[data-header]');
const toggle = document.querySelector('[data-nav-toggle]');
const links = document.querySelector('[data-nav-links]');

const updateHeader = () => {
  header?.classList.toggle('scrolled', window.scrollY > 72);
};

updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

if (toggle && links) {
  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  links.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const menuTabs = document.querySelectorAll('[data-filter]');
const menuPanels = document.querySelectorAll('[data-panel]');

menuTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const filter = tab.dataset.filter;

    menuTabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', String(active));
    });

    menuPanels.forEach((panel) => {
      const active = panel.dataset.panel === filter;
      panel.classList.toggle('active', active);
      panel.hidden = !active;
    });
  });
});

const openStatus = document.querySelector('[data-open-status]');

if (openStatus) {
  const nowInMaputo = new Date(new Date().toLocaleString('en-US', { timeZone: 'Africa/Maputo' }));
  const day = nowInMaputo.getDay();
  const minutes = nowInMaputo.getHours() * 60 + nowInMaputo.getMinutes();
  const schedule = {
    0: [8 * 60, 15 * 60],
    1: [8 * 60, 14 * 60],
    2: [7 * 60, 16 * 60],
    3: [7 * 60, 16 * 60],
    4: [7 * 60, 16 * 60],
    5: [7 * 60, 16 * 60],
    6: [7 * 60, 16 * 60]
  };
  const [opens, closes] = schedule[day];
  const isOpen = minutes >= opens && minutes < closes;
  const format = (value) => `${String(Math.floor(value / 60)).padStart(2, '0')}:${String(value % 60).padStart(2, '0')}`;

  openStatus.textContent = isOpen
    ? `Aberto agora · fecha às ${format(closes)} (horário público)`
    : `Encerrado agora · abre às ${format(opens)} (horário público)`;
  openStatus.classList.toggle('closed', !isOpen);
}
