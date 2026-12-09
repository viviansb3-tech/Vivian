(function () {
  'use strict';

  var root = document.documentElement;
  var storageKey = 'vivian-theme';
  var toggleBtn = document.getElementById('theme-toggle') || document.getElementById('project-theme-toggle');
  var label = toggleBtn && toggleBtn.querySelector('[data-theme-label]');
  var colorMedia = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function getSaved() {
    try {
      return localStorage.getItem(storageKey);
    } catch (e) {
      return null;
    }
  }

  function save(v) {
    try {
      localStorage.setItem(storageKey, v);
    } catch (e) {}
  }

  function preferredTheme() {
    var saved = getSaved();
    if (saved === 'light' || saved === 'dark') return saved;
    return colorMedia && colorMedia.matches ? 'dark' : 'light';
  }

  function apply(theme, persist) {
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
      if (label) label.textContent = isDark ? 'Light' : 'Dark';
    }
    if (persist) save(mode);
  }

  apply(preferredTheme(), false);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      apply(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
    });
  }

  var navToggle = document.getElementById('nav-toggle');
  var siteNav = document.getElementById('site-nav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      var open = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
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

    // 1. Project Links & Sequence Strip at top of main content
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

    // 2. Previous / Next navigation + Complete 20-Project Directory at bottom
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
