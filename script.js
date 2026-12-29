(() => {
  const WHATSAPP = '224611766026';
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  menuButton?.addEventListener('click', () => {
    const opened = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(opened));
    menuButton.setAttribute('aria-label', opened ? 'Fermer le menu' : 'Ouvrir le menu');
    menuButton.textContent = opened ? '×' : '☰';
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    if (menuButton) { menuButton.textContent = '☰'; menuButton.setAttribute('aria-label', 'Ouvrir le menu'); }
  }));

  document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', () => {
    const select = document.querySelector('#service');
    if (!select) return;
    const wanted = link.dataset.service.toLowerCase();
    const option = [...select.options].find(item => item.text.toLowerCase().includes(wanted.split(' ')[0]));
    if (option) select.value = option.value;
  }));

  document.querySelectorAll('.product-order').forEach(link => {
    link.addEventListener('click', () => {
      const card = link.closest('.product-card');
      const name = card?.querySelector('h3')?.textContent?.trim();
      const message = document.querySelector('#message');
      if (name && message && !message.value) message.value = `Je souhaite commander : ${name}. Merci de me préciser les modalités.`;
    });
  });

  document.querySelector('#contactForm')?.addEventListener('submit', event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const get = key => String(form.get(key) || '').trim();
    const name = get('name');
    if (!name) return;
    const lines = [
      'Bonjour DIGI-TECH PRO,', '',
      `Je m'appelle ${name}.`,
      get('phone') ? `Téléphone : ${get('phone')}` : '',
      `Service souhaité : ${get('service') || 'Demande d’information'}.`,
      get('destination') ? `Destination : ${get('destination')}` : 'Destination : à préciser',
      `Livraison : ${get('deliveryMode') || 'À déterminer avec DIGI-TECH PRO'}.`,
      `Mon besoin : ${get('message') || 'Je souhaite avoir plus d’informations.'}`,
      '', 'Merci.'
    ].filter(Boolean);
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
