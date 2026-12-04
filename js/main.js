/* NexaWeb: custom behaviour
   1.  Scroll reveal and animated counters
   2.  Hero rotating word
   3.  Navbar shrink, back to top, close mobile menu
   4.  Portfolio filters and project popup
   5.  Service popup and quote shortcut
   6.  Pricing buttons prefill the contact form
   7.  Contact form (posts to contact.php) and newsletter form
   8.  Testimonial carousel */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // When the page is opened straight from disk there is no PHP server to receive the form.
  var DEMO_MODE = window.location.protocol === 'file:';

  function $(selector, scope) { return (scope || document).querySelector(selector); }
  function $$(selector, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(selector)); }

  function setStatus(el, message, type) {
    if (!el) return;
    el.textContent = message;
    el.classList.remove('is-ok', 'is-error');
    if (type) el.classList.add(type === 'ok' ? 'is-ok' : 'is-error');
  }

  /* ---------- 1. Scroll reveal and counters ---------- */
  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    if (isNaN(target)) return;
    var duration = 1400;
    var start = null;

    function step(now) {
      if (start === null) start = now;
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function initReveal() {
    $$('[data-reveal-stagger]').forEach(function (group) {
      Array.prototype.forEach.call(group.children, function (child, index) {
        child.classList.add('reveal');
        child.style.setProperty('--d', index * 90 + 'ms');
      });
    });

    var items = $$('.reveal');
    var counters = $$('[data-count]');

    // Without IntersectionObserver, or with reduced motion, show everything straight away.
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { revealObserver.observe(el); });

    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { counterObserver.observe(el); });
  }

  /* ---------- 2. Hero rotating word ---------- */
  function initRotator() {
    var el = $('#rotator');
    if (!el || reduceMotion) return;
    var words = (el.getAttribute('data-words') || '').split('|');
    if (words.length < 2) return;
    var index = 0;

    setInterval(function () {
      el.classList.add('is-out');
      setTimeout(function () {
        index = (index + 1) % words.length;
        el.textContent = words[index];
        el.classList.remove('is-out');
      }, 350);
    }, 2600);
  }

  /* ---------- 3. Navbar, back to top, mobile menu ---------- */
  function initNavbar() {
    var nav = $('#mainNav');
    var topButton = $('#backToTop');
    var ticking = false;

    function update() {
      var y = window.pageYOffset || document.documentElement.scrollTop;
      if (nav) nav.classList.toggle('scrolled', y > 20);
      if (topButton) topButton.classList.toggle('show', y > 600);
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();

    if (topButton) {
      topButton.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    }

    $$('#navbarNav .nav-link, #navbarNav .btn').forEach(function (link) {
      link.addEventListener('click', function () {
        var collapse = $('#navbarNav');
        if (collapse && collapse.classList.contains('show')) {
          bootstrap.Collapse.getOrCreateInstance(collapse).hide();
        }
      });
    });
  }

  /* ---------- 4. Portfolio filters and project popup ---------- */
  var projects = {
    nexfund: {
      title: 'NexFund', category: 'Web Development', image: 'images/portfolio-nexfund.jpg',
      challenge: 'Introduce a new fintech app to first time visitors and encourage them to download it.',
      solution: 'A fast single page site with clear feature blocks, trust signals and one prominent call to action.',
      tools: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript']
    },
    bakes: {
      title: 'Bakes Bakery', category: 'E-Commerce', image: 'images/portfolio-bakes-bakery.jpg',
      challenge: 'Let local customers browse and order cakes online instead of calling the shop.',
      solution: 'A product grid, a simple cart flow and an order form, all designed mobile first.',
      tools: ['HTML5', 'Bootstrap 5', 'PHP', 'MySQL']
    },
    skyline: {
      title: 'Skyline Homes', category: 'UI/UX Design', image: 'images/portfolio-skyline-realestate.jpg',
      challenge: 'Make property search simple and trustworthy for people browsing on small screens.',
      solution: 'Card based listings, clear filters and large photos, refined through feedback from test users.',
      tools: ['Figma', 'Bootstrap 5', 'CSS3']
    },
    foxico: {
      title: 'Foxico Travel', category: 'Digital Marketing', image: 'images/portfolio-foxico-travel.jpg',
      challenge: 'Grow bookings for a travel brand while working with a small advertising budget.',
      solution: 'Targeted social campaigns, landing pages for seasonal offers and weekly performance reports.',
      tools: ['Meta Ads', 'Google Analytics', 'Canva']
    },
    brew: {
      title: 'Brew Culture', category: 'Branding', image: 'images/portfolio-brew-branding.jpg',
      challenge: 'Give a new coffee shop a memorable identity that stands out on the street and on social media.',
      solution: 'A logo, colour palette, menu design and a set of reusable social media templates.',
      tools: ['Illustrator', 'Canva', 'Google Fonts']
    },
    zealite: {
      title: 'Zealite Agency', category: 'SEO Optimization', image: 'images/portfolio-zealite-seo.jpg',
      challenge: 'Help a local gym appear when people search for fitness options nearby.',
      solution: 'Keyword research, on page fixes, local business listings and faster page loading.',
      tools: ['Search Console', 'Lighthouse', 'Keyword research']
    }
  };

  function initPortfolio() {
    var buttons = $$('.filter-btn');
    var cols = $$('.portfolio-col');

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        var filter = button.getAttribute('data-filter');

        buttons.forEach(function (other) {
          var on = other === button;
          other.classList.toggle('active', on);
          other.setAttribute('aria-pressed', on ? 'true' : 'false');
        });

        cols.forEach(function (col) {
          var show = filter === 'all' || col.getAttribute('data-cat') === filter;
          col.classList.toggle('d-none', !show);
          if (show) {
            col.classList.remove('filter-in');
            void col.offsetWidth;
            col.classList.add('filter-in');
          }
        });
      });
    });

    var modal = $('#projectModal');
    if (!modal) return;

    modal.addEventListener('show.bs.modal', function (event) {
      var trigger = event.relatedTarget;
      var project = trigger && projects[trigger.getAttribute('data-project')];
      if (!project) return;

      $('#projectModalTitle').textContent = project.title;
      $('#projectModalCategory').textContent = project.category;
      $('#projectModalChallenge').textContent = project.challenge;
      $('#projectModalSolution').textContent = project.solution;

      var img = $('#projectModalImg');
      img.src = project.image;
      img.alt = project.title + ' project screenshot';

      var toolsBox = $('#projectModalTools');
      toolsBox.textContent = '';
      project.tools.forEach(function (tool) {
        var badge = document.createElement('span');
        badge.className = 'tool-badge';
        badge.textContent = tool;
        toolsBox.appendChild(badge);
      });
    });
  }

  /* ---------- 5. Service popup ---------- */
  var services = {
    web: {
      name: 'Web Development', icon: 'bi-code-slash',
      desc: 'Custom, responsive websites built with clean HTML, CSS, JavaScript and modern frameworks.',
      items: ['Layouts that work on every device', 'Fast loading, optimized assets', 'Contact forms and simple admin tools', 'Secure, clean and documented code'],
      time: '1 to 4 weeks'
    },
    uiux: {
      name: 'UI/UX Design', icon: 'bi-palette',
      desc: 'Interfaces that look good and feel easy, designed around how your customers actually behave.',
      items: ['Wireframes and clickable prototypes', 'Brand consistent design systems', 'Usability reviews', 'Accessible colours and typography'],
      time: '2 to 3 weeks'
    },
    ecommerce: {
      name: 'E-Commerce', icon: 'bi-cart3',
      desc: 'Online stores that make buying simple, from the first product view to the confirmation email.',
      items: ['Product catalogue and search', 'Cart and checkout flow', 'Payment gateway integration', 'Order and stock management'],
      time: '3 to 6 weeks'
    },
    seo: {
      name: 'SEO Optimization', icon: 'bi-graph-up-arrow',
      desc: 'On page and technical improvements that help the right people find your website.',
      items: ['Keyword research', 'On page and technical fixes', 'Speed and mobile improvements', 'Monthly ranking reports'],
      time: 'Ongoing, with results in 2 to 3 months'
    },
    marketing: {
      name: 'Digital Marketing', icon: 'bi-megaphone',
      desc: 'Social, email and paid campaigns built around goals you can measure.',
      items: ['Social media content and ads', 'Email campaigns', 'Landing pages for offers', 'Weekly performance reports'],
      time: 'Monthly plans'
    },
    maintenance: {
      name: 'Website Maintenance', icon: 'bi-tools',
      desc: 'Regular care that keeps your website fast, secure and up to date after launch.',
      items: ['Updates and backups', 'Security monitoring', 'Content changes', 'Priority support'],
      time: 'Monthly plans'
    }
  };

  function initServices() {
    var modal = $('#serviceModal');
    if (!modal) return;
    var current = null;
    var goToContact = false;

    modal.addEventListener('show.bs.modal', function (event) {
      var trigger = event.relatedTarget;
      var service = trigger && services[trigger.getAttribute('data-service')];
      if (!service) return;
      current = service;

      $('#serviceModalTitle').textContent = service.name;
      $('#serviceModalDesc').textContent = service.desc;
      $('#serviceModalTime').textContent = service.time;
      $('#serviceModalIcon').className = 'bi ' + service.icon;

      var list = $('#serviceModalList');
      list.textContent = '';
      service.items.forEach(function (text) {
        var li = document.createElement('li');
        var icon = document.createElement('i');
        icon.className = 'bi bi-check-lg';
        icon.setAttribute('aria-hidden', 'true');
        li.appendChild(icon);
        li.appendChild(document.createTextNode(text));
        list.appendChild(li);
      });
    });

    $('#serviceQuoteBtn').addEventListener('click', function () {
      var select = $('#service');
      if (select && current) select.value = current.name;
      goToContact = true;
      bootstrap.Modal.getInstance(modal).hide();
    });

    // Wait until the popup has closed so the page can scroll again.
    modal.addEventListener('hidden.bs.modal', function () {
      if (!goToContact) return;
      goToContact = false;
      var contact = $('#contact');
      if (contact) contact.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      var nameField = $('#fullName');
      if (nameField) setTimeout(function () { nameField.focus({ preventScroll: true }); }, 600);
    });
  }

  /* ---------- 6. Pricing buttons ---------- */
  function initPlans() {
    $$('[data-plan]').forEach(function (button) {
      button.addEventListener('click', function () {
        var subject = $('#subject');
        var service = $('#service');
        if (subject) subject.value = button.getAttribute('data-plan') + ' plan enquiry';
        if (service && button.getAttribute('data-service')) service.value = button.getAttribute('data-service');
      });
    });
  }

  /* ---------- 7. Forms ---------- */
  function initContactForm() {
    var form = $('#contactForm');
    var status = $('#contactStatus');
    if (!form) return;

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      event.stopPropagation();
      form.classList.add('was-validated');

      if (!form.checkValidity()) {
        setStatus(status, '', null);
        return;
      }

      var button = form.querySelector('button[type="submit"]');

      function finish(success, message) {
        button.disabled = false;
        setStatus(status, message, success ? 'ok' : 'error');
        if (success) {
          form.reset();
          form.classList.remove('was-validated');
        }
      }

      button.disabled = true;
      setStatus(status, 'Sending...', null);

      if (DEMO_MODE) {
        finish(true, 'Thank you! Demo mode: no server was detected, so this message was not stored.');
        return;
      }

      fetch(form.getAttribute('action'), {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      })
        .then(function (response) {
          return response.json().then(function (data) {
            return { ok: response.ok && data.ok, data: data };
          });
        })
        .then(function (result) {
          if (result.ok) {
            finish(true, 'Thank you! Your message has been sent.');
          } else {
            finish(false, result.data.error || 'Something went wrong. Please try again.');
          }
        })
        .catch(function () {
          finish(false, 'Could not reach the server. Please email hello@nexaweb.com instead.');
        });
    });
  }

  function initNewsletter() {
    var form = $('#newsletterForm');
    var input = $('#newsletterEmail');
    var status = $('#newsletterStatus');
    if (!form || !input) return;

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      if (!input.checkValidity()) {
        input.classList.add('is-invalid');
        setStatus(status, 'Please enter a valid email address.', 'error');
        return;
      }

      input.classList.remove('is-invalid');
      form.reset();
      setStatus(status, 'Thanks for subscribing!', 'ok');
    });

    input.addEventListener('input', function () {
      input.classList.remove('is-invalid');
      setStatus(status, '', null);
    });
  }

  /* ---------- 8. Testimonial carousel ---------- */
  function initCarousel() {
    var el = $('#testimonialCarousel');
    if (!el || !window.bootstrap) return;
    new bootstrap.Carousel(el, {
      interval: 6500,
      ride: reduceMotion ? false : 'carousel',
      pause: 'hover',
      touch: true
    });
  }

  /* ---------- Start everything ---------- */
  initReveal();
  initRotator();
  initNavbar();
  initPortfolio();
  initServices();
  initPlans();
  initContactForm();
  initNewsletter();
  initCarousel();
})();
