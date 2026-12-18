/*
 * Visitor analytics: Google Analytics 4 (GA4)
 * ------------------------------------------------------------------
 * HOW TO USE
 *   1. Go to https://analytics.google.com and create a property for
 *      https://prasadlab.org with a "Web" data stream.
 *   2. Copy the stream's Measurement ID (looks like G-XXXXXXXXXX).
 *   3. Paste it between the quotes on the GA_MEASUREMENT_ID line below,
 *      save, then commit and push. Tracking switches on at once.
 *
 * Leave the ID empty and this file does nothing at all: no requests
 * are made and nothing is shown on the page.
 *
 * WHAT YOU GET (in the Google Analytics dashboard)
 *   - Realtime: who is on the site right now, on a world map
 *   - Reports > User attributes > Demographic details: visitors by
 *     country, region and city (map view)
 *   - Pages visited, how people found the site, device and browser
 *   - Custom event "section_view": which sections (People, Research,
 *     Publications, ...) visitors actually scroll to
 *   - Automatic events: outbound link clicks (papers, LinkedIn) and
 *     file downloads (the flyer PDF)
 * Google Analytics reports aggregate location and behavior. It does not
 * reveal names, emails, or IP addresses of individual visitors.
 */
(function () {
  // 1) PASTE YOUR GA4 MEASUREMENT ID HERE, e.g. 'G-ABC123DEF4'
  var GA_MEASUREMENT_ID = 'G-5JK3PQ58SG';

  // Not set (or not a valid ID): stay completely switched off.
  if (!/^G-[A-Z0-9]{6,}$/i.test(GA_MEASUREMENT_ID)) return;

  // Load Google's tag and start a session.
  var tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_MEASUREMENT_ID);
  document.head.appendChild(tag);

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID);

  // This is a single-page site, so report which sections people reach.
  // A section counts once per visit, when it crosses the middle of the screen.
  if ('IntersectionObserver' in window) {
    var seen = {};
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !seen[entry.target.id]) {
          seen[entry.target.id] = true;
          gtag('event', 'section_view', { section_id: entry.target.id });
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
    document.querySelectorAll('main section[id]').forEach(function (section) {
      observer.observe(section);
    });
  }

  // Be transparent with visitors: say so in the footer while tracking is on.
  var footer = document.querySelector('.site-footer .container');
  if (footer) {
    var note = document.createElement('p');
    note.className = 'analytics-note';
    note.textContent = 'This site uses Google Analytics to count visits by country and city. No names or contact details are collected.';
    footer.appendChild(note);
  }
})();
