/* Paradise Shitty – kleine Helfer für den OnePager. Hier muss im Alltag nichts geändert werden. */
(function () {
  // Menü auf dem Handy auf- und zuklappen
  var knopf = document.querySelector('.menue-knopf');
  var menue = document.getElementById('menue');
  if (knopf && menue) {
    knopf.addEventListener('click', function () {
      var offen = menue.classList.toggle('offen');
      knopf.setAttribute('aria-expanded', offen);
      knopf.setAttribute('aria-label', offen ? 'Menü schließen' : 'Menü öffnen');
    });
    menue.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { menue.classList.remove('offen'); knopf.setAttribute('aria-expanded', 'false'); }
    });
  }

  // Schatten unter der Kopfzeile, sobald gescrollt wird
  var kopf = document.querySelector('.kopf');
  function schatten() { if (kopf) kopf.classList.toggle('gescrollt', window.scrollY > 10); }
  window.addEventListener('scroll', schatten, { passive: true });
  schatten();

  // Inhalte beim Scrollen weich einblenden
  var teile = document.querySelectorAll('.einblenden');
  if ('IntersectionObserver' in window) {
    var beobachter = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('sichtbar'); beobachter.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    teile.forEach(function (t) { beobachter.observe(t); });

    // Aktuellen Bereich im Menü markieren
    var links = document.querySelectorAll('.menue a[href^="#"]');
    var bereiche = Array.prototype.map.call(links, function (a) { return document.querySelector(a.getAttribute('href')); });
    var markierer = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (a) { a.classList.toggle('aktiv', a.getAttribute('href') === '#' + e.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    bereiche.forEach(function (b) { if (b) markierer.observe(b); });
  } else {
    teile.forEach(function (t) { t.classList.add('sichtbar'); });
  }


  // Line-up: am Computer aufgeklappt, auf dem Handy eingeklappt
  if (window.matchMedia('(min-width: 821px)').matches) {
    document.querySelectorAll('details.lineup').forEach(function (d) { d.open = true; });
  }

  // Klick auf einen Line-up-Link: Line-up aufklappen
  function lineupOeffnen() {
    var ziel = location.hash && document.getElementById(location.hash.slice(1));
    if (ziel && ziel.tagName === 'DETAILS') ziel.open = true;
  }
  window.addEventListener('hashchange', lineupOeffnen);
  lineupOeffnen();

  // Bandcamp-Player erst nach Klick laden (Datenschutz)
  document.querySelectorAll('.reinhoeren').forEach(function (b) {
    b.addEventListener('click', function () {
      var band = b.closest('.band');
      if (band.querySelector('iframe')) return;
      var f = document.createElement('iframe');
      f.src = 'https://bandcamp.com/EmbeddedPlayer/album=' + band.dataset.album + '/size=large/bgcol=ffffff/linkcol=ff4f9a/tracklist=false/artwork=small/transparent=true/';
      f.title = 'Bandcamp-Player'; f.loading = 'lazy'; f.setAttribute('seamless', '');
      band.appendChild(f);
      b.remove();
    });
  });

  // Spotify erst nach Klick laden
  document.querySelectorAll('.spotify button').forEach(function (b) {
    b.addEventListener('click', function () {
      var box = b.closest('.spotify');
      box.innerHTML = '<iframe src="https://open.spotify.com/embed/playlist/' + box.dataset.playlist +
        '" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="Spotify-Playlist"></iframe>';
    });
  });

  // Kontaktformular über Web3Forms abschicken
  var form = document.getElementById('kontaktformular');
  if (form) {
    var status = form.querySelector('.status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var daten = Object.fromEntries(new FormData(form));
      if (!daten.access_key || daten.access_key.indexOf('HIER-') === 0) {
        status.textContent = 'Das Formular ist noch nicht freigeschaltet. Schreibt uns solange auf Instagram.';
        return;
      }
      if (daten.botcheck) return;
      status.textContent = 'Wird gesendet …';
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(daten)
      }).then(function (r) { return r.json(); }).then(function (antwort) {
        if (antwort.success) { status.textContent = 'Danke! Eure Nachricht ist angekommen. 🦩'; form.reset(); }
        else { status.textContent = 'Das hat leider nicht geklappt. Versucht es später nochmal oder schreibt uns auf Instagram.'; }
      }).catch(function () {
        status.textContent = 'Das hat leider nicht geklappt. Versucht es später nochmal oder schreibt uns auf Instagram.';
      });
    });
  }

  // E-Mail-Adresse im Impressum erst im Browser zusammensetzen (Schutz vor Spam-Robotern)
  document.querySelectorAll('[data-mail]').forEach(function (el) {
    var teile = el.getAttribute('data-mail').split('|');
    var adresse = teile[0] + '@' + teile[1];
    el.innerHTML = '<a href="mailto:' + adresse + '">' + adresse + '</a>';
  });
})();
