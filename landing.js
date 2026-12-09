(function () {
  'use strict';

  var root = document.documentElement;
  var colorMedia = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  try {
    localStorage.removeItem('vivian-theme');
  } catch (e) {}

  function syncDeviceTheme() {
    var mode = colorMedia && colorMedia.matches ? 'dark' : 'light';
    root.setAttribute('data-theme', mode);
    root.style.colorScheme = mode;
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', mode === 'dark' ? '#0d1117' : '#f8f9fa');
    }
  }

  syncDeviceTheme();

  if (colorMedia) {
    if (colorMedia.addEventListener) colorMedia.addEventListener('change', syncDeviceTheme);
    else if (colorMedia.addListener) colorMedia.addListener(syncDeviceTheme);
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

  // Top-tab animated pop-up for Projects
  if (siteNav) {
    var projectsLink = Array.prototype.slice.call(siteNav.querySelectorAll('a')).find(function (a) {
      return (a.getAttribute('href') || '').indexOf('projects.html') !== -1;
    });
    if (projectsLink && !projectsLink.parentElement.classList.contains('nav-dropdown-wrap')) {
      var wrap = document.createElement('div');
      wrap.className = 'nav-dropdown-wrap';
      projectsLink.parentNode.insertBefore(wrap, projectsLink);
      wrap.appendChild(projectsLink);

      var popup = document.createElement('div');
      popup.className = 'nav-popup';
      popup.setAttribute('role', 'region');
      popup.setAttribute('aria-label', 'Quick project navigation');
      popup.innerHTML =
        '<p class="nav-popup__title">Quick jump · 20 projects</p>' +
        '<div class="nav-popup__list">' +
        '<a href="projects.html"><span>All 20 projects</span><span class="tabular">20</span></a>' +
        '<a href="projects/netcare-ppc-cointegration-garch.html"><span>Netcare + PPC GARCH</span><span>Econometrics</span></a>' +
        '<a href="projects/hotelling-t2.html"><span>Hotelling’s T²</span><span>Honours</span></a>' +
        '<a href="projects/bloemfontein-schools.html"><span>Bloemfontein Schools</span><span>Spatial</span></a>' +
        '<a href="projects/tutoring-platform.html"><span>Tutoring Platform</span><span>Software</span></a>' +
        '</div>';
      wrap.appendChild(popup);
    }
  }

  // Animated Search Pop-up Modal
  var searchTrigger = document.getElementById('search-trigger');
  if (searchTrigger) {
    var modal = document.createElement('div');
    modal.className = 'search-modal';
    modal.id = 'search-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Search portfolio');
    modal.innerHTML =
      '<div class="search-modal__backdrop" data-search-close></div>' +
      '<div class="search-modal__panel">' +
      '<div class="search-modal__top">' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg>' +
      '<input class="search-modal__input" id="search-modal-input" type="search" placeholder="Search all 20 projects, tools, or pages..." autocomplete="off" aria-label="Search projects and pages"/>' +
      '<button class="search-modal__close" type="button" data-search-close aria-label="Close search">&times;</button>' +
      '</div>' +
      '<div class="search-modal__results" id="search-modal-results"></div>' +
      '</div>';
    document.body.appendChild(modal);

    var modalInput = document.getElementById('search-modal-input');
    var modalResults = document.getElementById('search-modal-results');
    var projects = window.VIVIAN_PROJECTS || [];

    function renderSearchResults(q) {
      var query = (q || '').trim().toLowerCase();
      var matches = projects.filter(function (p) {
        if (!query) return true;
        return (
          p.title.toLowerCase().indexOf(query) !== -1 ||
          p.discipline.toLowerCase().indexOf(query) !== -1 ||
          p.stack.toLowerCase().indexOf(query) !== -1 ||
          p.summary.toLowerCase().indexOf(query) !== -1
        );
      });
      modalResults.innerHTML = '';
      if (!matches.length) {
        var empty = document.createElement('p');
        empty.className = 'mono-label';
        empty.style.padding = '16px 12px';
        empty.textContent = 'No matching projects found.';
        modalResults.appendChild(empty);
        return;
      }
      matches.forEach(function (p) {
        var a = document.createElement('a');
        a.className = 'search-modal__item';
        a.href = 'projects/' + p.slug;
        a.innerHTML = '<div><strong>' + p.title + '</strong><small>' + p.stack + '</small></div><small>' + p.discipline + '</small>';
        modalResults.appendChild(a);
      });
    }

    function openSearch() {
      renderSearchResults(modalInput.value);
      modal.classList.add('is-open');
      setTimeout(function () {
        modalInput.focus();
      }, 40);
    }

    function closeSearch() {
      modal.classList.remove('is-open');
      searchTrigger.focus();
    }

    searchTrigger.addEventListener('click', openSearch);
    modal.addEventListener('click', function (e) {
      if (e.target.hasAttribute('data-search-close')) closeSearch();
    });
    modalInput.addEventListener('input', function () {
      renderSearchResults(modalInput.value);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeSearch();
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
