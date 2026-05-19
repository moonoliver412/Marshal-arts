/* ============================================================
   Kaizen Martial Arts Academy — pages.js
   Page renderer. Reads <body data-page="..."> and builds listing
   grids + hydrates detail pages from data.js / techniques.js.
   Runs as a deferred script — the DOM is parsed, and this runs
   before main.js so injected nodes get reveal/image handling.
   ============================================================ */
(function () {
  'use strict';

  var DATA = window.KAIZEN_DATA;
  var TECH = window.KZ;
  var $ = function (s, c) { return (c || document).querySelector(s); };

  /* ---------- helpers ---------- */
  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function param(name) {
    var m = new RegExp('[?&]' + name + '=([^&]*)').exec(window.location.search);
    return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : '';
  }
  function tagPills(tags) {
    return tags.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('');
  }
  function img(src, alt, seed, w, h, cls) {
    return '<img class="' + (cls || '') + '" alt="' + esc(alt) + '" loading="lazy" ' +
      'data-seed="' + esc(seed) + '" data-w="' + w + '" data-h="' + h + '" ' +
      'src="' + esc(src) + '" />';
  }

  /* ---------- discipline card (reuses .prog-card) ---------- */
  function disciplineCard(d) {
    return '<a class="prog-card reveal" href="discipline.html?d=' + esc(d.slug) + '">' +
      '<div class="media">' +
        img(d.image, d.name + ' training at Kaizen', d.seed, 900, 600) +
        '<span class="stat-pill">' + esc(d.stat) + '</span>' +
      '</div>' +
      '<div class="prog-body">' +
        '<div class="tags">' + tagPills(d.tags) + '</div>' +
        '<h3 class="prog-title">' + esc(d.name) + '</h3>' +
        '<p class="prog-desc">' + esc(d.tagline) + '</p>' +
        '<span class="arrow-circle" aria-hidden="true">→</span>' +
      '</div>' +
    '</a>';
  }

  /* ---------- technique tile ---------- */
  function techniqueTile(t) {
    return '<a class="tech-tile reveal" href="technique.html?t=' + esc(t.id) + '">' +
      '<div class="tech-tile-stage">' +
        '<span class="tech-tile-jp" aria-hidden="true">' + esc(t.japaneseScript) + '</span>' +
        TECH.staticSVG(t) +
      '</div>' +
      '<div class="tech-tile-body">' +
        '<div>' +
          '<h3 class="tech-tile-name">' + esc(t.name) + '</h3>' +
          '<p class="tech-tile-tr">' + esc(t.translation) + '</p>' +
        '</div>' +
        '<p class="tech-tile-desc">' + esc(t.summary) + '</p>' +
        '<div class="tech-tile-foot">' +
          '<span class="badge">' + esc(t.difficulty) + '</span>' +
          '<span class="tech-tile-link">Breakdown →</span>' +
        '</div>' +
      '</div>' +
    '</a>';
  }

  /* ============================================================
     home — mount the technique showcase
     ============================================================ */
  function renderHome() {
    var root = $('#showcase');
    if (root && TECH) TECH.mountShowcase(root, ['gyaku-zuki', 'mae-geri', 'zenkutsu-dachi']);
  }

  /* ============================================================
     disciplines — listing grid
     ============================================================ */
  function renderDisciplines() {
    var grid = $('#disc-cards');
    if (!grid) return;
    grid.innerHTML = DATA.disciplines.map(disciplineCard).join('');
  }

  /* ============================================================
     discipline — detail page, hydrated from ?d=slug
     ============================================================ */
  function renderDiscipline() {
    var d = DATA.discipline(param('d'));
    var page = $('#disc-page');
    if (!d) {
      if (page) page.innerHTML = notFound('That discipline', 'disciplines.html', 'All disciplines');
      return;
    }
    document.title = d.name + ' — Kaizen Martial Arts Academy';
    set('#disc-crumb', d.name);
    set('#disc-eyebrow', d.eyebrow);
    set('#disc-title', d.name);
    set('#disc-tagline', d.tagline);

    var media = $('#disc-media');
    if (media) media.innerHTML = img(d.image, d.name + ' class in session', d.seed, d.imgW, d.imgH);

    var about = $('#disc-about');
    if (about) about.innerHTML = d.about.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');

    var facts = $('#disc-facts');
    if (facts) facts.innerHTML = d.facts.map(function (f) {
      return '<li><span class="fact-k">' + esc(f.k) + '</span>' +
        '<span class="fact-v">' + esc(f.v) + '</span></li>';
    }).join('');

    var learn = $('#disc-learn');
    if (learn) learn.innerHTML = d.learn.map(function (l) {
      return '<li>' + esc(l) + '</li>';
    }).join('');

    var levels = $('#disc-levels');
    if (levels) levels.innerHTML = d.levels.map(function (lv) {
      return '<div class="level-card">' +
        '<div class="level-head"><span class="level-name">' + esc(lv.name) + '</span>' +
        '<span class="level-when">' + esc(lv.when) + '</span></div>' +
        '<p class="level-detail">' + esc(lv.detail) + '</p></div>';
    }).join('');

    // related techniques — the animated breakdowns drilled in this discipline
    var techWrap = $('#disc-tech');
    var techs = (d.techniques || []).map(function (id) { return TECH && TECH.byId(id); })
      .filter(Boolean);
    if (techWrap) {
      if (techs.length) {
        techWrap.innerHTML = '<div class="tech-cards">' +
          techs.map(techniqueTile).join('') + '</div>';
      } else {
        techWrap.innerHTML = '<div class="disc-tech-empty">' +
          '<p>Animated breakdowns for ' + esc(d.name) + ' are on the way — ' +
          'explore the full technique library in the meantime.</p>' +
          '<a class="btn btn-outline" href="techniques.html">Open the technique library →</a>' +
          '</div>';
      }
    }

    // coach
    var coach = DATA.instructor(d.coach);
    var coachWrap = $('#disc-coach');
    if (coach && coachWrap) {
      coachWrap.innerHTML =
        '<div class="media media-portrait">' +
          img(coach.image, coach.name, coach.seed, 600, 750) +
        '</div>' +
        '<div>' +
          '<p class="coach-rank">' + esc(coach.rank) + '</p>' +
          '<p class="coach-name">' + esc(coach.name) + '</p>' +
          '<p class="coach-role">' + esc(coach.role) + ' · ' + coach.years + ' years coaching</p>' +
          '<p class="coach-bio">' + esc(coach.bio) + '</p>' +
          '<a class="coach-link" href="instructors.html">Meet all the coaches →</a>' +
        '</div>';
    }

    // this discipline's weekly classes
    var classes = DATA.schedule.filter(function (c) { return c.disc === d.slug; })
      .sort(function (a, b) { return (a.day - b.day) || (a.slot - b.slot); });
    var classWrap = $('#disc-classes');
    if (classWrap) {
      classWrap.innerHTML = classes.length ? classes.map(function (c) {
        return '<div class="disc-class">' +
          '<span class="disc-class-day">' + esc(DATA.days[c.day]) + '</span>' +
          '<span class="disc-class-name">' + esc(c.name) + '</span>' +
          '<span class="disc-class-meta">' + esc(DATA.slots[c.slot]) + ' · ' + esc(c.room) + '</span>' +
        '</div>';
      }).join('') : '<p class="coach-bio">Class times are being scheduled — ask us for the latest.</p>';
    }

    // CTA discipline name
    set('#disc-cta-name', d.name);
  }

  /* ============================================================
     techniques — library grid
     ============================================================ */
  function renderTechniques() {
    var grid = $('#tech-cards');
    if (!grid || !TECH) return;
    grid.innerHTML = TECH.techniques.map(techniqueTile).join('');
  }

  /* ============================================================
     technique — animated breakdown, hydrated from ?t=id
     ============================================================ */
  function renderTechnique() {
    var t = TECH && TECH.byId(param('t'));
    var page = $('#tech-page');
    if (!t) {
      if (page) page.innerHTML = notFound('That technique', 'techniques.html', 'Technique library');
      return;
    }
    document.title = t.name + ' — ' + t.translation + ' — Kaizen Martial Arts';
    set('#tech-crumb', t.name);
    set('#tech-eyebrow', (TECH.byId(t.id) ? capitalise(t.discipline.replace(/-/g, ' ')) : '') + ' · technique');
    setHTML('#tech-jp', esc(t.japaneseScript));
    set('#tech-name', t.name);
    set('#tech-translation', t.translation);

    var badge = $('#tech-difficulty');
    if (badge) badge.textContent = t.difficulty;

    set('#tech-desc', t.description);

    var kp = $('#tech-keypoints');
    if (kp) kp.innerHTML = t.keyPoints.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('');

    var legend = $('#tech-legend');
    if (legend) legend.innerHTML = t.hotspots.map(function (h, i) {
      return '<li><span class="legend-num">' + (i + 1) + '</span>' +
        '<div><p class="legend-label">' + esc(h.label) + '</p>' +
        '<p class="legend-desc">' + esc(h.description) + '</p></div></li>';
    }).join('');

    // discipline link
    var dLink = $('#tech-discipline');
    var disc = DATA.discipline(t.discipline);
    if (dLink && disc) {
      dLink.href = 'discipline.html?d=' + disc.slug;
      dLink.textContent = 'Trained in ' + disc.name + ' →';
    } else if (dLink) {
      dLink.hidden = true;
    }

    // the animated stage
    var stage = $('#tech-stage');
    var player = null;
    if (stage) player = new TECH.Player(stage, t, { hotspots: true });

    // play / pause control
    var btn = $('#tech-play');
    var note = $('#tech-note');
    if (btn && player) {
      if (TECH.reduceMotion) {
        btn.hidden = true;
        if (note) note.textContent = 'Showing a static pose — your device asks for reduced motion.';
      } else {
        var sync = function () {
          btn.innerHTML = '<span class="tech-play-glyph" aria-hidden="true">' +
            (player.playing ? '❙❙' : '▶') + '</span>' +
            (player.playing ? 'Pause' : 'Play');
          btn.setAttribute('aria-pressed', String(player.playing));
        };
        sync();
        btn.addEventListener('click', function () { player.toggle(); sync(); });
      }
    }

    // prev / next
    var list = TECH.techniques, idx = -1;
    for (var i = 0; i < list.length; i++) { if (list[i].id === t.id) idx = i; }
    var prev = list[(idx - 1 + list.length) % list.length];
    var next = list[(idx + 1) % list.length];
    fillPager('#tech-prev', prev, 'Previous');
    fillPager('#tech-next', next, 'Next');
  }

  function fillPager(sel, tech, kind) {
    var el = $(sel);
    if (!el || !tech) return;
    el.href = 'technique.html?t=' + tech.id;
    el.innerHTML = '<span class="pager-k">' + kind + ' technique</span>' +
      '<span class="pager-v">' + esc(tech.name) + '</span>';
  }

  /* ============================================================
     instructors — grid + accessible bio modal
     ============================================================ */
  function renderInstructors() {
    var grid = $('#team-cards');
    if (!grid) return;

    grid.innerHTML = DATA.instructors.map(function (p, i) {
      return '<button class="team-tile reveal" type="button" data-instructor="' + i + '" ' +
        'aria-haspopup="dialog">' +
        '<span class="team-rank">' + esc(p.rank) + '</span>' +
        '<div class="media media-portrait">' +
          img(p.image, 'Coach ' + p.name, p.seed, p.imgW, p.imgH) +
        '</div>' +
        '<span class="team-meta">' +
          '<span><span class="team-name">' + esc(p.name) + '</span>' +
          '<span class="team-role">' + esc(p.role) + '</span></span>' +
          '<span class="arrow-circle sm" aria-hidden="true">→</span>' +
        '</span>' +
      '</button>';
    }).join('') +
    '<a class="team-tile team-apply reveal" href="enroll.html">' +
      '<span class="eyebrow">Join the team</span>' +
      '<p class="team-apply-text">We’re always looking for ranked instructors who coach with patience.</p>' +
      '<span class="team-apply-link">Apply to coach →</span>' +
    '</a>';

    setupModal(grid);
  }

  function setupModal(grid) {
    var modal = document.createElement('div');
    modal.className = 'modal';
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML =
      '<div class="modal-backdrop" data-close></div>' +
      '<div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-name">' +
        '<button class="modal-close" type="button" data-close aria-label="Close">×</button>' +
        '<p class="modal-rank" id="modal-rank"></p>' +
        '<h2 class="modal-name" id="modal-name"></h2>' +
        '<p class="modal-role" id="modal-role"></p>' +
        '<p class="modal-bio" id="modal-bio"></p>' +
        '<div class="modal-meta">' +
          '<div class="modal-meta-row"><span class="modal-meta-k">Disciplines</span>' +
            '<span id="modal-disc"></span></div>' +
          '<div class="modal-meta-row"><span class="modal-meta-k">Specialties</span>' +
            '<span id="modal-spec"></span></div>' +
          '<div class="modal-meta-row"><span class="modal-meta-k">Coaching</span>' +
            '<span id="modal-years"></span></div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);

    var card = modal.querySelector('.modal-card');
    var lastFocus = null;

    function open(p, trigger) {
      lastFocus = trigger;
      $('#modal-rank', modal).textContent = p.rank;
      $('#modal-name', modal).textContent = p.name;
      $('#modal-role', modal).textContent = p.role;
      $('#modal-bio', modal).textContent = p.bio;
      $('#modal-disc', modal).textContent = p.disciplines.join(', ');
      $('#modal-spec', modal).textContent = p.specialties.join(', ');
      $('#modal-years', modal).textContent = p.years + ' years on the mat';
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      modal.querySelector('.modal-close').focus();
    }
    function close() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    }

    grid.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-instructor]');
      if (!btn) return;
      open(DATA.instructors[+btn.getAttribute('data-instructor')], btn);
    });
    modal.addEventListener('click', function (e) {
      if (e.target.hasAttribute('data-close')) close();
    });
    document.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') { close(); return; }
      if (e.key === 'Tab') {
        // simple focus trap inside the dialog card
        var f = card.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ============================================================
     schedule — weekly grid + discipline filter
     ============================================================ */
  function renderSchedule() {
    var root = $('#sched-root');
    if (!root) return;

    // filter bar
    var filters = '<button class="sched-filter is-active" type="button" data-disc="all">' +
      'All classes</button>';
    DATA.disciplines.forEach(function (d) {
      filters += '<button class="sched-filter" type="button" data-disc="' + esc(d.slug) + '">' +
        esc(d.short) + '</button>';
    });

    // grid
    var grid = '<div class="sched-corner"></div>';
    DATA.days.forEach(function (day) {
      grid += '<div class="sched-day">' + esc(day) + '</div>';
    });
    DATA.slots.forEach(function (slotLabel, slot) {
      grid += '<div class="sched-time">' + esc(slotLabel) + '</div>';
      for (var day = 0; day < 7; day++) {
        var cells = DATA.schedule.filter(function (c) { return c.day === day && c.slot === slot; });
        grid += '<div class="sched-cell">';
        if (cells.length) {
          grid += cells.map(function (c) {
            var free = /intro/i.test(c.name);
            return '<div class="sched-class' + (free ? ' is-free' : '') + '" data-disc="' +
              esc(c.disc) + '">' +
              '<p class="sched-class-name">' + esc(c.name) + '</p>' +
              '<p class="sched-class-meta">' + esc(c.coach) + ' · ' + esc(c.room) + '</p>' +
            '</div>';
          }).join('');
        } else {
          grid += '<div class="sched-empty" aria-hidden="true"></div>';
        }
        grid += '</div>';
      }
    });

    root.innerHTML =
      '<div class="sched-filters" role="group" aria-label="Filter classes by discipline">' +
        filters + '</div>' +
      '<div class="sched-scroll"><div class="sched-grid" id="sched-grid">' + grid + '</div></div>' +
      '<p class="sched-legend">→ The Saturday intro class is free — no booking, just turn up. ' +
      'All other classes need a membership or a trial.</p>';

    var gridEl = $('#sched-grid');
    var btns = root.querySelectorAll('.sched-filter');
    root.addEventListener('click', function (e) {
      var btn = e.target.closest('.sched-filter');
      if (!btn) return;
      btns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      var disc = btn.getAttribute('data-disc');
      if (disc === 'all') {
        gridEl.classList.remove('filtered');
      } else {
        gridEl.classList.add('filtered');
        root.querySelectorAll('.sched-class').forEach(function (c) {
          c.classList.toggle('match', c.getAttribute('data-disc') === disc);
        });
      }
    });
  }

  /* ---------- shared bits ---------- */
  function set(sel, text) { var el = $(sel); if (el) el.textContent = text; }
  function setHTML(sel, html) { var el = $(sel); if (el) el.innerHTML = html; }
  function capitalise(s) { return s.replace(/\b\w/g, function (m) { return m.toUpperCase(); }); }
  function notFound(thing, href, label) {
    return '<div class="page-wrap"><div class="page-empty">' +
      '<h2 class="h-3">' + esc(thing) + ' could not be found.</h2>' +
      '<p>It may have moved. Head back and pick another.</p>' +
      '<a class="btn btn-primary" href="' + esc(href) + '">' + esc(label) + ' →</a>' +
      '</div></div>';
  }

  /* ---------- dispatch ---------- */
  var routes = {
    home: renderHome,
    disciplines: renderDisciplines,
    discipline: renderDiscipline,
    techniques: renderTechniques,
    technique: renderTechnique,
    instructors: renderInstructors,
    schedule: renderSchedule
  };
  var page = document.body.getAttribute('data-page');
  if (page && routes[page]) {
    try { routes[page](); }
    catch (err) { if (window.console) console.error('[kaizen] render failed:', err); }
  }
})();
