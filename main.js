(function(){
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const saved = localStorage.getItem('theme');
  if(saved === 'light') root.setAttribute('data-theme','light');

  themeBtn.addEventListener('click', () => {
    const isLight = root.getAttribute('data-theme') === 'light';
    if(isLight){
      root.removeAttribute('data-theme');
      localStorage.removeItem('theme');
      themeBtn.textContent = '🌙';
    } else {
      root.setAttribute('data-theme','light');
      localStorage.setItem('theme','light');
      themeBtn.textContent = '☀️';
    }
  });

  // menú hamburguesa: abrir/cerrar al clicar y cerrar al clicar fuera / redimensionar
  const menuBtn = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  const header = document.querySelector('.site-header');

  if (menuBtn && nav && header) {
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const opened = nav.classList.toggle('open');
      header.classList.toggle('menu-open', opened);
      menuBtn.setAttribute('aria-expanded', opened ? 'true' : 'false');
    });

    // cerrar al clicar en un enlace del nav (móvil)
    nav.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        header.classList.remove('menu-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // cerrar al clicar fuera del header
    document.addEventListener('click', (e) => {
      if (nav.classList.contains('open') && !header.contains(e.target)) {
        nav.classList.remove('open');
        header.classList.remove('menu-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // cerrar al volver a tamaño de escritorio
    window.addEventListener('resize', () => {
      if (window.innerWidth > 880 && nav.classList.contains('open')) {
        nav.classList.remove('open');
        header.classList.remove('menu-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Form submit -> abrir wa.me directamente al número 584129158899
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name ? form.name.value.trim() : '';
      const email = form.email ? form.email.value.trim() : '';
      const message = form.message ? form.message.value.trim() : '';

      if (!name || !email || !message) {
        if (status) status.textContent = 'Rellena todos los campos.';
        return;
      }

      const text = `Nombre: ${name}\nEmail: ${email}\n\n${message}`;
      const phone = '584129158899'; // tu número destino
      const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

      window.open(url, '_blank');
      if (status) status.textContent = 'Abriendo WhatsApp...';
      form.reset();
    });
  }

  // Generador de escarchas doradas para .plan.card
  document.addEventListener('DOMContentLoaded', () => {
    const cards = Array.from(document.querySelectorAll('.plan.card'));
    if (!cards.length) return;

    const isMobile = () => window.innerWidth <= 480;
    const rand = (min, max) => Math.random() * (max - min) + min;
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

    cards.forEach((card, idx) => {
      const container = document.createElement('div');
      container.className = 'sparklers';
      card.appendChild(container);

      // cantidad según tamaño de pantalla
      const count = isMobile() ? 8 : 18;

      for (let i = 0; i < count; i++) {
        const s = document.createElement('span');
        s.className = 'spark ' + pick(['small','mid','big']);
        // posición inicial horizontal (0..100%)
        const left = rand(6, 92);
        // iniciar cerca de la base de la tarjeta para subir
        const bottom = rand(6, 24);
        // desplazamiento X durante subida para dar variación
        const sx = Math.round(rand(-18, 18)) + 'px';
        // tamaño relativo de escala
        const scale = (rand(0.6, 1.25)).toFixed(2);
        // duraciones y delays
        const dur = rand(2.4, 5.2).toFixed(2) + 's';
        const delay = rand(0, 3.2).toFixed(2) + 's';

        s.style.left = left + '%';
        s.style.bottom = bottom + 'px';
        s.style.setProperty('--sx', sx);
        s.style.setProperty('--s', scale);
        s.style.animationDuration = `${dur}, ${Math.max(0.9, parseFloat(dur) / 2)}s`;
        s.style.animationDelay = delay;
        // slight phase offset per card to avoid synchronicity
        s.style.animationIterationCount = 'infinite';
        container.appendChild(s);
      }

      // pause animations on hover/focus for better UX
      card.addEventListener('mouseenter', () => card.classList.add('paused'));
      card.addEventListener('mouseleave', () => card.classList.remove('paused'));
      card.addEventListener('focusin', () => card.classList.add('paused'));
      card.addEventListener('focusout', () => card.classList.remove('paused'));

    });
  });

  // Generador de escarchas doradas para el título "Contactame"
  (function contactTitleSparkles(){
    const createSpark = (container) => {
      const spark = document.createElement('span');
      spark.className = 'spark';
      // tamaño aleatorio relativo
      const scale = (Math.random() * 0.7 + 0.7).toFixed(2);
      // desplazamiento horizontal durante el ascenso
      const sx = Math.round((Math.random() - 0.5) * 36) + 'px';
      // posición inicial
      const left = Math.random() * 100;
      // duraciones y delay (se determinan por CSS keyframes, pero podemos usar delay inline)
      const delay = (Math.random() * 0.9).toFixed(2) + 's';
      spark.style.left = left + '%';
      spark.style.bottom = '6px';
      spark.style.setProperty('--sx', sx);
      spark.style.setProperty('--s', scale);
      spark.style.animationDelay = delay;
      // cuando termina la animación, remover del DOM
      spark.addEventListener('animationend', () => spark.remove());
      container.appendChild(spark);
    };

    // espera que el DOM exista
    document.addEventListener('DOMContentLoaded', () => {
      const contactH2 = document.querySelector('#contact > h2');
      if(!contactH2) return;

      // crear contenedor si no existe
      let container = contactH2.querySelector('.title-sparkles');
      if(!container){
        container = document.createElement('div');
        container.className = 'title-sparkles';
        contactH2.appendChild(container);
      }

      // cantidad y ritmo según tamaño de pantalla
      const isMobile = () => window.innerWidth <= 480;
      let interval = isMobile() ? 450 : 260;

      // ajustar intervalo al redimensionar
      let resizeTimer;
      window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => { interval = isMobile() ? 450 : 260; }, 200);
      });

      // generar partículas periódicamente
      const timer = setInterval(() => {
        // opcional: sólo generar si título está visible en viewport
        const rect = contactH2.getBoundingClientRect();
        if(rect.bottom < 0 || rect.top > window.innerHeight) return;
        // generar entre 1 y 2 chispas por tick para control suave
        createSpark(container);
        if(Math.random() > 0.72) createSpark(container);
      }, interval);

      // limpiar al navegar fuera (evita fugas si la SPA cambia)
      window.addEventListener('beforeunload', () => clearInterval(timer));
    });
  })();

  // Generador intenso de escarcha dorada para #contactForm (infinito y responsivo)
  (function contactFormSparkles(){
    document.addEventListener('DOMContentLoaded', () => {
      const form = document.getElementById('contactForm');
      if (!form) return;

      // crear contenedor si no existe
      let container = form.querySelector('.form-sparkles');
      if (!container) {
        container = document.createElement('div');
        container.className = 'form-sparkles';
        container.setAttribute('aria-hidden', 'true');
        form.appendChild(container);
      }

      const rand = (min, max) => Math.random() * (max - min) + min;
      const isMobile = () => window.innerWidth <= 480;

      let intervalMs = isMobile() ? 360 : 110; // ritmo: más frecuente en escritorio para "mucha" escarcha
      let timer = null;

      const createSpark = () => {
        const s = document.createElement('span');
        s.className = 'spark';
        // posición horizontal inicial (6..94%)
        const left = rand(6, 94);
        s.style.left = left + '%';
        // small horizontal drift during ascent
        s.style.setProperty('--sx', Math.round(rand(-48, 48)) + 'px');
        // scale (size multiplier)
        s.style.setProperty('--s', (rand(0.6, 1.35)).toFixed(2));
        // duration and twinkle variation
        s.style.setProperty('--dur', (rand(2.0, 4.2)).toFixed(2) + 's');
        s.style.setProperty('--tw', (rand(1.0, 2.4)).toFixed(2) + 's');
        // slight random delay to desync
        s.style.animationDelay = (rand(0, 0.5)).toFixed(2) + 's';

        container.appendChild(s);

        // remove after animation end to avoid DOM growth
        s.addEventListener('animationend', () => {
          s.remove();
        }, { once: true });

        // cap children to avoid memory/perf issues
        const MAX = isMobile() ? 90 : 300;
        if (container.children.length > MAX) {
          // remove oldest ones
          while (container.children.length > MAX) container.removeChild(container.firstElementChild);
        }
      };

      // only generate when form visible in viewport
      const generateTick = () => {
        const rect = form.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        // generate multiple per tick on desktop for dense effect
        const amount = isMobile() ? 1 : (Math.random() > 0.6 ? 4 : 2);
        for (let i = 0; i < amount; i++) createSpark();
      };

      // start periodic generation
      timer = setInterval(generateTick, intervalMs);

      // adjust rate on resize (debounced)
      let resizeTimer;
      window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          clearInterval(timer);
          intervalMs = isMobile() ? 420 : 110;
          timer = setInterval(generateTick, intervalMs);
        }, 220);
      });

      // pause generation when user focuses form (optional)
      form.addEventListener('focusin', () => {
        // small pause to avoid distraction while typing
        clearInterval(timer);
      });
      form.addEventListener('focusout', () => {
        clearInterval(timer);
        timer = setInterval(generateTick, intervalMs);
      });

      // cleanup
      window.addEventListener('beforeunload', () => clearInterval(timer));
    });
  })();
})();