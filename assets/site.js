/* Broad Vision shared site behaviour - local demo, no backend required. */
(function () {
  'use strict';

  var STORAGE_KEY = 'bv_local_submissions';

  function ready(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  function storeSubmission(type, data) {
    var all = [];
    try {
      all = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch (e) {
      all = [];
    }
    all.push({ type: type, at: new Date().toISOString(), data: data });
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    } catch (e) {
      /* localStorage may be unavailable in some preview contexts */
    }
  }

  function showFormMessage(form, message) {
    var note = form.querySelector('[data-form-note]');
    if (!note) {
      note = document.createElement('p');
      note.setAttribute('data-form-note', '');
      note.className = 'form-note';
      form.appendChild(note);
    }
    note.textContent = message;
    note.hidden = false;
  }

  function configureWhatsApp() {
    var links = document.querySelectorAll('[data-whatsapp-link]');
    links.forEach(function (link) {
      var phone = (link.getAttribute('data-phone') || '6590000000').replace(/\D/g, '');
      var text = link.getAttribute('data-text') || 'Hello Broad Vision, I would like to know more.';
      link.href = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(text);
    });
  }

  function configureForms() {
    document.querySelectorAll('form[data-form]').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }

        var fd = new FormData(form);
        var data = {};
        fd.forEach(function (value, key) {
          var val = String(value).trim();
          if (Object.prototype.hasOwnProperty.call(data, key)) {
            if (!Array.isArray(data[key])) data[key] = [data[key]];
            data[key].push(val);
          } else {
            data[key] = val;
          }
        });
        delete data['_gotcha'];

        var type = form.getAttribute('data-form') || 'enquiry';
        storeSubmission(type, data);

        var label = {
          contact: 'Thanks for your message. We will be in touch soon.',
          signup: 'Your interest is registered. We will contact you about the next intake.',
          partner: 'Thank you for your interest in partnering. We will follow up shortly.',
          volunteer: 'Thank you for offering to serve. We will be in touch soon.',
          donation: 'Thank you for your interest in sponsoring a place.'
        }[type] || 'Thank you. Your details have been saved on this local demo.';

        showFormMessage(form, label);
        form.reset();

        var after = form.querySelector('[data-whatsapp-after]');
        if (after) after.hidden = false;
      });
    });
  }

  function configureNav() {
    document.querySelectorAll('[data-nav-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nav = document.querySelector(btn.getAttribute('data-nav-toggle'));
        if (!nav) return;
        var open = nav.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });

    document.querySelectorAll('[data-nav] a').forEach(function (link) {
      link.addEventListener('click', function () {
        var nav = link.closest('[data-nav]');
        if (nav) nav.classList.remove('is-open');
      });
    });
  }

  function configureModal() {
    var modal = document.getElementById('donate-modal');
    if (!modal) return;

    document.querySelectorAll('[data-donate]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        modal.hidden = false;
        modal.setAttribute('aria-hidden', 'false');
        var first = modal.querySelector('input, select, textarea, button');
        if (first) first.focus();
      });
    });

    modal.querySelectorAll('[data-close-modal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        modal.hidden = true;
        modal.setAttribute('aria-hidden', 'true');
      });
    });

    modal.addEventListener('click', function (e) {
      if (e.target === modal || e.target.hasAttribute('data-close-modal')) {
        modal.hidden = true;
        modal.setAttribute('aria-hidden', 'true');
      }
    });
  }

  function configureLightbox() {
    var box = document.getElementById('lightbox');
    if (!box) return;
    var img = box.querySelector('[data-lightbox-img]');
    var cap = box.querySelector('[data-lightbox-caption]');

    document.querySelectorAll('[data-gallery]').forEach(function (image) {
      image.addEventListener('click', function () {
        img.src = image.src;
        img.alt = image.alt || '';
        cap.textContent = image.getAttribute('data-caption') || image.alt || '';
        box.hidden = false;
        box.setAttribute('aria-hidden', 'false');
      });
    });

    box.querySelectorAll('[data-close-lightbox]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        box.hidden = true;
        box.setAttribute('aria-hidden', 'true');
        img.src = '';
      });
    });

    box.addEventListener('click', function (e) {
      if (e.target === box || e.target.hasAttribute('data-close-lightbox')) {
        box.hidden = true;
        box.setAttribute('aria-hidden', 'true');
        img.src = '';
      }
    });
  }

  function configureYear() {
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  ready(function () {
    configureYear();
    configureWhatsApp();
    configureNav();
    configureForms();
    configureModal();
    configureLightbox();
  });
})();
