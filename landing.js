(function () {
  'use strict';

  var root = document.documentElement;
  var storageKey = 'vivian-theme';
  var toggleBtn = document.getElementById('theme-toggle');
  var toggleLabel = toggleBtn && toggleBtn.querySelector('[data-theme-label]');
  var colorMedia = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function getSavedTheme() {
    try {
      return localStorage.getItem(storageKey);
    } catch (e) {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(storageKey, theme);
    } catch (e) {}
  }

  function preferredTheme() {
    var saved = getSavedTheme();
    if (saved === 'light' || saved === 'dark') return saved;
    return colorMedia && colorMedia.matches ? 'dark' : 'light';
  }

  function applyTheme(theme, persist) {
    var mode = theme === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-theme', mode);
    root.style.colorScheme = mode;
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', mode === 'dark' ? '#0d1117' : '#f8f9fa');
    }
    if (toggleBtn) {
      var isDark = mode === 'dark';
      toggleBtn.setAttribute('aria-pressed', String(isDark));
      toggleBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      if (toggleLabel) toggleLabel.textContent = isDark ? 'Light' : 'Dark';
    }
    if (persist) saveTheme(mode);
  }

  applyTheme(preferredTheme(), false);

  if (colorMedia) {
    var onSystemChange = function (event) {
      var saved = getSavedTheme();
      if (saved !== 'light' && saved !== 'dark') {
        applyTheme(event.matches ? 'dark' : 'light', false);
      }
    };
    if (colorMedia.addEventListener) colorMedia.addEventListener('change', onSystemChange);
    else if (colorMedia.addListener) colorMedia.addListener(onSystemChange);
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
    });
  }

  // Mobile navigation drawer
  var navToggle = document.getElementById('nav-toggle');
  var siteNav = document.getElementById('site-nav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      var open = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    siteNav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A' && siteNav.classList.contains('is-open')) {
        siteNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Interactive 20-project ledger filtering & search
  var filterBar = document.getElementById('project-filters');
  var ledger = document.getElementById('project-ledger');
  var searchInput = document.getElementById('project-search');
  var status = document.getElementById('filter-status');

  if (ledger) {
    var activeCategory = 'all';
    var pills = filterBar ? Array.prototype.slice.call(filterBar.querySelectorAll('.filter-pill')) : [];
    var rows = Array.prototype.slice.call(ledger.querySelectorAll('.ledger-row'));

    function applyFilter() {
      var query = searchInput ? searchInput.value.trim().toLowerCase() : '';
      var visible = 0;
      rows.forEach(function (row) {
        var cat = row.getAttribute('data-category') || '';
        var text = (row.textContent || '').toLowerCase();
        var catMatch = activeCategory === 'all' || cat === activeCategory;
        var queryMatch = !query || text.indexOf(query) !== -1;
        var show = catMatch && queryMatch;
        row.hidden = !show;
        if (show) visible += 1;
      });
      pills.forEach(function (pill) {
        pill.setAttribute('aria-pressed', String(pill.getAttribute('data-filter') === activeCategory));
      });
      if (status) {
        status.textContent = visible + (visible === 1 ? ' project shown' : ' projects shown');
      }
    }

    if (filterBar) {
      filterBar.addEventListener('click', function (event) {
        var btn = event.target.closest('.filter-pill');
        if (!btn) return;
        activeCategory = btn.getAttribute('data-filter') || 'all';
        applyFilter();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', applyFilter);
    }

    applyFilter();
  }
})();
