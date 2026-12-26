/* Dev & EditHub — site runtime (no dependencies) */
(function () {
  'use strict';

  var doc = document;
  var rootEl = doc.documentElement;
  var ROOT = rootEl.getAttribute('data-root') || '';
  var $ = function (sel, ctx) { return (ctx || doc).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); };

  /* ── Theme (squish switch) ───────────────────────────────────── */
  var themeBtn = $('#themeToggle');
  var themeThumb = themeBtn ? themeBtn.querySelector('.theme-switch__thumb') : null;
  var metaTheme = $('#metaThemeColor');
  var squishTimer;
  var pressX = 0;
  var pressTime = 0;
  var flick = 0;

  function currentTheme() { return rootEl.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }

  function now() {
    return (window.performance && performance.now) ? performance.now() : Date.now();
  }

  function syncTheme() {
    var light = currentTheme() === 'light';
    if (metaTheme) metaTheme.setAttribute('content', light ? '#ffffff' : '#161615');
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
      themeBtn.setAttribute('aria-checked', light ? 'true' : 'false');
    }
  }

  function thumbTravel() {
    var track = themeBtn ? themeBtn.querySelector('.theme-switch__track') : null;
    if (!track || !themeThumb) return 26;
    return Math.max(1, track.clientWidth - themeThumb.offsetWidth - 6);
  }

  function squishThumb(from, to, velocity) {
    if (!themeThumb) return;
    var dir = to > from ? 1 : -1;
    var boost = Math.min(1, velocity || 0);
    var mid = from + (to - from) * .45 + dir * (5 + boost * 9);
    themeThumb.style.setProperty('--from-x', from + 'px');
    themeThumb.style.setProperty('--mid-x', mid + 'px');
    themeThumb.style.setProperty('--to-x', to + 'px');
    themeThumb.style.setProperty('--stretch', (.12 + boost * .32).toFixed(3));
    themeThumb.style.setProperty('--squish', (.08 + boost * .12).toFixed(3));
    themeThumb.style.setProperty('--squash', (.12 + boost * .14).toFixed(3));
    themeThumb.style.setProperty('--stretch-origin', dir > 0 ? 'left center' : 'right center');
    themeThumb.style.setProperty('--edge-origin', dir > 0 ? 'right center' : 'left center');
    themeThumb.classList.remove('is-squishing');
    void themeThumb.offsetWidth;
    themeThumb.classList.add('is-squishing');
    window.clearTimeout(squishTimer);
    squishTimer = window.setTimeout(function () { themeThumb.classList.remove('is-squishing'); }, 560);
  }

  if (themeBtn) {
    themeBtn.addEventListener('pointerdown', function (e) {
      pressX = e.clientX;
      pressTime = now();
      flick = 0;
      try { themeBtn.setPointerCapture(e.pointerId); } catch (err) {}
    });
    themeBtn.addEventListener('pointerup', function (e) {
      var dt = Math.max(16, now() - pressTime);
      flick = Math.min(1.4, Math.abs(e.clientX - pressX) / dt);
    });
    themeBtn.addEventListener('click', function (e) {
      var light = currentTheme() === 'light';
      var travel = thumbTravel();
      var from = light ? travel : 0;
      var to = light ? 0 : travel;
      var next = light ? 'dark' : 'light';
      squishThumb(from, to, e.detail === 0 ? 0 : flick);
      flick = 0;
      rootEl.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (err) {}
      syncTheme();
      toast(next === 'light' ? '☀️ Light theme on' : '🌙 Dark theme on');
    });
  }
  syncTheme();

  /* ── Relay router ────────────────────────────────────────────── */
  $$('[data-relay-map]').forEach(function (map) {
    var paths = $$('.relay-path--pulse', map);
    var nodes = $$('.relay-node', map);
    function showRelay(key) {
      paths.forEach(function (path) {
        path.classList.toggle('is-live', path.getAttribute('data-path') === key);
      });
      nodes.forEach(function (node) {
        node.classList.toggle('is-active', node.getAttribute('data-relay') === key);
      });
    }
    function clearRelay() {
      paths.forEach(function (path) { path.classList.remove('is-live'); });
      nodes.forEach(function (node) { node.classList.remove('is-active'); });
    }
    nodes.forEach(function (node) {
      var key = node.getAttribute('data-relay');
      node.addEventListener('pointerenter', function () { showRelay(key); });
      node.addEventListener('focus', function () { showRelay(key); });
      node.addEventListener('pointerleave', clearRelay);
      node.addEventListener('blur', clearRelay);
    });
  });

  /* ── Toast ───────────────────────────────────────────────────── */
  var toastEl = $('#toast');
  var toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-show'); }, 2800);
  }
  window.devhubToast = toast;

  /* ── Scroll UI ───────────────────────────────────────────────── */
  var header = $('#siteHeader');
  var line = $('#scrollLine');
  var backTop = null;
  var ticking = false;

  function onFrame() {
    var y = window.scrollY || doc.documentElement.scrollTop;
    if (header) header.classList.toggle('is-scrolled', y > 8);
    if (line) {
      var h = doc.documentElement.scrollHeight - window.innerHeight;
      line.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + '%';
    }
    if (backTop) backTop.classList.toggle('is-show', y > 700);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onFrame); }
  }, { passive: true });

  /* Back to top is created only on long pages */
  if (doc.body.scrollHeight > 1800) {
    backTop = doc.createElement('button');
    backTop.type = 'button';
    backTop.className = 'back-top';
    backTop.setAttribute('aria-label', 'Back to top');
    backTop.innerHTML = '<svg aria-hidden="true"><use href="#i-arrow-up"/></svg>';
    backTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    doc.body.appendChild(backTop);
    onFrame();
  }

  /* ── Drawer ──────────────────────────────────────────────────── */
  var drawer = $('#drawer');
  var backdrop = $('#drawerBackdrop');
  var menuOpen = $('#menuOpen');
  var menuClose = $('#menuClose');
  var lastFocus = null;

  function setDrawer(open) {
    if (!drawer || !backdrop) return;
    if (open) lastFocus = doc.activeElement;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) drawer.removeAttribute('inert');
    else drawer.setAttribute('inert', '');
    if (menuOpen) menuOpen.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      backdrop.hidden = false;
      requestAnimationFrame(function () { backdrop.classList.add('is-open'); });
      doc.body.style.overflow = 'hidden';
      var first = $('a, button', drawer);
      if (first) setTimeout(function () { first.focus(); }, 80);
    } else {
      backdrop.classList.remove('is-open');
      setTimeout(function () { backdrop.hidden = true; }, 280);
      doc.body.style.overflow = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
  }
  if (menuOpen) menuOpen.addEventListener('click', function () { setDrawer(true); });
  if (menuClose) menuClose.addEventListener('click', function () { setDrawer(false); });
  if (backdrop) backdrop.addEventListener('click', function () { setDrawer(false); });
  $$('#drawer a').forEach(function (a) { a.addEventListener('click', function () { setDrawer(false); }); });

  /* ── Search ──────────────────────────────────────────────────── */
  var searchModal = $('#searchModal');
  var searchInput = $('#searchInput');
  var searchResults = $('#searchResults');
  var searchOpen = $('#searchOpen');
  var searchClose = $('#searchClose');
  var searchTab = $('#searchTab');
  var searchReturnFocus = null;
  var focusIndex = -1;
  var data = window.DEVHUB_SEARCH || [];

  var catIcon = { Roadmaps: 'i-map', Notes: 'i-book', Tutorials: 'i-file', Templates: 'i-layers', Home: 'i-home', Site: 'i-globe', About: 'i-users', Contact: 'i-mail' };

  function normalize(s) {
    return String(s || '').toLowerCase().replace(/[^\w\s+#.-]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function score(item, q, tokens) {
    var t = normalize(item.t), d = normalize(item.d), k = normalize(item.k), c = normalize(item.c);
    var s = 0;
    if (t === q) s += 20;
    if (t.indexOf(q) === 0) s += 10;
    else if (t.indexOf(q) > -1) s += 6;
    if (k.indexOf(q) > -1) s += 5;
    tokens.forEach(function (tok) {
      if (tok.length < 2) return;
      if (t.indexOf(tok) > -1) s += 4;
      if (k.indexOf(tok) > -1) s += 2.5;
      if (d.indexOf(tok) > -1) s += 1.5;
      if (c.indexOf(tok) > -1) s += 1;
    });
    return s;
  }

  function makeResult(item, href) {
    var a = doc.createElement('a');
    a.className = 'result';
    a.href = href;
    a.setAttribute('role', 'option');
    a.innerHTML = '<span class="result-icon"><svg aria-hidden="true"><use href="#' + (catIcon[item.c] || 'i-file') + '"/></svg></span>' +
      '<span style="min-width:0"><span class="result-title"></span><span class="result-desc"></span></span>' +
      '<span class="result-cat"></span>';
    $('.result-title', a).textContent = item.t;
    $('.result-desc', a).textContent = item.d;
    $('.result-cat', a).textContent = item.c || '';
    return a;
  }

  function renderResults(list) {
    if (!searchResults) return;
    searchResults.innerHTML = '';
    focusIndex = -1;
    if (!list.length) {
      searchResults.innerHTML = '<div class="search-empty">No matches. Try “Java”, “DSA”, “Python” or “DBMS”.</div>';
      return;
    }
    var frag = doc.createDocumentFragment();
    list.forEach(function (item) {
      var href = ROOT + item.u;
      frag.appendChild(makeResult(item, href));
    });
    searchResults.appendChild(frag);
  }

  function defaultResults() {
    var order = { Home: 0, Roadmaps: 1, Notes: 2, Tutorials: 3, Templates: 4, About: 5, Contact: 6, Site: 7 };
    return data.slice().sort(function (a, b) {
      return (order[a.c] == null ? 9 : order[a.c]) - (order[b.c] == null ? 9 : order[b.c]);
    }).slice(0, 7);
  }

  function runSearch() {
    var q = normalize(searchInput.value);
    if (q.length < 2) { renderResults(defaultResults()); return; }
    var tokens = q.split(' ');
    var scored = data.map(function (item) { return { item: item, s: score(item, q, tokens) }; })
      .filter(function (x) { return x.s > 0; })
      .sort(function (a, b) { return b.s - a.s; })
      .slice(0, 9)
      .map(function (x) { return x.item; });
    renderResults(scored);
  }

  function openSearch() {
    if (!searchModal) return;
    searchReturnFocus = doc.activeElement;
    searchModal.hidden = false;
    doc.body.style.overflow = 'hidden';
    searchInput.value = '';
    renderResults(defaultResults());
    setTimeout(function () { searchInput.focus(); }, 40);
    if (searchOpen) searchOpen.setAttribute('aria-expanded', 'true');
  }

  function closeSearch() {
    if (!searchModal || searchModal.hidden) return;
    searchModal.hidden = true;
    doc.body.style.overflow = '';
    if (searchOpen) searchOpen.setAttribute('aria-expanded', 'false');
    if (searchReturnFocus && searchReturnFocus.focus) searchReturnFocus.focus();
    searchReturnFocus = null;
  }

  if (searchOpen) searchOpen.addEventListener('click', openSearch);
  if (searchTab) searchTab.addEventListener('click', openSearch);
  if (searchClose) searchClose.addEventListener('click', closeSearch);
  if (searchModal) {
    searchModal.addEventListener('click', function (e) { if (e.target === searchModal) closeSearch(); });
  }
  if (searchInput) {
    searchInput.addEventListener('input', runSearch);
    searchInput.addEventListener('keydown', function (e) {
      var items = $$('.result', searchResults);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        focusIndex = Math.min(items.length - 1, focusIndex + 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        focusIndex = Math.max(0, focusIndex - 1);
      } else if (e.key === 'Enter') {
        if (focusIndex > -1 && items[focusIndex]) { e.preventDefault(); items[focusIndex].click(); }
        return;
      } else if (e.key === 'Escape') {
        closeSearch();
        return;
      } else {
        return;
      }
      items.forEach(function (el, i) { el.classList.toggle('is-focus', i === focusIndex); });
      if (items[focusIndex]) items[focusIndex].scrollIntoView({ block: 'nearest' });
    });
    /* Open the first result when the user presses Enter without arrowing. */
    searchInput.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      var items = $$('.result', searchResults);
      if (focusIndex === -1 && items.length) { e.preventDefault(); items[0].click(); }
    });
  }

  /* ── Reveal on scroll ────────────────────────────────────────── */
  var revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
    setTimeout(function () { revealEls.forEach(function (el) { el.classList.add('is-in'); }); }, 2500);
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ── Table of contents highlight ─────────────────────────────── */
  var tocLinks = $$('.toc a[href^="#"]');
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var targets = tocLinks.map(function (a) { return doc.getElementById(a.getAttribute('href').slice(1)); }).filter(Boolean);
    var tocObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        tocLinks.forEach(function (a) {
          a.classList.toggle('is-current', a.getAttribute('href') === '#' + en.target.id);
        });
      });
    }, { rootMargin: '-18% 0px -68% 0px' });
    targets.forEach(function (t) { tocObs.observe(t); });
  }

  /* ── Lightbox (dialogs, no library) ──────────────────────────── */
  var lightbox = null;
  $$('[data-lightbox]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!lightbox) {
        lightbox = doc.createElement('dialog');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = '<button class="lb-close" type="button" aria-label="Close image"><svg aria-hidden="true"><use href="#i-x"/></svg></button><img alt="">';
        doc.body.appendChild(lightbox);
        $('.lb-close', lightbox).addEventListener('click', function () { lightbox.close(); });
        lightbox.addEventListener('click', function (e) { if (e.target === lightbox) lightbox.close(); });
      }
      var img = $('img', lightbox);
      img.src = btn.getAttribute('data-lightbox');
      img.alt = btn.getAttribute('data-alt') || 'Project image';
      lightbox.showModal();
    });
  });

  /* ── Form validation ─────────────────────────────────────────── */
  var form = $('#contactForm');
  if (form) {
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    function fieldOf(input) { return input.closest('.field'); }
    function setInvalid(input, bad) {
      var f = fieldOf(input);
      if (f) f.classList.toggle('is-invalid', bad);
      input.setAttribute('aria-invalid', bad ? 'true' : 'false');
    }
    form.addEventListener('submit', function (e) {
      var name = $('#cfName'), email = $('#cfEmail'), msg = $('#cfMessage');
      var bad = false;
      if (!name || name.value.trim().length < 2) { if (name) setInvalid(name, true); bad = true; }
      if (!email || !emailRe.test(email.value.trim())) { if (email) setInvalid(email, true); bad = true; }
      if (!msg || msg.value.trim().length < 10) { if (msg) setInvalid(msg, true); bad = true; }
      if (bad) {
        e.preventDefault();
        var firstBad = $('.field.is-invalid input, .field.is-invalid textarea');
        if (firstBad) firstBad.focus();
        toast('Please check the highlighted fields.');
      }
    });
    ['cfName', 'cfEmail', 'cfMessage'].forEach(function (id) {
      var input = doc.getElementById(id);
      if (input) input.addEventListener('input', function () { if (input.value.trim()) setInvalid(input, false); });
    });
  }

  /* ── Assistant lazy loader ───────────────────────────────────── */
  var aiOpen = $('#aiOpen');
  var loading = false;

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      if (doc.querySelector('script[data-src="' + src + '"]')) return resolve();
      var s = doc.createElement('script');
      s.src = src;
      s.async = true;
      s.setAttribute('data-src', src);
      s.onload = resolve;
      s.onerror = function () { reject(new Error('Failed to load ' + src)); };
      doc.head.appendChild(s);
    });
  }

  function ensureAssistant() {
    if (window.DevHubAssistant) return Promise.resolve(window.DevHubAssistant);
    if (!loading) {
      loading = true;
      loadScript(ROOT + 'assets/js/assistant-data.js')
        .then(function () { return loadScript(ROOT + 'assets/js/assistant.js'); })
        .then(function () {
          if (window.DevHubAssistant && window.DevHubAssistant.init) window.DevHubAssistant.init();
        })
        .catch(function () {
          loading = false;
          toast('The assistant could not load. Please refresh and try again.');
        });
    }
    return new Promise(function (resolve) {
      var tries = 0;
      var t = setInterval(function () {
        tries++;
        if (window.DevHubAssistant) { clearInterval(t); resolve(window.DevHubAssistant); }
        else if (tries > 100) { clearInterval(t); resolve(null); }
      }, 30);
    });
  }

  if (aiOpen) {
    aiOpen.addEventListener('click', function () {
      ensureAssistant().then(function (ai) {
        if (ai && ai.toggle) ai.toggle();
      });
    });
  }

  /* ── Global keyboard shortcuts ───────────────────────────────── */
  doc.addEventListener('keydown', function (e) {
    var tag = (doc.activeElement && doc.activeElement.tagName) || '';
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(tag);
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
      e.preventDefault();
      openSearch();
      return;
    }
    if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      openSearch();
      return;
    }
    if (e.key === 'Escape') {
      if (drawer && drawer.classList.contains('is-open')) setDrawer(false);
      closeSearch();
    }
  });

  /* Focus containment for the drawer */
  if (drawer) {
    drawer.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab' || !drawer.classList.contains('is-open')) return;
      var f = $$('a[href], button:not([disabled])', drawer);
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* ── Download availability (friendly handling for missing files) ── */
  (function () {
    if (!window.fetch) return;
    var links = $$('a[download]');
    if (!links.length) return;

    links.forEach(function (link) {
      var url = link.href;
      if (!url || url.indexOf(location.origin) !== 0) return;

      var controller = 'AbortController' in window ? new AbortController() : null;
      var timer = setTimeout(function () { if (controller) controller.abort(); }, 4000);

      fetch(url, {
        method: 'HEAD',
        cache: 'no-store',
        credentials: 'same-origin',
        signal: controller ? controller.signal : undefined
      }).then(function (response) {
        // Only an explicit missing response disables a link. A blocked HEAD
        // request (405/501) or network error leaves the normal download intact.
        if (response.status === 404 || response.status === 410) {
          link.setAttribute('aria-disabled', 'true');
          link.addEventListener('click', function (event) {
            event.preventDefault();
            toast('Sorry, that file is temporarily unavailable. Please try again later.');
          });
        }
      }).catch(function () {
        /* Offline or host blocked the check — keep the link usable. */
      }).then(function () {
        clearTimeout(timer);
      });
    });
  })();

  /* -- Animator (ready-made animations) ---------------------------------
     EASY TO USE:
     - Add data-anim="fade-up" (or fade-in / pop / slide) to any element.
     - Optional: data-anim-delay="1" (1-4) for stagger.
     - The Animator shows it when it enters the screen.
     - Respects prefers-reduced-motion automatically.
  ---------------------------------------------------------------------- */
  (function () {
    var items = $$('[data-anim]');
    if (!items.length) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      items.forEach(function (el) { el.classList.add('is-animated'); });
      return;
    }
    var show = function (el) {
      var d = el.getAttribute('data-anim-delay');
      if (d) { el.style.transitionDelay = (Number(d) * 0.1) + 's'; }
      el.classList.add('is-animated');
    };
    if (!('IntersectionObserver' in window)) {
      items.forEach(show);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        show(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  })();
  /* Expose a couple of helpers for the assistant module */
  window.DevHub = {
    root: ROOT,
    toast: toast,
    openSearch: openSearch,
    data: data
  };
})();
