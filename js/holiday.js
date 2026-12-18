/*
 * HOLIDAY THEME (temporary), 2026-27 season
 * ------------------------------------------------------------------
 * Adds a greeting strip (pinned with the top bar), a string of lights on
 * the top bar, and light snowfall. It only runs between START and END below, so it switches
 * itself off on Feb 1, 2027 even if nobody removes it.
 *
 * TO REMOVE: delete the two "HOLIDAY THEME" lines in index.html and,
 * if you like, css/holiday.css and this file.
 */
(function () {
  var START = new Date(2026, 11, 1); // Dec 1, 2026 (months are 0-based)
  var END = new Date(2027, 1, 1);    // Feb 1, 2027, so the last day is Jan 31
  var now = new Date();
  if (now < START || now >= END) return;

  document.documentElement.classList.add('holiday');

  // Greeting strip, placed inside the pinned top bar so it stays pinned with it
  var header = document.querySelector('.site-header');
  if (header) {
    var banner = document.createElement('div');
    banner.className = 'holiday-banner';
    banner.appendChild(document.createTextNode('\uD83C\uDF84 Happy Holidays from the Prasad Lab'));
    var more = document.createElement('span');
    more.className = 'holiday-banner__more'; // hidden on phones to keep the pinned bar slim
    more.textContent = ' \u2014 wishing you a joyful season and a wonderful 2027!';
    banner.appendChild(more);
    banner.appendChild(document.createTextNode(' \uD83C\uDF84'));
    header.appendChild(banner);
  }

  // Snowfall, skipped for visitors who ask for reduced motion
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var count = window.innerWidth < 720 ? 18 : 36;
  var layer = document.createElement('div');
  layer.className = 'holiday-snow';
  layer.setAttribute('aria-hidden', 'true');

  for (var i = 0; i < count; i++) {
    var flake = document.createElement('span');
    flake.className = 'holiday-flake';
    flake.textContent = '\u2744';
    flake.style.left = (Math.random() * 100) + '%';
    flake.style.fontSize = (10 + Math.random() * 14) + 'px';
    flake.style.opacity = (0.5 + Math.random() * 0.45).toFixed(2);
    flake.style.animationDuration = (9 + Math.random() * 11).toFixed(1) + 's';
    flake.style.animationDelay = (-Math.random() * 20).toFixed(1) + 's';
    flake.style.setProperty('--drift', Math.round(Math.random() * 80 - 40) + 'px');
    layer.appendChild(flake);
  }
  document.body.appendChild(layer);
})();
