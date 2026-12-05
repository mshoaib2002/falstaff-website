/* Falstaff – algemene scripts */
(function () {
  'use strict';

  // ---- Navigatie: achtergrond bij scrollen + mobiel menu ----
  var nav = document.getElementById('nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('vast', window.scrollY > 40); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    var toggle = nav.querySelector('.menu-toggle');
    if (toggle) {
      toggle.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      nav.querySelectorAll('ul a').forEach(function (a) {
        a.addEventListener('click', function () {
          nav.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  // ---- Elementen laten verschijnen bij scrollen ----
  var items = document.querySelectorAll('.verschijn');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('zichtbaar'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('zichtbaar'); });
  }

  // ---- Gekozen taal onthouden (voor de startpagina) ----
  document.querySelectorAll('.talen a[data-taal]').forEach(function (a) {
    a.addEventListener('click', function () {
      try { localStorage.setItem('falstaff-taal', a.getAttribute('data-taal')); } catch (e) {}
    });
  });

  // ---- Jaartal in de footer ----
  document.querySelectorAll('.jaartal').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // ---- Reserveringswidget laden (alleen op reserveren.html) ----
  var kader = document.getElementById('reserveer-widget');
  var cfg = window.FALSTAFF_RESERVERING;
  if (kader && cfg) {
    var taal = (document.documentElement.lang || 'en').slice(0, 2);
    var knoptekst = kader.getAttribute('data-knoptekst') || 'Book a table';
    var code = (cfg.embedCode || '').trim()
      .replace(/\{\{taal\}\}/g, taal)
      .replace(/\{\{knoptekst\}\}/g, knoptekst);
    var url = (cfg.boekingsUrl || '').trim();

    if (code) {
      kader.innerHTML = '';
      kader.classList.add('met-widget');
      var tmp = document.createElement('div');
      tmp.innerHTML = code;
      // Scripts die via innerHTML binnenkomen worden niet uitgevoerd,
      // dus we maken ze opnieuw aan zodat de widget echt laadt.
      Array.prototype.slice.call(tmp.childNodes).forEach(function (node) {
        kader.appendChild(node);
      });
      kader.querySelectorAll('script').forEach(function (oud) {
        var nieuw = document.createElement('script');
        Array.prototype.slice.call(oud.attributes).forEach(function (at) { nieuw.setAttribute(at.name, at.value); });
        nieuw.text = oud.text;
        oud.parentNode.replaceChild(nieuw, oud);
      });
    } else if (url) {
      kader.innerHTML = '';
      var iframe = document.createElement('iframe');
      iframe.src = url;
      iframe.title = kader.getAttribute('data-titel') || 'Falstaff';
      iframe.loading = 'lazy';
      iframe.style.minHeight = (cfg.hoogte || 720) + 'px';
      kader.appendChild(iframe);
    }
    // Anders blijft de standaardmelding (bellen / mailen) staan.
  }
})();
