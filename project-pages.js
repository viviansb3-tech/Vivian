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

  var navToggle = document.getElementById('nav-toggle');
  var siteNav = document.getElementById('site-nav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      var open = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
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
        '<a href="../projects.html"><span>All 20 projects</span><span class="tabular">20</span></a>' +
        '<a href="netcare-ppc-cointegration-garch.html"><span>Netcare + PPC GARCH</span><span>Econometrics</span></a>' +
        '<a href="hotelling-t2.html"><span>Hotelling’s T²</span><span>Honours</span></a>' +
        '<a href="bloemfontein-schools.html"><span>Bloemfontein Schools</span><span>Spatial</span></a>' +
        '<a href="tutoring-platform.html"><span>Tutoring Platform</span><span>Software</span></a>' +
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
    var allProjects = window.VIVIAN_PROJECTS || [];

    function renderSearchResults(q) {
      var query = (q || '').trim().toLowerCase();
      var matches = allProjects.filter(function (p) {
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
        a.href = p.slug;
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

  function currentFile() {
    var path = (location.pathname || '').split('/').filter(Boolean).pop() || '';
    try {
      return decodeURIComponent(path);
    } catch (e) {
      return path;
    }
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function link(href, className, text, external) {
    var a = el('a', className, text);
    a.href = href;
    if (external) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    return a;
  }

  function installProjectExperience() {
    var projects = window.VIVIAN_PROJECTS || [];
    if (!projects.length) return;

    var file = currentFile();
    var index = projects.findIndex(function (p) {
      return p.slug === file;
    });
    if (index < 0) return;

    var current = projects[index];
    var prev = projects[index - 1] || null;
    var next = projects[index + 1] || null;

    var main = document.querySelector('main');
    if (!main) return;

    var shell = main.querySelector('.archive-shell') || main;
    if (shell && !shell.querySelector('.project-links-strip')) {
      var strip = el('section', 'project-links-strip');
      strip.setAttribute('aria-label', 'Project links and navigation');

      var meta = el('div', 'project-links-strip__meta');
      meta.appendChild(el('span', 'mono-label', 'Project ' + (index + 1) + ' of ' + projects.length + ' · ' + current.discipline));
      meta.appendChild(el('span', 'project-links-strip__stack', current.stack));
      strip.appendChild(meta);

      var actions = el('div', 'project-links-strip__actions');
      actions.appendChild(link(current.slug, 'ledger-btn ledger-btn--primary', 'Project link'));
      if (current.repoUrl) {
        actions.appendChild(link(current.repoUrl, 'ledger-btn', 'GitHub repository', true));
      } else {
        actions.appendChild(link('https://github.com/viviansb3-tech', 'ledger-btn', 'GitHub profile', true));
      }
      if (current.explorerHash) {
        actions.appendChild(link('../' + current.explorerHash, 'ledger-btn', 'Research explorer'));
      }
      actions.appendChild(link('../projects.html', 'ledger-btn', 'All 20 projects'));
      strip.appendChild(actions);

      var title = shell.querySelector('h1');
      if (title && title.nextSibling) {
        shell.insertBefore(strip, title.nextSibling);
      } else {
        shell.prepend(strip);
      }
    }

    var container = document.createElement('div');
    container.className = 'container';

    var seq = el('nav', 'project-sequence');
    seq.setAttribute('aria-label', 'Adjacent projects');
    if (prev) {
      var prevA = link(prev.slug, 'project-seq-card', null);
      prevA.appendChild(el('span', 'mono-label', 'Previous project'));
      prevA.appendChild(el('strong', '', prev.title));
      seq.appendChild(prevA);
    } else {
      var backAll = link('../projects.html', 'project-seq-card', null);
      backAll.appendChild(el('span', 'mono-label', 'Directory'));
      backAll.appendChild(el('strong', '', 'All 20 projects'));
      seq.appendChild(backAll);
    }
    if (next) {
      var nextA = link(next.slug, 'project-seq-card project-seq-card--next', null);
      nextA.appendChild(el('span', 'mono-label', 'Next project'));
      nextA.appendChild(el('strong', '', next.title));
      seq.appendChild(nextA);
    } else {
      var homeA = link('../index.html#projects-index', 'project-seq-card project-seq-card--next', null);
      homeA.appendChild(el('span', 'mono-label', 'Portfolio home'));
      homeA.appendChild(el('strong', '', 'Return to index'));
      seq.appendChild(homeA);
    }
    container.appendChild(seq);

    var band = el('section', 'all-projects-band');
    band.setAttribute('aria-label', 'All 20 portfolio projects');
    var head = el('div', 'all-projects-band__head');
    head.appendChild(el('h2', '', 'All 20 projects'));
    head.appendChild(link('../projects.html', 'spotlight-link', 'Filter & search directory'));
    band.appendChild(head);

    var grid = el('div', 'all-projects-grid');
    projects.forEach(function (proj, i) {
      var item = link(proj.slug, 'all-projects-link', null);
      if (proj.slug === current.slug) {
        item.setAttribute('aria-current', 'page');
      }
      var num = el('span', 'tabular', String(i + 1).padStart(2, '0'));
      var name = el('strong', '', proj.title);
      item.appendChild(name);
      item.appendChild(num);
      grid.appendChild(item);
    });
    band.appendChild(grid);
    container.appendChild(band);

    var existingEnd = document.querySelector('.project-page-end');
    if (existingEnd) {
      existingEnd.replaceWith(container);
    } else {
      document.body.appendChild(container);
    }
  }

  installProjectExperience();
})();
