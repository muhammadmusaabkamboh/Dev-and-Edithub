/* Dev & EditHub — local assistant engine
   Weighted intent matching + topic detection + glossary + comparisons +
   Roman Urdu understanding + site-search fallback. No network calls. */
(function () {
  'use strict';
  if (window.DevHubAssistant) return;

  var KB = window.DEVHUB_KB || { intents: [], comparisons: [], glossary: {}, topics: {}, suggestions: [] };
  var ROOT = (document.documentElement.getAttribute('data-root') || '');
  var STORE = 'devhub.assistant.history.v1';
  var initialized = false;
  var history = [];
  var last = null;
  var busy = false;
  var els = {};

  var WELCOME = 'Salam! 👋 I\'m the <strong>EditHub assistant</strong>. Ask me about roadmaps, notes, tutorials, projects, or hiring — in <strong>English or Roman Urdu</strong>.<br><br>Try “Java roadmap”, “free notes”, or “where should I start?”.';

  /* ── Utilities ───────────────────────────────────────────────── */
  function $(s, c) { return (c || document).querySelector(s); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function hasWord(text, word) {
    return new RegExp('(^|[^a-z0-9])' + escapeRe(word.toLowerCase()) + '([^a-z0-9]|$)', 'i').test(text);
  }
  function hasAny(text, words) {
    for (var i = 0; i < words.length; i++) if (hasWord(text, words[i])) return true;
    return false;
  }
  function normalize(s) {
    var t = ' ' + String(s || '').toLowerCase() + ' ';
    t = t.replace(/[\u2018\u2019]/g, "'").replace(/[^a-z0-9+#./\s%'-]/g, ' ');
    var subs = [
      [/\bjs\b/g, 'javascript'], [/\bpy\b/g, 'python'], [/\bweb\s*dev\b/g, 'web development'],
      [/\bfull\s*stack\b/g, 'fullstack'], [/\bdata\s*structures?\b/g, 'dsa'], [/\bds\s*algo\b/g, 'dsa'],
      [/\bdbms\b/g, 'database'], [/\bdb\b/g, 'database'], [/\boop\b/g, 'oop object oriented'],
      [/\bfront\s*end\b/g, 'frontend'], [/\bback\s*end\b/g, 'backend'], [/\bnode\s*js\b/g, 'nodejs'],
      [/\bsikho\b/g, 'learn'], [/\bseekh\b/g, 'learn'], [/\bsikhna\b/g, 'learn'], [/\bshikhar\b/g, 'learn']
    ];
    subs.forEach(function (p) { t = t.replace(p[0], p[1]); });
    return t.replace(/\s+/g, ' ').trim();
  }
  function isUrdu(text) {
    var words = KB.urduWords || [];
    for (var i = 0; i < words.length; i++) if (hasWord(text, words[i])) return true;
    return false;
  }
  function linkHref(u) { return ROOT + u; }
  function isFile(u) { return /\.(pdf|pptx?|zip)$/i.test(u); }

  /* ── Intent scoring ──────────────────────────────────────────── */
  function scoreIntent(intent, norm) {
    var score = 0, hits = 0;
    (intent.k || []).forEach(function (kw) {
      var k = kw.toLowerCase();
      if (hasWord(norm, k)) { score += k.indexOf(' ') > -1 ? 3.4 : 3; hits++; }
    });
    if (hits > 1) score += Math.min(2.2, (hits - 1) * 0.7);
    return score;
  }
  function bestIntent(norm) {
    var best = null, bestScore = 0;
    (KB.intents || []).forEach(function (intent) {
      var s = scoreIntent(intent, norm);
      if (s > bestScore) { bestScore = s; best = intent; }
    });
    return bestScore >= 2.6 ? { intent: best, score: bestScore } : null;
  }
  function intentById(id) {
    for (var i = 0; i < KB.intents.length; i++) if (KB.intents[i].id === id) return KB.intents[i];
    return null;
  }

  /* ── Topics ──────────────────────────────────────────────────── */
  function detectTopic(norm) {
    if (hasAny(norm, ['javascript', 'react', 'vue', 'nodejs'])) return 'javascript';
    if (hasWord(norm, 'java')) return 'java';
    if (hasWord(norm, 'python')) return 'python';
    if (hasAny(norm, ['dsa', 'leetcode', 'algorithm', 'algorithms', 'recursion'])) return 'dsa';
    if (hasAny(norm, ['sql', 'mysql', 'database', 'postgres', 'normalization'])) return 'sql';
    if (hasAny(norm, ['web development', 'web', 'website', 'html', 'css', 'frontend', 'fullstack'])) return 'web';
    if (hasAny(norm, ['php', 'laravel'])) return 'php';
    if (hasAny(norm, ['git', 'github'])) return 'git';
    if (hasAny(norm, ['oop', 'object oriented'])) return 'oop';
    if (hasWord(norm, 'ict')) return 'ict';
    return null;
  }
  var TOPIC_INTENT = { java: 'java', python: 'python', javascript: 'javascript', dsa: 'dsa', sql: 'sql', web: 'webdev', php: 'php', git: 'git', oop: 'java', ict: 'notes' };

  function topicMeta(topic) { return (KB.topics || {})[topic] || null; }

  function notesFor(topic) {
    var map = {
      java: {
        html: 'Free <strong>Java PDFs</strong>:<ul><li><strong>Programming Fundamentals</strong> — syntax, variables, loops, arrays, methods</li><li><strong>OOP in Java</strong> — classes, inheritance, polymorphism, interfaces, design patterns</li></ul>Both are direct downloads, no sign-up.',
        links: [{ t: 'Java fundamentals PDF', u: 'notes/PF.pdf' }, { t: 'OOP in Java PDF', u: 'notes/OOP.pdf' }, { t: 'Java roadmap', u: 'roadmaps/java.html' }],
        chips: ['Java roadmap', 'OOP explained', 'DSA notes']
      },
      oop: {
        html: '<strong>OOP in Java</strong> covers classes, objects, constructors, inheritance, polymorphism, encapsulation, abstraction, interfaces, and common design patterns. The PDF is a free download and pairs well with the Java roadmap.',
        links: [{ t: 'OOP in Java PDF', u: 'notes/OOP.pdf' }, { t: 'Java roadmap', u: 'roadmaps/java.html' }],
        chips: ['Java roadmap', 'What is polymorphism?', 'What is encapsulation?']
      },
      dsa: {
        html: '<strong>DSA notes</strong> cover arrays, linked lists, stacks, queues, trees, graphs, sorting, searching, and complexity analysis. Free PDF, plus a full roadmap that tells you what order to study.',
        links: [{ t: 'DSA notes PDF', u: 'notes/DSA.pdf' }, { t: 'DSA roadmap', u: 'roadmaps/dsa.html' }, { t: 'DSA beginner guide', u: 'tutorials/dsa-beginner-guide.html' }],
        chips: ['DSA roadmap', 'DSA for interviews', 'Big O explained']
      },
      web: {
        html: '<strong>Web Development Essentials</strong> is a free PDF covering HTML5, CSS3, and JavaScript fundamentals for responsive websites. Start here, then follow the web roadmap.',
        links: [{ t: 'Web development PDF', u: 'notes/WE.pdf' }, { t: 'Web roadmap', u: 'roadmaps/web-development.html' }, { t: 'HTML & CSS roadmap', u: 'roadmaps/html-css.html' }],
        chips: ['Web development', 'HTML & CSS roadmap', 'JavaScript roadmap']
      },
      sql: {
        html: 'There is no separate SQL PDF yet, but the <strong>SQL roadmap</strong> and the <strong>SQL basics tutorial</strong> cover queries, joins, keys, and normalization. The DBMS notes are marked “coming soon”.',
        links: [{ t: 'SQL roadmap', u: 'roadmaps/sql.html' }, { t: 'SQL basics tutorial', u: 'tutorials/sql-basics.html' }, { t: 'Notes hub', u: 'notes/index.html' }],
        chips: ['SQL roadmap', 'SQL basics', 'DBMS notes']
      },
      ict: {
        html: '<strong>Introduction to ICT</strong> is a free PDF covering computer systems, networks, the internet, and digital communication. It is a good companion for first-semester CS courses.',
        links: [{ t: 'ICT notes PDF', u: 'notes/ICT.pdf' }, { t: 'All notes', u: 'notes/index.html' }],
        chips: ['All notes', 'Past papers', 'Web development']
      }
    };
    return map[topic] || null;
  }

  /* ── Built-in answers ────────────────────────────────────────── */
  function roadmapHub(chips) {
    return {
      html: 'There are <strong>nine free roadmaps</strong> on the site: Java, Python, JavaScript, HTML &amp; CSS, full web development, DSA, SQL, PHP, and Git &amp; GitHub. Each one has phases, checklists, project ideas, and a realistic timeline. Pick the one that matches your goal — not the one that looks easiest.',
      links: [{ t: 'All roadmaps', u: 'roadmaps/index.html' }, { t: 'Web development', u: 'roadmaps/web-development.html' }, { t: 'Java', u: 'roadmaps/java.html' }, { t: 'Python', u: 'roadmaps/python.html' }],
      chips: chips || ['Where should I start?', 'Web development', 'Java roadmap', 'DSA roadmap'],
      topic: 'roadmaps'
    };
  }

  function topicRoadmap(topic) {
    var intent = intentById(TOPIC_INTENT[topic]);
    if (intent) {
      return { html: intent.a, links: intent.l, chips: intent.c, topic: topic };
    }
    return null;
  }

  /* ── Page search fallback ────────────────────────────────────── */
  function pageScore(item, q, tokens) {
    var t = String(item.t || '').toLowerCase();
    var d = String(item.d || '').toLowerCase();
    var k = String(item.k || '').toLowerCase();
    var c = String(item.c || '').toLowerCase();
    var s = 0;
    if (t.indexOf(q) > -1) s += 7;
    if (k.indexOf(q) > -1) s += 5;
    tokens.forEach(function (tok) {
      if (tok.length < 2) return;
      if (t.indexOf(tok) > -1) s += 3;
      if (k.indexOf(tok) > -1) s += 2.2;
      if (d.indexOf(tok) > -1) s += 1;
      if (c.indexOf(tok) > -1) s += 0.8;
    });
    return s;
  }

  function fallback(q, tokens) {
    var data = window.DEVHUB_SEARCH || [];
    var pages = data.map(function (p) { return { p: p, s: pageScore(p, q, tokens) }; })
      .filter(function (x) { return x.s > 0; })
      .sort(function (a, b) { return b.s - a.s; })
      .slice(0, 3)
      .map(function (x) { return x.p; });

    if (!pages.length) {
      return {
        html: 'I could not find that on the site. I can help with <strong>roadmaps, notes, tutorials, projects, and contact</strong>. Try a topic like “Java”, “Python”, “DSA”, “SQL”, or “web development”.',
        links: [{ t: 'All roadmaps', u: 'roadmaps/index.html' }, { t: 'Notes', u: 'notes/index.html' }, { t: 'Tutorials', u: 'tutorials/index.html' }],
        chips: KB.suggestions,
        topic: 'fallback'
      };
    }

    var items = pages.map(function (p) {
      return '<li><a href="' + esc(linkHref(p.u)) + '">' + esc(p.t) + '</a> — ' + esc(p.d) + '</li>';
    }).join('');
    return {
      html: 'I could not find a direct answer, but these pages are close:<ul>' + items + '</ul>If you meant a specific language or topic, type it directly (for example “Java notes” or “DSA roadmap”).',
      links: pages.map(function (p) { return { t: p.t, u: p.u }; }),
      chips: ['Where should I start?', 'Free notes', 'Templates', 'Contact'],
      topic: 'search'
    };
  }

  /* ── Glossary / comparison ───────────────────────────────────── */
  function findGlossary(norm) {
    var terms = Object.keys(KB.glossary || {}).sort(function (a, b) { return b.length - a.length; });
    for (var i = 0; i < terms.length; i++) {
      if (hasWord(norm, terms[i])) return { term: terms[i], data: KB.glossary[terms[i]] };
    }
    return null;
  }

  function findComparison(norm) {
    var compareWords = ['vs', 'versus', 'difference', 'compare', 'better', 'choose', 'which'];
    var comparing = hasAny(norm, compareWords) || /\bvs\b/.test(norm);
    if (!comparing) return null;
    for (var i = 0; i < KB.comparisons.length; i++) {
      var c = KB.comparisons[i], all = true;
      for (var j = 0; j < c.k.length; j++) {
        if (!hasWord(norm, c.k[j]) && !hasWord(norm, c.k[j] === 'frontend' ? 'front end' : c.k[j])) all = false;
      }
      if (all) return c;
    }
    return null;
  }

  /* ── Main response ───────────────────────────────────────────── */
  function respond(raw) {
    var query = String(raw || '').trim();
    var norm = normalize(query);
    var tokens = norm.split(' ').filter(Boolean);
    var urdu = isUrdu(norm);

    /* Arithmetic */
    var pct = query.match(/^(\d+(?:\.\d+)?)\s*%\s*of\s*(\d+(?:\.\d+)?)$/i);
    if (pct) {
      var val = (parseFloat(pct[1]) / 100) * parseFloat(pct[2]);
      return { html: '<strong>' + pct[1] + '% of ' + pct[2] + ' = ' + (Math.round(val * 1000) / 1000) + '</strong>', links: [], chips: KB.suggestions, topic: 'math' };
    }
    if (/^[\d\s.+\-*/%^()]+$/.test(query) && /[+\-*/%^]/.test(query)) {
      try {
        var expr = query.replace(/\^/g, '**');
        var result = Function('"use strict"; return (' + expr + ');')();
        if (typeof result === 'number' && isFinite(result)) {
          return { html: '<strong>' + esc(query) + ' = ' + (Math.round(result * 1000000) / 1000000) + '</strong>', links: [], chips: KB.suggestions, topic: 'math' };
        }
      } catch (e) {}
    }

    /* Continuation of the previous answer */
    if (last && hasAny(norm, ['more', 'aur', 'detail', 'details', 'explain more', 'tell me more', 'next', 'aage'])) {
      var extra = last.html;
      var more = {
        html: extra + '<p style="margin-top:.55rem">Want the next step? Open the full page below, or ask about a specific phase.</p>',
        links: last.links || [],
        chips: last.chips || KB.suggestions,
        topic: last.topic
      };
      return more;
    }

    /* Comparison (java vs python, frontend vs backend…) */
    var comp = findComparison(norm);
    if (comp) {
      return { html: comp.a, links: comp.l, chips: comp.c, topic: 'comparison' + (urdu ? '' : '') };
    }

    var topic = detectTopic(norm);
    var wantsNotes = hasAny(norm, ['note', 'notes', 'pdf', 'download', 'material', 'handwritten']);
    var wantsRoadmap = hasAny(norm, ['roadmap', 'road map', 'path', 'syllabus', 'plan', 'phases', 'phase', 'learning', 'learn', 'seekh', 'start']);
    var wantsDownload = hasAny(norm, ['download', 'link', 'free', 'chahiye', 'send']);

    /* Topic + notes/download → the exact PDFs */
    if (topic && (wantsNotes || (wantsDownload && hasAny(norm, ['pdf', 'notes', 'note'])))) {
      var n = notesFor(topic);
      if (n) return { html: n.html, links: n.links, chips: n.chips, topic: topic };
    }

    /* Topic + roadmap language → topic roadmap */
    if (topic && wantsRoadmap) {
      var tr = topicRoadmap(topic);
      if (tr) return tr;
    }

    /* ICT / OOP mentions */
    if (topic === 'ict') {
      var ict = notesFor('ict');
      return { html: ict.html, links: ict.links, chips: ict.chips, topic: 'ict' };
    }

    /* “What is X?” — glossary */
    var asksDefinition = /what is|what are|define|explain|meaning of|kya hai|kya hota|samjha|samjhao/.test(norm);
    var gloss = findGlossary(norm);
    if (gloss && (asksDefinition || (tokens.length <= 3 && !bestIntent(norm)))) {
      var g = gloss.data;
      return {
        html: '<strong>' + esc(gloss.term.replace(/\b\w/g, function (m) { return m.toUpperCase(); })) + '</strong><br>' + g.d,
        links: [{ t: 'Learn more', u: g.u }],
        chips: ['Where should I start?', 'Java roadmap', 'DSA roadmap', 'Free notes'],
        topic: 'glossary'
      };
    }

    /* Generic roadmap / learning-path request */
    if (!topic && hasAny(norm, ['roadmap', 'road map', 'learning path', 'syllabus', 'path', 'plan', 'learn programming', 'learn coding'])) {
      return roadmapHub();
    }

    /* Best weighted intent */
    var hit = bestIntent(norm);
    if (hit) {
      var intent = hit.intent;
      var html = intent.a;
      if (urdu && intent.ur) html += '<p style="margin-top:.55rem"><em>' + intent.ur + '</em></p>';
      return { html: html, links: intent.l || [], chips: intent.c || KB.suggestions, topic: intent.id };
    }

    /* Short focused query: try topic alone */
    if (topic) {
      var topicIntent = topicRoadmap(topic);
      if (topicIntent) {
        if (urdu) topicIntent.html += '<p style="margin-top:.55rem"><em>Neeche diye gaye link se pura roadmap khul jayega.</em></p>';
        return topicIntent;
      }
    }

    return fallback(norm, tokens);
  }

  /* ── DOM rendering ───────────────────────────────────────────── */
  function linkMarkup(l) {
    var file = isFile(l.u);
    return '<a href="' + esc(linkHref(l.u)) + '"' + (file ? ' target="_blank" rel="noopener"' : '') + '>' + esc(l.t) + '</a>';
  }

  function addUser(text) {
    var el = document.createElement('div');
    el.className = 'msg msg--user';
    el.textContent = text;
    els.log.appendChild(el);
    history.push({ role: 'user', text: text });
  }

  function addBot(res) {
    var el = document.createElement('div');
    el.className = 'msg msg--bot';
    el.innerHTML = res.html || '';
    var links = (res.links || []).filter(function (l) { return l && l.u; });
    if (links.length) {
      var src = document.createElement('div');
      src.className = 'msg-sources';
      links.slice(0, 4).forEach(function (l) {
        var a = document.createElement('a');
        a.href = linkHref(l.u);
        a.innerHTML = '<svg aria-hidden="true"><use href="#i-arrow-right"/></svg>';
        a.appendChild(document.createTextNode(l.t));
        if (isFile(l.u)) { a.target = '_blank'; a.rel = 'noopener'; }
        src.appendChild(a);
      });
      el.appendChild(src);
    }
    els.log.appendChild(el);
    history.push({ role: 'bot', html: res.html || '', links: links, chips: res.chips || [], topic: res.topic || '' });
    last = { html: res.html || '', links: links, chips: res.chips || KB.suggestions, topic: res.topic || '' };
    renderChips(res.chips && res.chips.length ? res.chips : KB.suggestions);
    scrollBottom();
    trimHistory();
  }

  function renderChips(chips) {
    if (!els.chips) return;
    els.chips.innerHTML = '';
    (chips || KB.suggestions).slice(0, 6).forEach(function (label) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'ai-chip';
      b.textContent = label;
      b.addEventListener('click', function () { send(label); });
      els.chips.appendChild(b);
    });
  }

  function showTyping() {
    var el = document.createElement('div');
    el.className = 'msg msg--bot typing';
    el.id = 'aiTyping';
    el.innerHTML = '<i></i><i></i><i></i>';
    els.log.appendChild(el);
    scrollBottom();
    return el;
  }

  function scrollBottom() {
    if (!els.log) return;
    els.log.scrollTop = els.log.scrollHeight;
  }

  function trimHistory() {
    if (history.length > 30) history = history.slice(history.length - 30);
    try { sessionStorage.setItem(STORE, JSON.stringify(history)); } catch (e) {}
  }

  function save() { trimHistory(); }

  function renderHistory() {
    els.log.innerHTML = '';
    if (!history.length) {
      addBot({ html: WELCOME, links: [{ t: 'All roadmaps', u: 'roadmaps/index.html' }, { t: 'Free notes', u: 'notes/index.html' }], chips: KB.suggestions, topic: 'welcome' });
      return;
    }
    history.forEach(function (m) {
      if (m.role === 'user') {
        var u = document.createElement('div');
        u.className = 'msg msg--user';
        u.textContent = m.text || '';
        els.log.appendChild(u);
      } else {
        addBot({ html: m.html || '', links: m.links || [], chips: m.chips || [], topic: m.topic || '' });
      }
    });
    scrollBottom();
  }

  function setBadge(show) {
    var badge = document.getElementById('aiBadge');
    var btn = document.getElementById('aiOpen');
    if (badge) badge.textContent = '1';
    if (btn) btn.classList.toggle('has-news', !!show);
  }

  /* ── Send ────────────────────────────────────────────────────── */
  function send(text) {
    text = String(text || '').trim();
    if (!text || busy) return;
    busy = true;
    if (els.input) els.input.value = '';
    addUser(text);
    scrollBottom();
    save();
    var delay = 380 + Math.min(700, text.length * 12);
    var typing = showTyping();
    setTimeout(function () {
      if (typing && typing.parentNode) typing.parentNode.removeChild(typing);
      var res = respond(text);
      addBot(res);
      busy = false;
      if (els.panel.hidden) setBadge(true);
      if (els.input && !els.panel.hidden) els.input.focus();
    }, delay);
  }

  /* ── Open / close ────────────────────────────────────────────── */
  function isMobile() { return window.matchMedia('(max-width: 620px)').matches; }

  function open() {
    if (!els.panel) return;
    els.panel.hidden = false;
    if (els.openBtn) els.openBtn.setAttribute('aria-expanded', 'true');
    setBadge(false);
    if (isMobile()) document.body.style.overflow = 'hidden';
    scrollBottom();
    if (!isMobile() && els.input) setTimeout(function () { els.input.focus(); }, 120);
  }
  function close() {
    if (!els.panel) return;
    els.panel.hidden = true;
    if (els.openBtn) els.openBtn.setAttribute('aria-expanded', 'false');
    if (document.body.style.overflow === 'hidden') document.body.style.overflow = '';
    if (els.openBtn && els.openBtn.focus) els.openBtn.focus();
  }
  function toggle() {
    if (!els.panel) return;
    if (els.panel.hidden) open(); else close();
  }

  function reset() {
    history = [];
    last = null;
    busy = false;
    try { sessionStorage.removeItem(STORE); } catch (e) {}
    renderHistory();
    if (els.input) els.input.focus();
  }

  /* ── Init ────────────────────────────────────────────────────── */
  function init() {
    if (initialized) return;
    initialized = true;
    els.panel = document.getElementById('aiPanel');
    els.log = document.getElementById('aiLog');
    els.chips = document.getElementById('aiChips');
    els.form = document.getElementById('aiForm');
    els.input = document.getElementById('aiInput');
    els.openBtn = document.getElementById('aiOpen');
    els.badge = document.getElementById('aiBadge');
    if (!els.panel || !els.log) return;

    try {
      var saved = sessionStorage.getItem(STORE);
      if (saved) history = JSON.parse(saved) || [];
    } catch (e) { history = []; }

    renderHistory();

    if (els.form) {
      els.form.addEventListener('submit', function (e) {
        e.preventDefault();
        send(els.input ? els.input.value : '');
      });
    }

    var closeBtn = document.getElementById('aiClose');
    var resetBtn = document.getElementById('aiReset');
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (resetBtn) resetBtn.addEventListener('click', reset);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && els.panel && !els.panel.hidden) close();
    });

    window.DevHubAssistant.close = close;
  }

  window.DevHubAssistant = { init: init, toggle: toggle, close: close, reset: reset, send: send };
})();
