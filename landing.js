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
      themeMeta.setAttribute('content', mode === 'dark' ? '#181b17' : '#f5f3ed');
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

  var filterBar = document.getElementById('project-filters');
  var grid = document.getElementById('project-grid');
  var status = document.getElementById('filter-status');

  if (filterBar && grid) {
    var pills = Array.prototype.slice.call(filterBar.querySelectorAll('.filter-pill'));
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.project-card'));

    function applyFilter(category) {
      var visible = 0;
      cards.forEach(function (card) {
        var match = category === 'all' || card.getAttribute('data-category') === category;
        card.hidden = !match;
        if (match) visible += 1;
      });
      pills.forEach(function (pill) {
        pill.setAttribute('aria-pressed', String(pill.getAttribute('data-filter') === category));
      });
      if (status) {
        status.textContent = visible + (visible === 1 ? ' project shown' : ' projects shown');
      }
    }

    filterBar.addEventListener('click', function (event) {
      var btn = event.target.closest('.filter-pill');
      if (!btn) return;
      applyFilter(btn.getAttribute('data-filter') || 'all');
    });
  }
})();
