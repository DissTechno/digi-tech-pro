const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(opened));
  menuButton.textContent = opened ? '×' : '☰';
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  if (menuButton) menuButton.textContent = '☰';
}));

document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', () => {
  const select = document.querySelector('#service');
  if (select) {
    const wanted = link.dataset.service;
    const match = [...select.options].find(option => option.text.toLowerCase().includes(wanted.toLowerCase().split(' ')[0]));
    if (match) select.value = match.value;
  }
}));

document.querySelector('#contactForm')?.addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = String(form.get('name') || '').trim();
  const service = String(form.get('service') || 'Demande d’information').trim();
  const message = String(form.get('message') || '').trim();
  const text = `Bonjour DIGI-TECH PRO,\n\nJe m'appelle ${name}.\nService souhaité : ${service}.\nMon besoin : ${message || 'Je souhaite avoir plus d’informations.'}\n\nMerci.`;
  window.open(`https://wa.me/224611766026?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
});

document.querySelector('#year').textContent = new Date().getFullYear();
