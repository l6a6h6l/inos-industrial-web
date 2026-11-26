// INOS Industrial — interacciones básicas
(function () {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  // Año en footer
  $('#year').textContent = new Date().getFullYear();

  // Sombra del nav al hacer scroll
  const nav = $('.nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 10);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Menú móvil
  const toggle = $('.nav__toggle');
  const links = $('.nav__links');
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open);
  });
  $$('a', links).forEach(a => a.addEventListener('click', () => {
    links.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }));

  // Animaciones de aparición + contadores
  const counters = $$('[data-count]');
  const animateCount = el => {
    const target = +el.dataset.count, dur = 1200, t0 = performance.now();
    const tick = t => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-visible');
        $$('[data-count]', e.target).forEach(animateCount);
        io.unobserve(e.target);
      });
    }, { threshold: 0.12 });
    $$('.reveal').forEach(el => io.observe(el));
  } else {
    $$('.reveal').forEach(el => el.classList.add('is-visible'));
    counters.forEach(c => (c.textContent = c.dataset.count));
  }

  // Enlace activo en el menú según la sección visible
  const sections = $$('main section[id]');
  const navLinks = $$('.nav__links a[href^="#"]:not(.btn)');
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => spy.observe(s));

  // Botones de paquete preseleccionan el servicio en el formulario
  $$('[data-plan]').forEach(btn => btn.addEventListener('click', () => {
    $('#servicio').value = btn.dataset.plan;
  }));

  // Formulario -> abre el correo con el mensaje armado (sin backend)
  const form = $('#contactForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    $$('[required]', form).forEach(f => {
      const valid = f.checkValidity() && f.value.trim() !== '';
      f.classList.toggle('is-invalid', !valid);
      if (!valid) ok = false;
    });
    if (!ok) {
      $('#formHint').textContent = 'Por favor complete nombre, correo válido y mensaje.';
      return;
    }
    const d = Object.fromEntries(new FormData(form));
    const subject = `Solicitud de reunión — ${d.servicio}${d.empresa ? ' — ' + d.empresa : ''}`;
    const body =
      `Nombre: ${d.nombre}\nEmpresa: ${d.empresa || '-'}\nCorreo: ${d.correo}\nTeléfono: ${d.telefono || '-'}\n` +
      `Servicio de interés: ${d.servicio}\n\n${d.mensaje}`;
    window.location.href =
      `mailto:carlosesteban.veloz@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    $('#formHint').textContent = '¡Gracias! Se abrió su cliente de correo para enviar la solicitud.';
  });
})();
