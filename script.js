(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#navigation');
  if (menu && nav) {
    const close = () => {
      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', '메뉴 열기');
      nav.classList.remove('open');
    };
    menu.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') === 'true';
      if (open) close();
      else {
        menu.setAttribute('aria-expanded', 'true');
        menu.setAttribute('aria-label', '메뉴 닫기');
        nav.classList.add('open');
      }
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
        close();
        menu.focus();
      }
    });
    document.addEventListener('pointerdown', e => {
      if (!nav.contains(e.target) && !menu.contains(e.target)) close();
    });
    window.matchMedia('(min-width: 801px)').addEventListener('change', e => {if(e.matches) close();});
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window && !reduced.matches) {
    const elements = document.querySelectorAll('.reveal');
    document.documentElement.classList.add('js');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold:0.07});
    elements.forEach(el => {
      if (el.getBoundingClientRect().top < innerHeight) el.classList.add('visible');
      else observer.observe(el);
    });
    reduced.addEventListener('change', e => {
      if (e.matches) {
        observer.disconnect();
        elements.forEach(el => el.classList.add('visible'));
      }
    });
  }
  const links = [...document.querySelectorAll('#navigation a:not(.button)')];
  const targets = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  function updateActive() {
    let active = '';
    for (const section of targets) {
      if (section.getBoundingClientRect().top <= 170) active = '#'+section.id;
    }
    if (innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) active = '#newsletter';
    links.forEach(a => {
      const match = a.getAttribute('href') === active;
      a.classList.toggle('active',match);
      if (match) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current');
    });
  }
  let queued = false;
  addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {updateActive(); queued = false;});
  }, {passive:true});
  updateActive();
})();
