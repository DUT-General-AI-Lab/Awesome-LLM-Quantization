(() => {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Contain table overscroll without killing native wheel inertia */
  for (const wrap of document.querySelectorAll('.table-wrap')) {
    wrap.addEventListener('wheel', (event) => {
      const maxY = wrap.scrollHeight - wrap.clientHeight;
      const maxX = wrap.scrollWidth - wrap.clientWidth;
      const canY = maxY > 1;
      const canX = maxX > 1;
      if (!canY && !canX) return;

      if (canY && event.deltaY !== 0) {
        const atTop = wrap.scrollTop <= 0;
        const atBottom = wrap.scrollTop >= maxY - 1;
        if ((event.deltaY < 0 && atTop) || (event.deltaY > 0 && atBottom)) {
          event.preventDefault();
        }
        return;
      }

      if (!canY && canX && Math.abs(event.deltaY) >= Math.abs(event.deltaX)) {
        event.preventDefault();
      }
    }, { passive: false });
  }

  /* ---------- Module enter / leave reveal ---------- */
  const scrollMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  const revealModules = [...document.querySelectorAll('[data-reveal]')];
  let revealObserver = null;

  function clearRevealState() {
    for (const element of revealModules) {
      element.classList.remove('is-inview', 'reveal-on-load');
      element.style.removeProperty('--reveal-delay');
    }
  }

  function setupReveal() {
    revealObserver?.disconnect();
    revealObserver = null;
    clearRevealState();
    if (!scrollMotion.matches || !('IntersectionObserver' in window)) {
      for (const element of revealModules) element.classList.add('is-inview');
      return;
    }

    revealModules.forEach((element, index) => {
      element.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 70}ms`);
    });

    revealObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-inview');
        } else if (entry.boundingClientRect.top > window.innerHeight * 0.12) {
          entry.target.classList.remove('is-inview');
        }
      }
    }, {
      threshold: [0, 0.12, 0.28],
      rootMargin: '-6% 0px -10% 0px',
    });

    for (const element of revealModules) {
      const bounds = element.getBoundingClientRect();
      if (bounds.top < window.innerHeight * 0.92 && bounds.bottom > 80) {
        element.classList.add('is-inview', 'reveal-on-load');
        element.addEventListener('animationend', (event) => {
          if (event.target === element) element.classList.remove('reveal-on-load');
        }, { once: true });
      }
      revealObserver.observe(element);
    }
  }

  const authorNotes = document.querySelectorAll('.author-with-note');
  for (const note of authorNotes) {
    note.querySelector('.author-trigger').addEventListener('click', () => {
      const isOpen = note.classList.toggle('is-open');
      note.classList.toggle('is-dismissed', !isOpen);
      for (const otherNote of authorNotes) {
        if (otherNote !== note) otherNote.classList.remove('is-open');
      }
    });
    note.addEventListener('pointerleave', () => note.classList.remove('is-dismissed'));
  }

  document.addEventListener('click', (event) => {
    if (event.target.closest('.author-with-note')) return;
    for (const note of authorNotes) note.classList.remove('is-open');
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    for (const note of authorNotes) {
      note.classList.remove('is-open');
      if (note.matches(':hover')) note.classList.add('is-dismissed');
    }
  });

  setupReveal();
  scrollMotion.addEventListener('change', setupReveal);

  /* ---------- Content pointer effects ---------- */
  const contentPointer = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  let activeSection = null;
  let activeCard = null;

  function clearContentPointer() {
    activeSection?.classList.remove('section-lit');
    activeSection = null;
    activeCard?.classList.remove('card-lit');
    activeCard = null;
  }

  document.addEventListener('pointermove', (event) => {
    if (!contentPointer.matches || event.pointerType !== 'mouse') return;
    const section = event.target.closest('main > section[id]');
    if (!section) {
      clearContentPointer();
      return;
    }

    if (section !== activeSection) {
      activeSection?.classList.remove('section-lit');
      activeSection = section;
    }
    const sectionBounds = section.getBoundingClientRect();
    section.style.setProperty('--ambient-x', `${event.clientX - sectionBounds.left}px`);
    section.style.setProperty('--ambient-y', `${event.clientY - sectionBounds.top}px`);
    section.classList.add('section-lit');

    const card = event.target.closest('.interact-points li, .chapter-points article, .glass.console, .framework-frame, .bibtex-card');
    if (card !== activeCard) {
      activeCard?.classList.remove('card-lit');
      activeCard = card;
    }
    if (card) {
      const bounds = card.getBoundingClientRect();
      card.style.setProperty('--light-x', `${event.clientX - bounds.left - card.clientLeft}px`);
      card.style.setProperty('--light-y', `${event.clientY - bounds.top - card.clientTop}px`);
      card.classList.add('card-lit');
    }
  }, { passive: true });

  root.addEventListener('pointerleave', clearContentPointer);
  window.addEventListener('blur', clearContentPointer);
  window.addEventListener('pagehide', clearContentPointer);
  window.addEventListener('scroll', clearContentPointer, { passive: true });
  document.addEventListener('visibilitychange', clearContentPointer);
  contentPointer.addEventListener('change', clearContentPointer);

  /* ---------- Theme ---------- */
  const themeBtn = document.querySelector('.theme-btn');
  const storedTheme = localStorage.getItem('qs-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = storedTheme || (prefersDark ? 'dark' : 'light');
  const themedFigures = [...document.querySelectorAll('img[data-dark-src]')].map((img) => ({
    img,
    lightSrc: img.getAttribute('src'),
  }));

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    for (const { img, lightSrc } of themedFigures) {
      img.src = theme === 'dark' ? img.dataset.darkSrc : lightSrc;
    }
  }

  applyTheme(initialTheme);

  themeBtn?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('qs-theme', next);
  });

  /* ---------- Mobile nav ---------- */
  const menuBtn = document.querySelector('.menu-btn');
  const mobileNav = document.querySelector('#mobileNav');
  menuBtn?.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    mobileNav.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  mobileNav?.querySelectorAll('a').forEach((item) => {
    item.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      mobileNav.hidden = true;
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Progress + active nav ---------- */
  const progress = document.querySelector('.progress');
  /* Cite jumps to #bibtex but should not get the active "ring" highlight. */
  const navLinks = [...document.querySelectorAll('.nav-links a')].filter(
    (link) => link.getAttribute('href') !== '#bibtex'
  );
  const sections = navLinks
    .map((link) => document.querySelector(link.hash))
    .filter(Boolean);

  function updateScrollChrome() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const fraction = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    if (progress) progress.style.transform = `scaleX(${fraction})`;

    const line = 96;
    let active = -1;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= line) active = index;
    });
    if (scrollable > 0 && scrollable - window.scrollY <= 1) active = sections.length - 1;
    navLinks.forEach((link, index) => {
      if (index === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      updateScrollChrome();
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  updateScrollChrome();

  /* ---------- BibTeX copy ---------- */
  const bibtexCode = document.querySelector('#bibtexCode');
  const bibtexCopyBtn = document.querySelector('#bibtexCopyBtn');
  async function copyBibTeX() {
    const text = bibtexCode?.textContent?.trim() || '';
    const labelEl = bibtexCopyBtn?.querySelector('.cite-label') || bibtexCopyBtn;
    if (!bibtexCopyBtn || !labelEl || !text) return;
    const label = labelEl.textContent;
    try {
      await navigator.clipboard.writeText(text);
      labelEl.textContent = 'Copied';
    } catch {
      labelEl.textContent = 'Failed';
    }
    window.setTimeout(() => { labelEl.textContent = label; }, 1600);
  }
  bibtexCopyBtn?.addEventListener('click', copyBibTeX);

  /* ---------- Hero pointer motion ---------- */
  const hero = document.querySelector('.hero');
  if (hero && !reduceMotion) {
    let rafId = 0;
    let pendingX = 0;
    let pendingY = 0;
    function applyPointer() {
      rafId = 0;
      const rect = hero.getBoundingClientRect();
      const nx = (pendingX - rect.left) / Math.max(1, rect.width);
      const ny = (pendingY - rect.top) / Math.max(1, rect.height);
      hero.style.setProperty('--mx', `${(nx * 100).toFixed(2)}%`);
      hero.style.setProperty('--my', `${(ny * 100).toFixed(2)}%`);
      hero.style.setProperty('--parallax-x', `${((nx - 0.5) * 36).toFixed(1)}px`);
      hero.style.setProperty('--parallax-y', `${((ny - 0.5) * 28).toFixed(1)}px`);

    }
    hero.addEventListener('pointermove', (event) => {
      pendingX = event.clientX;
      pendingY = event.clientY;
      hero.classList.add('is-pointer-active');
      if (!rafId) rafId = requestAnimationFrame(applyPointer);
    });
    hero.addEventListener('pointerleave', () => {
      hero.classList.remove('is-pointer-active');
      hero.style.setProperty('--parallax-x', '0px');
      hero.style.setProperty('--parallax-y', '0px');
    });
  }

  /* ---------- Helpers ---------- */
  function escapeHtml(value) {
    return String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  }

  function highlight(text, query) {
    const raw = String(text ?? '');
    if (!query) return escapeHtml(raw);
    const lower = raw.toLowerCase();
    const q = query.toLowerCase();
    const index = lower.indexOf(q);
    if (index < 0) return escapeHtml(raw);
    return (
      escapeHtml(raw.slice(0, index)) +
      `<mark>${escapeHtml(raw.slice(index, index + q.length))}</mark>` +
      escapeHtml(raw.slice(index + q.length))
    );
  }

  function targetPill(value) {
    const key = String(value || '').trim().toLowerCase();
    if (key === 'w' || key === 'weights' || key.includes('weight')) return 'pill-w';
    if (key === 'a' || key === 'activations' || key.includes('activation')) return 'pill-wa';
    if (key === 'kv' || key.includes('kv')) return 'pill-wakv';
    return 'pill-w';
  }

  function compareValues(a, b, key) {
    const left = a[key] ?? '';
    const right = b[key] ?? '';
    if (key === 'bits' && a.group !== undefined) {
      const ln = parseFloat(String(left).split(/[-–]/)[0]);
      const rn = parseFloat(String(right).split(/[-–]/)[0]);
      if (!Number.isNaN(ln) && !Number.isNaN(rn)) return ln - rn;
    }
    return String(left).localeCompare(String(right), undefined, { numeric: true, sensitivity: 'base' });
  }

  /* ---------- Evaluation table selection ---------- */
  const evaluationTabs = document.querySelector('.evaluation-tabs');
  if (evaluationTabs) {
    const tabs = [...evaluationTabs.querySelectorAll('[role="tab"]')];
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));
    const selectTable = (selected) => {
      tabs.forEach((tab, index) => {
        const active = tab === selected;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        panels[index].hidden = !active;
      });
    };
    evaluationTabs.addEventListener('click', (event) => {
      const tab = event.target.closest('[role="tab"]');
      if (tab) selectTable(tab);
    });
    evaluationTabs.addEventListener('keydown', (event) => {
      const index = tabs.indexOf(event.target);
      if (index < 0) return;
      const destinations = {
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      const next = tabs[destinations[event.key]];
      if (!next) return;
      event.preventDefault();
      selectTable(next);
      next.focus();
    });
  }

  const activationPrecision = document.querySelector('#activationPrecision');
  const activationSearch = document.querySelector('#activationSearch');
  const activationMeta = document.querySelector('#activationMeta');
  const activationEmpty = document.querySelector('#activationEmpty');
  const activationState = { bits: '4', query: '' };
  function renderActivation() {
    if (!activationPrecision) return;
    const buttons = activationPrecision.querySelectorAll('[data-activation-bits]');
    const rows = [...document.querySelectorAll('#activation-results tbody tr')];
    const grouped = rows.filter((row) => row.dataset.activationGroup);
    const counts = { all: grouped.length, 4: 0, 6: 0 };
    for (const row of grouped) {
      if (row.dataset.activationGroup === '4') counts[4] += 1;
      if (row.dataset.activationGroup === '6') counts[6] += 1;
    }
    for (const el of document.querySelectorAll('[data-acnt]')) {
      el.textContent = String(counts[el.dataset.acnt] ?? 0);
    }
    let visible = 0;
    for (const row of rows) {
      const isBaseline = row.dataset.activationBaseline === 'true';
      const group = row.dataset.activationGroup || '';
      const name = (row.querySelector('.col-name')?.textContent || '').toLowerCase();
      const groupOk = isBaseline || activationState.bits === 'all' || group === activationState.bits;
      const queryOk = !activationState.query || name.includes(activationState.query);
      const show = groupOk && queryOk;
      row.hidden = !show;
      if (show) visible += 1;
    }
    if (activationMeta) activationMeta.textContent = `Showing ${visible} / ${rows.length} rows`;
    if (activationEmpty) activationEmpty.classList.toggle('show', visible === 0);
    for (const button of buttons) {
      const selected = button.dataset.activationBits === activationState.bits;
      button.setAttribute('aria-selected', String(selected));
      button.setAttribute('aria-pressed', String(selected));
    }
  }
  if (activationPrecision) {
    activationPrecision.addEventListener('click', (event) => {
      const selected = event.target.closest('[data-activation-bits]');
      if (!selected) return;
      activationState.bits = selected.dataset.activationBits;
      renderActivation();
    });
  }
  activationSearch?.addEventListener('input', (event) => {
    activationState.query = event.target.value.trim().toLowerCase();
    renderActivation();
  });
  renderActivation();

  /* ---------- Methods table ---------- */
  const methodColumns = [
    ['targets', 'Targets', { W: 'Weights', A: 'Activations', KV: 'KV Cache' }],
    ['transf', 'Transformations', {
      'sc.': 'Scaling', 'rot.': 'Rotation', br: 'Branch Compensation',
      'br.': 'Branch Compensation', 'aff.': 'Shifting and Scaling', 'split.': 'Component Splitting',
    }],
    ['granularity', 'Granularity', { Tn: 'Tensor-wise', Ch: 'Channel-wise', Tk: 'Token-wise', Gr: 'Group-wise' }],
    ['mapping', 'Mapping', {
      INT: 'Integer', FP: 'Floating Point', Log: 'Logarithmic', BIN: 'Binary', TER: 'Ternary',
      SCB: 'Scalar Codebook', VCB: 'Vector Codebook', BP: 'Bit Plane', 'Cplx.': 'Complex Domain',
    }],
    ['bits', 'Bit Width', { Fixed: 'Fixed Precision', 'Adapt.': 'Adaptive Precision', 'S-mix': 'Structured Mixed Precision', 'U-mix': 'Unstructured Mixed Precision' }],
    ['data', 'Data', { 'Calib.': 'Calibration Data', 'Train.': 'Training Data', None: 'No Input Data' }],
    ['objective', 'Objective', { 'Wgt.': 'Weight', 'Lin.': 'Linear Layer', 'Blk.': 'Block', 'Mod.': 'Module', Model: 'Model' }],
    ['variable', 'Variables & Procedures', {
      E: 'Encoding & Reconstruction', T: 'Transformation & Compensation', M: 'Model & Adaptation',
      rule: 'Statistical & Analytical Construction', search: 'Candidate Search', 'upd.': 'Iterative & Sequential Updates',
    }],
    ['system', 'Focus', {
      DI: 'Deployment Integration', OO: 'Operator Optimization', KI: 'Kernel Implementation', HS: 'Hardware Support',
    }],
  ];
  const shortMethodLabels = {
    'Affine Transformation': 'Affine Transform',
    'Branch Compensation': 'Branch Comp.',
    'Structured Mixed Precision': 'Structured MP',
    'Unstructured Mixed Precision': 'Unstructured MP',
    'Encoding & Reconstruction': 'Encoding & Recon.',
    'Transformation & Compensation': 'Transform & Comp.',
    'Statistical & Analytical Construction': 'Analytical Rules',
    'Iterative & Sequential Updates': 'Iterative / Seq. Updates',
    'Deployment Integration': 'Deployment',
    'Operator Optimization': 'Operator Opt.',
    'Kernel Implementation': 'Kernel Impl.',
  };

  const methodState = {
    view: 'all',
    scope: 'all',
    query: '',
    filters: { data: new Set(), bits: new Set() },
    sortKey: null,
    sortDir: 'asc',
    rows: [],
  };

  const methodBody = document.querySelector('#methodsTable tbody');
  const methodHead = document.querySelector('#methodsTable thead');
  const methodMeta = document.querySelector('#methodMeta');
  const methodEmpty = document.querySelector('#methodEmpty');
  const methodFields = new Map(methodColumns.map(([key, label]) => [key, label]));
  const methodGroups = [
    { view: 'representation', label: 'Representation', fields: ['targets', 'transf', 'granularity', 'mapping', 'bits'] },
    { view: 'optimization', label: 'Optimization', fields: ['data', 'objective', 'variable'] },
    { view: 'system', label: 'System', fields: ['system'] },
  ];
  const methodViews = {
    all: methodGroups.flatMap(({ fields }) => fields),
    ...Object.fromEntries(methodGroups.map(({ view, fields }) => [view, fields])),
  };

  const methodFieldGroup = Object.fromEntries(
    methodGroups.flatMap(({ view, fields }) => fields.map((key) => [key, view]))
  );

  function renderMethodHead() {
    if (!methodHead) return;
    const all = methodState.view === 'all';
    const heading = (key, label, span = '', extraClass = '') => (
      `<th ${span}scope="col" class="sortable${extraClass ? ` ${extraClass}` : ''}" data-key="${key}" aria-sort="${key === methodState.sortKey ? (methodState.sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}">${escapeHtml(label)} <span class="caret">↕</span></th>`
    );
    const fieldHeading = (key) => {
      const group = methodFieldGroup[key];
      const isFirst = methodGroups.find((item) => item.view === group)?.fields[0] === key;
      return heading(key, methodFields.get(key), '', `method-col method-col-${group}${isFirst ? ' method-col-start' : ''}`);
    };
    const fields = methodViews[methodState.view].map(fieldHeading).join('');
    if (all) {
      const groups = methodGroups.map(({ view, label, fields: groupFields }) => (
        `<th class="method-group-heading method-group-${view}" scope="colgroup" colspan="${groupFields.length}">${label}</th>`
      )).join('');
      methodHead.innerHTML = `<tr>${heading('method', 'Method', 'rowspan="2" ', 'method-col-method')}${groups}</tr><tr>${fields}</tr>`;
    } else {
      methodHead.innerHTML = `<tr>${heading('method', 'Method', '', 'method-col-method')}${fields}</tr>`;
    }
  }
  renderMethodHead();

  document.querySelector('#methodViews')?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-method-view]');
    if (!button || methodState.view === button.dataset.methodView) return;
    methodState.view = button.dataset.methodView;
    methodState.sortKey = null;
    methodState.sortDir = 'asc';
    for (const option of event.currentTarget.querySelectorAll('[data-method-view]')) {
      option.setAttribute('aria-pressed', String(option === button));
    }
    renderMethodHead();
    renderMethods();
  });

  function methodMatches(row) {
    if (methodState.scope !== 'all' && row.group !== methodState.scope) return false;
    for (const [key, set] of Object.entries(methodState.filters)) {
      if (set.size && !set.has(row[key])) return false;
    }
    if (!methodState.query) return true;
    const blob = [
      row.method, row.targets, row.transf, row.granularity, row.mapping,
      row.bits, row.data, row.objective, row.variable, row.system, row.paperTitle,
      ...Object.values(row.labels).flat().flatMap((value) => [value, shortMethodLabels[value]]),
    ].join(' ').toLowerCase();
    return blob.includes(methodState.query);
  }

  function renderMethods() {
    if (!methodBody) return;
    const columns = methodViews[methodState.view];
    const sortColumn = methodState.sortKey;
    const filtered = methodState.rows.filter(methodMatches);
    if (sortColumn) filtered.sort((a, b) => {
      const result = sortColumn === 'method' ? compareValues(a, b, 'method')
        : a.labels[sortColumn].join(', ').localeCompare(b.labels[sortColumn].join(', '));
      return methodState.sortDir === 'asc' ? result : -result;
    });

    if (methodMeta) methodMeta.textContent = `Showing ${filtered.length} / ${methodState.rows.length} methods`;
    methodEmpty?.classList.toggle('show', filtered.length === 0);
    methodBody.innerHTML = filtered.map((row) => {
      const q = methodState.query;
      const categories = columns.map((key) => {
        const group = methodFieldGroup[key];
        const isFirst = methodGroups.find((item) => item.view === group)?.fields[0] === key;
        const badges = row.labels[key].map((value, index) => {
          const tone = key === 'targets' ? targetPill(value) : `method-tag-${key}`;
          const text = shortMethodLabels[value] ?? value;
          const title = text === value ? '' : ` title="${escapeHtml(value)}"`;
          const badge = text === value ? highlight(value, q) : `<span aria-hidden="true">${highlight(text, q)}</span><span class="visually-hidden">${escapeHtml(value)}</span>`;
          const content = row.emphasis?.[key]?.includes(index) ? `<strong>${badge}</strong>` : badge;
          return `<span class="pill method-tag ${tone}"${title}>${content}</span>`;
        });
        return `<td class="method-col method-col-${group}${isFirst ? ' method-col-start' : ''}" data-label="${escapeHtml(methodFields.get(key))}"><div class="method-tags">${badges.join('') || '—'}</div></td>`;
      }).join('');
      const name = highlight(row.method, q);
      const method = row.paperUrl ? `<a class="method-paper" href="${escapeHtml(row.paperUrl)}" aria-label="Read paper for ${escapeHtml(row.method)}">${name}</a>` : name;
      return `<tr>
        <td class="col-name" data-label="Method">${method}</td>
        ${categories}
      </tr>`;
    }).join('');
  }

  function updateMethodCounts() {
    const counts = { all: methodState.rows.length, W: 0, 'W/A': 0, 'W/A/KV': 0, KV: 0 };
    for (const row of methodState.rows) counts[row.group] = (counts[row.group] || 0) + 1;
    document.querySelectorAll('[data-cnt]').forEach((el) => {
      el.textContent = String(counts[el.dataset.cnt] ?? 0);
    });
  }

  function resetMethodFilters() {
    methodState.filters.data.clear();
    methodState.filters.bits.clear();
    methodState.query = '';
    const input = document.querySelector('#methodSearch');
    if (input) input.value = '';
    document.querySelectorAll('#methodFilters .fchip[data-filter]').forEach((chip) => {
      chip.setAttribute('aria-pressed', 'false');
    });
    renderMethods();
  }

  document.querySelector('#methodTabs')?.addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-scope]');
    if (!btn) return;
    methodState.scope = btn.dataset.scope;
    document.querySelectorAll('#methodTabs button').forEach((node) => {
      node.setAttribute('aria-selected', String(node === btn));
    });
    renderMethods();
  });

  document.querySelector('#methodSearch')?.addEventListener('input', (event) => {
    methodState.query = event.target.value.trim().toLowerCase();
    renderMethods();
  });

  document.querySelector('#methodFilters')?.addEventListener('click', (event) => {
    const chip = event.target.closest('.fchip[data-filter]');
    if (!chip) return;
    const key = chip.dataset.filter;
    const value = chip.dataset.value;
    const pressed = chip.getAttribute('aria-pressed') === 'true';
    chip.setAttribute('aria-pressed', String(!pressed));
    if (pressed) methodState.filters[key].delete(value);
    else methodState.filters[key].add(value);
    renderMethods();
  });

  document.querySelector('#methodReset')?.addEventListener('click', resetMethodFilters);
  document.querySelector('#methodEmptyReset')?.addEventListener('click', resetMethodFilters);

  document.querySelector('#methodsTable thead')?.addEventListener('click', (event) => {
    const th = event.target.closest('th.sortable');
    if (!th) return;
    const key = th.dataset.key;
    if (methodState.sortKey === key) {
      methodState.sortDir = methodState.sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      methodState.sortKey = key;
      methodState.sortDir = 'asc';
    }
    document.querySelectorAll('#methodsTable th.sortable').forEach((node) => {
      node.setAttribute('aria-sort', node === th
        ? (methodState.sortDir === 'asc' ? 'ascending' : 'descending')
        : 'none');
    });
    renderMethods();
  });

  /* ---------- Benchmark table ---------- */
  const benchState = {
    bits: 'all',
    query: '',
    sortKey: 'method',
    sortDir: 'asc',
    rows: [],
  };
  const benchBody = document.querySelector('#benchTable tbody');
  const benchMeta = document.querySelector('#benchMeta');
  const benchEmpty = document.querySelector('#benchEmpty');
  const modelLabels = ['1-7B', '1-13B', '1-30B', '1-65B', '2-7B', '2-13B', '2-70B', '3-8B', '3-70B'];

  function benchMatches(row) {
    if (benchState.bits !== 'all' && row.group !== 'baseline' && row.group !== benchState.bits) {
      return false;
    }
    if (!benchState.query) return true;
    return row.method.toLowerCase().includes(benchState.query);
  }

  function renderBench() {
    const filtered = benchState.rows.filter(benchMatches);
    filtered.sort((a, b) => {
      if (a.group === 'baseline' && b.group !== 'baseline') return -1;
      if (b.group === 'baseline' && a.group !== 'baseline') return 1;
      const result = compareValues(a, b, benchState.sortKey);
      return benchState.sortDir === 'asc' ? result : -result;
    });

    benchMeta.textContent = `Showing ${filtered.length} / ${benchState.rows.length} rows`;
    benchEmpty.classList.toggle('show', filtered.length === 0);
    benchBody.innerHTML = filtered.map((row) => {
      const q = benchState.query;
      const cells = row.vals.map((value, index) =>
        `<td class="num" data-label="${modelLabels[index]}">${escapeHtml(value)}</td>`).join('');
      return `<tr>
        <td class="col-name" data-label="Method">${highlight(row.method, q)}</td>
        <td class="num" data-label="Avg. bits">${escapeHtml(row.bits)}</td>
        ${cells}
      </tr>`;
    }).join('');
  }

  function updateBenchCounts() {
    const counts = { all: benchState.rows.length, 4: 0, 3: 0, 2: 0 };
    for (const row of benchState.rows) {
      if (counts[row.group] !== undefined) counts[row.group] += 1;
    }
    document.querySelectorAll('[data-bcnt]').forEach((el) => {
      el.textContent = String(counts[el.dataset.bcnt] ?? 0);
    });
  }

  document.querySelector('#benchTabs')?.addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-bits]');
    if (!btn) return;
    benchState.bits = btn.dataset.bits;
    document.querySelectorAll('#benchTabs button').forEach((node) => {
      node.setAttribute('aria-selected', String(node === btn));
    });
    renderBench();
  });

  document.querySelector('#benchSearch')?.addEventListener('input', (event) => {
    benchState.query = event.target.value.trim().toLowerCase();
    renderBench();
  });

  document.querySelector('#benchTable thead')?.addEventListener('click', (event) => {
    const th = event.target.closest('th.sortable');
    if (!th) return;
    const key = th.dataset.key;
    if (benchState.sortKey === key) {
      benchState.sortDir = benchState.sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      benchState.sortKey = key;
      benchState.sortDir = 'asc';
    }
    document.querySelectorAll('#benchTable th.sortable').forEach((node) => {
      node.setAttribute('aria-sort', node === th
        ? (benchState.sortDir === 'asc' ? 'ascending' : 'descending')
        : 'none');
    });
    renderBench();
  });

  /* ---------- Precision panel ---------- */
  const precisionChoices = document.querySelector('.precision-choices');
  const precisionFormat = document.querySelector('#precision-format');
  const precisionBits = document.querySelector('#precision-bits');
  const precisionStorage = document.querySelector('#precision-storage');
  const storageFill = document.querySelector('#storage-fill');

  function updatePrecision() {
    if (!precisionChoices || !precisionFormat || !precisionBits || !precisionStorage || !storageFill) return;
    const choice = precisionChoices.querySelector('input:checked');
    if (!choice) return;
    const bits = Number(choice.value);
    const percent = bits / 16 * 100;
    precisionFormat.textContent = choice.nextElementSibling.textContent;
    [...precisionBits.children].forEach((cell, index) => {
      cell.classList.toggle('filled', index < bits);
    });
    precisionStorage.textContent = `${percent}% · ${bits} bits per weight`;
    storageFill.style.width = `${percent}%`;
  }

  precisionChoices?.addEventListener('change', updatePrecision);
  updatePrecision();

  /* ---------- Fit Trends and Perspective figures with their surrounding content ---------- */
  if ('ResizeObserver' in window) {
    const size = (style, property) => parseFloat(style[property]) || 0;
    for (const group of document.querySelectorAll('#trends .diagram-group, .perspective-group')) {
      const section = group.closest('section');
      const intro = section.querySelector('.section-intro');
      const heading = group.querySelector('.diagram-heading');
      const frame = group.querySelector('.framework-frame');
      const caption = group.querySelector('figcaption');
      const includeIntro = !group.matches('.timeline-group');
      const updateFigureHeight = () => {
        const frameStyle = getComputedStyle(frame);
        const groupStyle = getComputedStyle(group);
        let reserve = size(frameStyle, 'paddingTop') + size(frameStyle, 'paddingBottom')
          + size(frameStyle, 'borderTopWidth') + size(frameStyle, 'borderBottomWidth')
          + size(getComputedStyle(root), 'fontSize');
        if (heading) reserve += heading.offsetHeight + size(getComputedStyle(heading), 'marginBottom');
        if (caption) reserve += caption.offsetHeight + size(getComputedStyle(caption), 'marginTop');
        if (heading) reserve += size(groupStyle, 'rowGap');
        if (includeIntro) {
          const sectionStyle = getComputedStyle(section);
          reserve += size(sectionStyle, 'borderTopWidth') + size(sectionStyle, 'paddingTop')
            + intro.offsetHeight + Math.max(size(getComputedStyle(intro), 'marginBottom'), size(groupStyle, 'marginTop'));
        }
        group.style.setProperty('--figure-height-reserve', `${Math.ceil(reserve)}px`);
      };
      const figureResize = new ResizeObserver(updateFigureHeight);
      for (const element of [heading, caption, includeIntro ? intro : null]) {
        if (element) figureResize.observe(element);
      }
      window.addEventListener('resize', updateFigureHeight);
      updateFigureHeight();
    }
  }

  /* ---------- Diagram outlines ---------- */
  const diagramButtons = [...document.querySelectorAll('[data-highlight]')];
  const diagramIds = new Set(diagramButtons.map((button) => button.getAttribute('aria-controls')));

  for (const diagramId of diagramIds) {
    const map = document.getElementById(diagramId);
    if (!map) continue;
    const controls = diagramButtons.filter((control) => control.getAttribute('aria-controls') === diagramId);
    const regions = map.querySelectorAll('[data-region]');

    let locked = null;

    function showRegion(selected) {
      for (const control of controls) {
        control.setAttribute('aria-pressed', String(control.dataset.highlight === locked));
        control.classList.toggle('is-previewed', control.dataset.highlight === selected);
      }
      for (const region of regions) {
        region.classList.toggle('is-highlighted', region.dataset.region === selected);
      }

    }

    for (const button of controls) {
      const key = button.dataset.highlight;
      button.addEventListener('pointerenter', (event) => {
        if (event.pointerType === 'mouse') showRegion(key);
      });
      button.addEventListener('pointerleave', () => showRegion(locked));
      button.addEventListener('focus', () => {
        if (button.matches(':focus-visible')) showRegion(key);
      });
      button.addEventListener('blur', () => showRegion(locked));
      button.addEventListener('click', () => {
        locked = locked === key ? null : key;
        showRegion(locked);
      });
      button.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
          locked = null;
          showRegion(null);
        }
      });
    }
  }

  /* ---------- Citation network ---------- */
  const citationGraph = document.getElementById('citation-graph');
  if (citationGraph) {
    const status = document.getElementById('citation-status');
    fetch('./data/citation-network.json?v=paper-labels-20261129')
      .then((response) => {
        if (!response.ok) throw new Error('Citation data unavailable');
        return response.json();
      })
      .then(({ papers, edges, collectedOn }) => {
        const title = document.getElementById('citation-paper-title');
        const venue = document.getElementById('citation-venue');
        const count = document.getElementById('citation-count');
        const link = document.getElementById('citation-paper-link');
        const byId = new Map(papers.map((paper) => [paper.id, paper]));
        const outgoing = new Map(papers.map(({ id }) => [id, []]));
        const incoming = new Map(papers.map(({ id }) => [id, []]));
        for (const { source, target } of edges) {
          outgoing.get(source).push(target);
          incoming.get(target).push(source);
        }

        function svgElement(name, attributes = {}) {
          const element = document.createElementNS('http://www.w3.org/2000/svg', name);
          for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
          return element;
        }

        const lines = svgElement('g', { 'aria-hidden': 'true' });
        const nodes = svgElement('g');
        const defs = svgElement('defs');
        function sphereGradient(id, color) {
          const gradient = svgElement('radialGradient', { id, cx: '36%', cy: '29%', r: '72%',
            fx: '30%', fy: '24%' });
          gradient.append(
            svgElement('stop', { offset: '0%', 'stop-color': `color-mix(in srgb, ${color} 38%, white)` }),
            svgElement('stop', { offset: '34%', 'stop-color': `color-mix(in srgb, ${color} 78%, white)` }),
            svgElement('stop', { offset: '67%', 'stop-color': color }),
            svgElement('stop', { offset: '100%', 'stop-color': `color-mix(in srgb, ${color} 50%, #131d32)` }),
          );
          defs.append(gradient);
        }
        sphereGradient('citation-hub-fill', 'var(--citation-hub, #2366ad)');
        citationGraph.setAttribute('viewBox', '0 0 900 530');
        citationGraph.append(defs, lines, nodes);

        const number = new Intl.NumberFormat('en');
        function renderLinks(listId, buttonId, ids) {
          const list = document.getElementById(listId);
          list.replaceChildren();
          if (!ids.length) {
            const empty = document.createElement('li');
            empty.className = 'citation-empty-list';
            empty.textContent = 'No papers in this network';
            list.append(empty);
          }
          for (const id of ids) {
            const item = document.createElement('li');
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = byId.get(id).title;
            button.addEventListener('click', () => {
              choose(id);
              document.getElementById(buttonId).focus();
            });
            item.append(button);
            list.append(item);
          }
        }

        const zoomIn = document.getElementById('citation-zoom-in');
        const zoomOut = document.getElementById('citation-zoom-out');
        const zoomLevel = document.getElementById('citation-zoom-level');
        const overviewCamera = { x: 450, y: 265, zoom: 1.5 };
        let camera = overviewCamera;
        const minZoom = 1.2;
        const maxZoom = 1.8;
        let focusedPaper = false;
        const initialRotation = { yaw: .24, pitch: -.18 };
        let rotation = { ...initialRotation };
        let rotationFrame = 0;
        function queueRotation() {
          if (rotationFrame) return;
          rotationFrame = requestAnimationFrame(() => {
            rotationFrame = 0;
            if (!focusedPaper) renderGraph(null, [], [], true);
          });
        }
        function paintCamera(next) {
          camera = next;
          const width = 900 / next.zoom;
          const height = 530 / next.zoom;
          citationGraph.setAttribute('viewBox', `${next.x - width / 2} ${next.y - height / 2} ${width} ${height}`);
          zoomLevel.textContent = `${Math.round(next.zoom * 100)}%`;
          zoomIn.disabled = next.zoom >= maxZoom;
          zoomOut.disabled = next.zoom <= minZoom;
        }

        function zoomBy(delta, anchor = camera) {
          const zoom = Math.max(minZoom, Math.min(maxZoom, camera.zoom + delta));
          if (zoom === camera.zoom) return;
          if (focusedPaper) {
            paintCamera({ ...overviewCamera, zoom });
            return;
          }
          const ratio = camera.zoom / zoom;
          paintCamera({
            zoom,
            x: anchor.x + (camera.x - anchor.x) * ratio,
            y: anchor.y + (camera.y - anchor.y) * ratio,
          });
        }

        function pointInGraph(event) {
          const point = citationGraph.createSVGPoint();
          point.x = event.clientX;
          point.y = event.clientY;
          return point.matrixTransform(citationGraph.getScreenCTM().inverse());
        }

        zoomIn.addEventListener('click', () => zoomBy(.1));
        zoomOut.addEventListener('click', () => zoomBy(-.1));
        citationGraph.addEventListener('wheel', (event) => {
          event.preventDefault();
          zoomBy(-Math.max(-80, Math.min(80, event.deltaY)) * .001, pointInGraph(event));
        }, { passive: false });

        let drag;
        let suppressClick = false;
        citationGraph.addEventListener('pointerdown', (event) => {
          if (event.button !== 0 || !event.isPrimary) return;
          suppressClick = false;
          drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
        });
        citationGraph.addEventListener('pointermove', (event) => {
          if (!drag || drag.id !== event.pointerId) return;
          const dx = event.clientX - drag.x;
          const dy = event.clientY - drag.y;
          if (!suppressClick && Math.hypot(dx, dy) < 4) return;
          if (!suppressClick) {
            citationGraph.setPointerCapture(event.pointerId);
            hideNodeTooltip();
          }
          suppressClick = true;
          citationGraph.classList.add('is-dragging');
          if (!focusedPaper && !event.shiftKey) {
            rotation.yaw += dx * .008;
            rotation.pitch += dy * .008;
            queueRotation();
          } else {
            const scale = citationGraph.getScreenCTM().a;
            paintCamera({ x: camera.x - dx / scale, y: camera.y - dy / scale, zoom: camera.zoom });
          }
          drag.x = event.clientX;
          drag.y = event.clientY;
        });
        function endDrag() {
          drag = undefined;
          citationGraph.classList.remove('is-dragging');
        }
        citationGraph.addEventListener('pointerup', endDrag);
        citationGraph.addEventListener('pointercancel', endDrag);
        citationGraph.addEventListener('lostpointercapture', endDrag);
        citationGraph.addEventListener('pointerleave', () => {
          if (!suppressClick) endDrag();
        });
        citationGraph.addEventListener('click', (event) => {
          if (!suppressClick) return;
          suppressClick = false;
          event.stopPropagation();
        }, true);

        const cohorts = [
          { label: 'Through 2021', end: 2021, x: 205, y: 166, color: 'var(--citation-through-2021)' },
          { label: '2022', end: 2022, x: 381, y: 122, color: 'var(--citation-2022)' },
          { label: '2023', end: 2023, x: 585, y: 132, color: 'var(--citation-2023)' },
          { label: '2024', end: 2024, x: 651, y: 304, color: 'var(--citation-2024)' },
          { label: '2025', end: 2025, x: 470, y: 388, color: 'var(--citation-2025)' },
          { label: '2026', end: Infinity, x: 229, y: 325, color: 'var(--citation-2026)' },
        ];
        cohorts.forEach((cohort, index) => {
          cohort.sphere = `citation-sphere-${index}`;
          sphereGradient(cohort.sphere, cohort.color);
          const gradient = svgElement('linearGradient', { id: `citation-petal-${index}`, x1: '0%', y1: '25%', x2: '100%', y2: '75%' });
          gradient.append(
            svgElement('stop', { offset: '0%', 'stop-color': cohort.color, 'stop-opacity': '.025' }),
            svgElement('stop', { offset: '60%', 'stop-color': cohort.color, 'stop-opacity': '.13' }),
            svgElement('stop', { offset: '100%', 'stop-color': cohort.color, 'stop-opacity': '.075' }),
          );
          defs.append(gradient);
        });
        const legend = document.getElementById('citation-cohorts');
        const positions = new Map();
        cohorts.forEach((cohort) => {
          const item = document.createElement('span');
          item.style.setProperty('--cohort-color', cohort.color);
          item.textContent = cohort.label;
          legend.append(item);
        });

        const points = papers.map((paper, index) => {
          const cohort = cohorts.find(({ end }) => paper.year <= end);
          const angle = index * 2.399963;
          const orbit = 24 + (index % 23) * 3.4;
          const point = {
            paper, cohort, x: cohort.x + Math.cos(angle) * orbit, y: cohort.y + Math.sin(angle) * orbit,
            dx: 0, dy: 0, radius: 3.1 + .74 * Math.log1p(paper.citationCount ?? 0),
          };
          positions.set(paper.id, point);
          return point;
        });
        const connections = edges.map(({ source, target }) => [positions.get(source), positions.get(target)]);

        // Keep related cohorts near one another and separate overlapping nodes.
        for (let tick = 0; tick < 180; tick++) {
          for (const p of points) {
            p.dx = (p.cohort.x - p.x) * .027;
            p.dy = (p.cohort.y - p.y) * .027;
          }
          for (const [a, b] of connections) {
            const dx = (b.x - a.x) * .00053;
            const dy = (b.y - a.y) * .00053;
            a.dx += dx;
            a.dy += dy;
            b.dx -= dx;
            b.dy -= dy;
          }
          for (let i = 0; i < points.length; i++) {
            const a = points[i];
            for (let j = i + 1; j < points.length; j++) {
              const b = points[j];
              const dx = b.x - a.x;
              const dy = b.y - a.y;
              const distanceSquared = dx * dx + dy * dy;
              if (distanceSquared > 8100) continue;
              const distance = Math.sqrt(distanceSquared) || .01;
              const overlap = Math.max(0, a.radius + b.radius + 7 - distance);
              const push = (27 / (distanceSquared + 18) + overlap * .29) / distance;
              a.dx -= dx * push;
              a.dy -= dy * push;
              b.dx += dx * push;
              b.dy += dy * push;
            }
          }
          for (const p of points) {
            p.x = Math.max(24, Math.min(876, p.x + Math.max(-8, Math.min(8, p.dx))));
            p.y = Math.max(24, Math.min(506, p.y + Math.max(-8, Math.min(8, p.dy))));
          }
        }

        const labels = svgElement('g', { 'aria-hidden': 'true', class: 'citation-labels' });
        citationGraph.append(labels);
        const featuredOverviewPapers = new Set(cohorts.flatMap((cohort) =>
          points.filter((point) => point.cohort === cohort && point.paper.citationCount !== null
            && !isSurvey(point.paper) && shortTitle(point.paper))
            .sort((a, b) => b.paper.citationCount - a.paper.citationCount)
            .slice(0, 5).map(({ paper }) => paper.id)));
        const displayedEdges = connections.map(([a, b]) => {
          const line = svgElement('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y,
            stroke: b.cohort.color, class: a.cohort === b.cohort ? 'citation-overview-edge is-within-year' : 'citation-overview-edge' });
          lines.append(line);
          return { a, b, line };
        });
        const highlighted = svgElement('g', { 'aria-hidden': 'true', class: 'citation-highlight-edges' });
        citationGraph.insertBefore(highlighted, nodes);

        const nodeTooltip = document.getElementById('citation-tooltip');
        const tooltipTitle = document.getElementById('citation-tooltip-title');
        const tooltipVenue = document.getElementById('citation-tooltip-venue');
        const tooltipCount = document.getElementById('citation-tooltip-count');
        const graphFrame = nodeTooltip.parentElement;
        function showNodeTooltip(paper, clientX, clientY) {
          if (drag && suppressClick) return;
          tooltipTitle.textContent = paper.title;
          tooltipVenue.textContent = `${paper.year} · ${paper.venue}`;
          tooltipCount.textContent = paper.citationCount === null
            ? 'Total citations unavailable' : `${number.format(paper.citationCount)} total citations`;
          nodeTooltip.hidden = false;
          const frame = graphFrame.getBoundingClientRect();
          const maxX = frame.width - nodeTooltip.offsetWidth - 8;
          const maxY = frame.height - nodeTooltip.offsetHeight - 8;
          nodeTooltip.style.left = `${Math.max(8, Math.min(maxX, clientX - frame.left + 14))}px`;
          nodeTooltip.style.top = `${Math.max(8, Math.min(maxY, clientY - frame.top + 14))}px`;
        }
        function hideNodeTooltip() {
          nodeTooltip.hidden = true;
        }

        for (const point of points) {
          const { paper, cohort, x, y, radius } = point;
          const node = svgElement('g', { class: 'citation-node', role: 'button', tabindex: '-1',
            'aria-label': `${paper.title}, ${paper.year}`, 'aria-pressed': 'false' });
          const hit = svgElement('circle', { cx: x, cy: y, r: Math.max(radius + 3, 8), fill: 'transparent' });
          const dot = svgElement('circle', { class: 'citation-dot', cx: x, cy: y, r: radius, fill: `url(#${cohort.sphere})`,
            'stroke-width': 1, 'stroke-dasharray': paper.citationCount === null ? '2 2' : 'none' });
          node.append(hit, dot);
          node.addEventListener('pointerenter', (event) => showNodeTooltip(paper, event.clientX, event.clientY));
          node.addEventListener('pointermove', (event) => {
            if (!nodeTooltip.hidden) showNodeTooltip(paper, event.clientX, event.clientY);
          });
          node.addEventListener('pointerleave', hideNodeTooltip);
          node.addEventListener('focus', () => {
            if (!node.matches(':focus-visible')) return;
            const bounds = dot.getBoundingClientRect();
            showNodeTooltip(paper, bounds.right, bounds.top);
          });
          node.addEventListener('blur', hideNodeTooltip);
          node.addEventListener('click', () => choose(paper.id, true));
          node.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              choose(paper.id, true);
            }
          });
          point.node = node;
          nodes.append(node);
        }

        const petals = svgElement('g', { class: 'citation-petals', 'aria-hidden': 'true' });
        const yearBadges = svgElement('g', { class: 'citation-year-badges', 'aria-hidden': 'true', 'pointer-events': 'none' });
        citationGraph.insertBefore(petals, lines);
        citationGraph.append(yearBadges);

        function isSurvey(paper) {
          return /\bsurvey\b/i.test(paper.title) || paper.id === 'comprehensive_llm_quantization_survey_2024';
        }

        function shortTitle(paper) {
          if (paper.shortTitle) return paper.shortTitle;
          const prefix = paper.title.split(':')[0];
          return paper.title.includes(':') && prefix.length <= 18 && prefix.trim().split(/\s+/).length <= 2
            ? prefix : '';
        }

        function flowerCurve(center, tip, outgoing) {
          const dx = tip.x - center.x;
          const dy = tip.y - center.y;
          const length = Math.hypot(dx, dy);
          const base = { x: Math.cos(tip.angle), y: Math.sin(tip.angle) * .59 };
          const tangent = Math.hypot(base.x, base.y);
          const rayX = dx / length;
          const rayY = dy / length;
          const spread = Math.min(.82, Math.max(.12, (length - 35) / 115));
          const rootDirectionX = rayX + (base.x / tangent - rayX) * spread;
          const rootDirectionY = rayY + (base.y / tangent - rayY) * spread;
          const directionLength = Math.hypot(rootDirectionX, rootDirectionY);
          const ux = rootDirectionX / directionLength;
          const uy = rootDirectionY / directionLength;
          const rootX = center.x + ux * (center.radius + 2);
          const rootY = center.y + uy * (center.radius + 2);
          const bend = Math.min(Math.abs(tip.sweep) * 1.8, Math.max(0, length - 34) * .26) * Math.sign(tip.sweep);
          const firstX = rootX + ux * (length - center.radius) * .3 - uy * bend * .87;
          const firstY = rootY + uy * (length - center.radius) * .3 + ux * bend * .87;
          const secondX = tip.x - dx * .23 - uy * bend * .69;
          const secondY = tip.y - dy * .23 + ux * bend * .69;
          const endDistance = Math.hypot(tip.x - secondX, tip.y - secondY) || 1;
          const clearance = (tip.radius + 2) / endDistance;
          const tipX = tip.x - (tip.x - secondX) * clearance;
          const tipY = tip.y - (tip.y - secondY) * clearance;
          const trace = [[rootX, rootY], [firstX, firstY], [secondX, secondY], [tipX, tipY]];
          if (!outgoing) trace.reverse();
          const [start, first, second, end] = trace;
          const d = `M${start} C${first} ${second} ${end}`;
          const t = outgoing ? .76 : .37 + .16 * (1 + Math.sin(tip.x * .79 + tip.y)) / 2;
          const u = 1 - t;
          const arrow = [0, 1].map((axis) =>
            u ** 3 * start[axis] + 3 * u * u * t * first[axis]
            + 3 * u * t * t * second[axis] + t ** 3 * end[axis]);
          const tangentX = u * u * (first[0] - start[0]) + 2 * u * t * (second[0] - first[0]) + t * t * (end[0] - second[0]);
          const tangentY = u * u * (first[1] - start[1]) + 2 * u * t * (second[1] - first[1]) + t * t * (end[1] - second[1]);
          const direction = Math.atan2(tangentY, tangentX) * 180 / Math.PI;
          return { d, arrow, direction };
        }

        function focusPositions(id, related) {
          const center = { x: 450, y: 265, radius: 23 };
          const focused = new Map([[id, center]]);
          const featured = new Set();
          const sectors = [
            { angle: -156, x: 172, y: 145, sweep: 19 },
            { angle: -111, x: 350, y: 109, sweep: -16 },
            { angle: -51, x: 593, y: 112, sweep: -23 },
            { angle: 4, x: 699, y: 195, sweep: -12 },
            { angle: 82, x: 588, y: 411, sweep: 22 },
            { angle: 153, x: 170, y: 365, sweep: -18 },
          ];
          for (const r of [62, 111, 166, 220, 282]) {
            petals.append(svgElement('ellipse', { cx: center.x, cy: center.y, rx: r, ry: r * .57,
              class: 'citation-orbit' }));
          }
          cohorts.forEach((cohort, index) => {
            const group = points.filter((p) => p.cohort === cohort && p.paper.id !== id && related.has(p.paper.id))
              .sort((a, b) => (b.paper.citationCount ?? -1) - (a.paper.citationCount ?? -1));
            if (!group.length) return;
            const featuredPaper = group.find(({ paper }) => !isSurvey(paper) && shortTitle(paper));
            if (featuredPaper) featured.add(featuredPaper.paper.id);
            const sector = sectors[index];
            const angle = sector.angle * Math.PI / 180;
            const band = svgElement('g', { transform: 'translate(450 265) scale(1 .59)' });
            band.append(svgElement('path', {
              d: 'M23 0 C66 -16 110 -96 202 -95 C260 -95 294 -59 287 -12 C280 44 230 90 175 84 C106 77 65 40 23 0 Z',
              transform: `rotate(${sector.angle})`, fill: `url(#citation-petal-${index})`, class: 'citation-petal',
            }));
            petals.append(band);
            const badgeWidth = cohort.label.length * 5.7 + 12;
            const tag = svgElement('text', { x: sector.x + 6, y: sector.y + 1, class: 'citation-petal-title' });
            tag.textContent = cohort.label;
            yearBadges.append(svgElement('rect', { x: sector.x, y: sector.y - 10, width: badgeWidth, height: 15,
              rx: 5, fill: cohort.color }), tag);

            const rowCount = Math.ceil(group.length / 8);
            const rowSize = Math.ceil(group.length / rowCount);
            for (let start = 0, row = 0; start < group.length; row++, start += rowSize) {
              const count = Math.min(rowSize, group.length - start);
              const distance = 236 - row * Math.min(27, 153 / Math.max(1, rowCount - 1));
              for (let column = 0; column < count; column++) {
                const p = group[start + column];
                const spread = count === 1 ? 0 : (column / (count - 1) - .5) * .7;
                const stagger = Math.sin((start + column + 1) * 2.4);
                const offset = spread + stagger * .025 + (row % 2 ? .042 : 0);
                const reach = distance - (1 - Math.cos(spread * 3)) * 21 + stagger * 12;
                const along = Math.min(245, Math.max(86, Math.cos(offset) * reach));
                // Keep the full node circle clear of the petal's tapered sides.
                const sideLimit = Math.min(60, along * .50 - 15, (270 - along) * 1.35);
                const lateralFraction = Math.max(-1, Math.min(1, offset / .38));
                const across = sideLimit * lateralFraction;
                focused.set(p.paper.id, {
                  x: center.x + Math.cos(angle) * along - Math.sin(angle) * across,
                  y: center.y + (Math.sin(angle) * along + Math.cos(angle) * across) * .59,
                  angle: angle + spread * .23,
                  sweep: sector.sweep + spread * 20,
                  radius: Math.min(5.6, p.radius * .66),
                });
              }
            }
          });
          return { focused, featured };
        }

        // Give each year its own volume, with opposing groups on the three axes.
        const volumeAnchors = [
          [-112, -27, 46], [-29, -104, -54], [85, -68, -34],
          [103, 39, 59], [13, 104, -48], [-96, 62, -14],
        ];
        for (const [index, cohort] of cohorts.entries()) {
          const members = points.filter((point) => point.cohort === cohort);
          const [anchorX, anchorY, anchorZ] = volumeAnchors[index];
          const clusterRadius = Math.min(72, 24 + Math.sqrt(members.length) * 5.8);
          members.forEach((point, memberIndex) => {
            const phase = (memberIndex + 1) * 2.399963;
            const radius = clusterRadius * Math.sqrt((memberIndex + .5) / members.length);
            const x = anchorX + Math.cos(phase) * radius * 1.14;
            const y = anchorY + Math.sin(phase) * radius;
            const z = anchorZ + Math.sin(phase * 1.61) * clusterRadius * .64;
            const fit = Math.min(1, 157 / Math.hypot(x, y, z));
            point.spatial = { x: x * fit, y: y * fit, z: z * fit };
          });
        }

        function projectOverview() {
          const cosYaw = Math.cos(rotation.yaw);
          const sinYaw = Math.sin(rotation.yaw);
          const cosPitch = Math.cos(rotation.pitch);
          const sinPitch = Math.sin(rotation.pitch);
          const projected = points.map((point) => {
            const { x, y, z } = point.spatial;
            const rotatedX = x * cosYaw + z * sinYaw;
            const yawDepth = z * cosYaw - x * sinYaw;
            const rotatedY = y * cosPitch - yawDepth * sinPitch;
            const depth = y * sinPitch + yawDepth * cosPitch;
            const scale = 850 / (850 - depth);
            const horizontal = rotatedX * scale * 2.13;
            const overflow = Math.max(0, Math.abs(horizontal) - 270);
            const withinFrame = horizontal - Math.sign(horizontal) * overflow * .85;
            return [point.paper.id, {
              x: overviewCamera.x + withinFrame,
              y: overviewCamera.y + rotatedY * scale * 1.06,
              radius: point.radius * scale * .74,
              depth,
              node: point.node,
            }];
          });
          projected.sort((a, b) => a[1].depth - b[1].depth);
          for (const [, point] of projected) nodes.append(point.node);
          return new Map(projected);
        }

        function renderGraph(id, references, citedBy, rotating = false) {
          if (!rotating) hideNodeTooltip();
          const related = new Set([id, ...references, ...citedBy]);
          labels.replaceChildren();
          if (!rotating) {
            highlighted.replaceChildren();
            petals.replaceChildren();
            yearBadges.replaceChildren();
            citationGraph.classList.toggle('is-overview', !id);
            citationGraph.setAttribute('aria-label', id
              ? 'Direct citations for the selected paper'
              : 'Full citation network in 3D. Drag to rotate or hold Shift and drag to pan.');
          }
          const { focused, featured } = id
            ? focusPositions(id, related)
            : { focused: projectOverview(), featured: featuredOverviewPapers };
          for (const { a, b, line } of displayedEdges) {
            const direction = a.paper.id === id ? 'outgoing' : b.paper.id === id ? 'incoming' : null;
            if (!rotating) line.style.display = id ? 'none' : '';
            if (!id) {
              const source = focused.get(a.paper.id);
              const target = focused.get(b.paper.id);
              line.setAttribute('x1', source.x);
              line.setAttribute('y1', source.y);
              line.setAttribute('x2', target.x);
              line.setAttribute('y2', target.y);
            }
            if (!direction) continue;
            const outgoing = direction === 'outgoing';
            const neighbor = outgoing ? b : a;
            const branch = flowerCurve(focused.get(id), focused.get(neighbor.paper.id), outgoing);
            const color = outgoing ? 'var(--citation-reference)' : neighbor.cohort.color;
            const [arrowX, arrowY] = branch.arrow;
            highlighted.append(
              svgElement('path', { d: branch.d, stroke: color }),
              svgElement('path', { d: branch.d, class: `citation-${direction} citation-flow` }),
              svgElement('polygon', {
                points: outgoing ? '-3,-2.3 3,0 -3,2.3' : '-2,-1.5 2,0 -2,1.5',
                transform: `translate(${arrowX} ${arrowY}) rotate(${branch.direction})`,
                fill: color, class: 'citation-direction-arrow',
              }),
            );
          }
          const placedLabels = [];
          for (const { paper, node } of points) {
            const selected = paper.id === id;
            const position = focused.get(paper.id);
            if (!rotating) {
              node.setAttribute('aria-pressed', String(selected));
              node.setAttribute('tabindex', selected || (!id && paper.id === 'gptq2022') ? '0' : '-1');
              node.style.display = position ? '' : 'none';
            }
            if (!position) continue;
            const { x, y, radius } = position;
            const [hit, dot] = node.children;
            for (const circle of [hit, dot]) {
              circle.setAttribute('cx', x);
              circle.setAttribute('cy', y);
            }
            hit.setAttribute('r', id ? Math.max(8, radius + 3) : Math.max(5, radius + 1.25));
            dot.setAttribute('r', radius);
            dot.setAttribute('fill-opacity', id ? '1' : String(Math.max(.58, Math.min(1, .83 + position.depth / 720))));
            if (selected) {
              petals.append(svgElement('circle', { cx: x, cy: y, r: 49, class: 'citation-focus-halo' }),
                svgElement('circle', { cx: x, cy: y, r: 32, class: 'citation-focus-ring' }));
            }
            if (!(selected || featured.has(paper.id))) continue;
            const label = svgElement('text', { x, y: selected ? y + 4 : y - radius - 5, 'text-anchor': 'middle',
              class: selected ? 'citation-focus-title' : '' });
            const short = shortTitle(paper);
            label.textContent = selected && short.length > 11 ? String(paper.year) : short || String(paper.year);
            if (id && !selected) {
              const date = svgElement('tspan', { x, dy: 10, class: 'citation-label-year' });
              date.textContent = `(${paper.year})`;
              label.append(date);
            }
            const halfWidth = label.textContent.length * (id ? 3.7 : 2.6) + 4;
            const baseline = y - radius - 5;
            const side = radius + halfWidth + 3;
            const candidates = id ? [[x, baseline]] : [
              [x, baseline], [x + side, y + 3], [x - side, y + 3],
              [x, y + radius + 11], [x + side * .6, baseline - 10],
              [x - side * .6, baseline - 10], [x + side * .7, y + radius + 16],
            ];
            if (!selected) {
              const separation = id ? 16 : 11;
              const position = candidates.find(([labelX, labelY]) => !placedLabels.some((placed) =>
                Math.abs(placed.x - labelX) < placed.halfWidth + halfWidth
                && Math.abs(placed.y - labelY) < separation));
              if (!position) continue;
              const [labelX, labelY] = position;
              label.setAttribute('x', labelX);
              label.setAttribute('y', labelY);
              placedLabels.push({ x: labelX, y: labelY, halfWidth });
            }
            labels.append(label);
          }
        }

        function choose(id, focusGraph = false) {
          if (!byId.has(id)) return;
          for (const { button, list } of citationDisclosures) {
            list.hidden = true;
            button.setAttribute('aria-expanded', 'false');
          }
          detail.hidden = false;
          const paper = byId.get(id);
          const references = outgoing.get(id);
          const citedBy = incoming.get(id);
          focusedPaper = true;
          renderGraph(id, references, citedBy);
          const { node } = positions.get(id);
          paintCamera({ ...overviewCamera, zoom: camera.zoom });
          if (focusGraph) node.focus({ preventScroll: true });
          title.textContent = paper.title;
          venue.textContent = `${paper.year} · ${paper.venue}`;
          count.textContent = paper.citationCount === null ? '—' : number.format(paper.citationCount);
          document.getElementById('citation-count-label').textContent = paper.citationCount === null
            ? 'Total citations unavailable' : 'total citations';
          document.getElementById('citation-count-source').textContent = paper.citationCountSource ?? '';
          document.getElementById('citation-out-total').textContent = number.format(references.length);
          document.getElementById('citation-in-total').textContent = number.format(citedBy.length);
          link.hidden = !paper.url;
          if (paper.url) link.href = paper.url;
          renderLinks('citation-references', 'citation-references-label', references);
          renderLinks('citation-cited-by', 'citation-cited-by-label', citedBy);
        }

        const detail = document.querySelector('.citation-detail');
        const citationDisclosures = ['citation-references-label', 'citation-cited-by-label'].map((id) => {
          const button = document.getElementById(id);
          const list = document.getElementById(button.getAttribute('aria-controls'));
          return { button, list };
        });
        for (const { button, list } of citationDisclosures) {
          button.addEventListener('click', () => {
            const expand = list.hidden;
            for (const disclosure of citationDisclosures) {
              const open = expand && disclosure.list === list;
              disclosure.list.hidden = !open;
              disclosure.button.setAttribute('aria-expanded', String(open));
            }
          });
        }
        function showOverview() {
          detail.hidden = true;
          focusedPaper = false;
          rotation = { ...initialRotation };
          paintCamera(overviewCamera);
          renderGraph(null, [], []);
        }
        document.getElementById('citation-reset').addEventListener('click', () => {
          paintCamera(overviewCamera);
          if (!focusedPaper) {
            rotation = { ...initialRotation };
            renderGraph(null, [], []);
          }
        });
        document.getElementById('citation-overview').addEventListener('click', showOverview);

        const searchPanel = document.getElementById('citation-search-panel');
        const searchInput = document.getElementById('citation-query');
        const searchDropdown = document.getElementById('citation-search-dropdown');
        const searchResults = document.getElementById('citation-search-results');
        const searchStatus = document.getElementById('citation-search-status');
        const searchable = papers.map((paper) => ({
          paper,
          text: `${paper.id} ${shortTitle(paper)} ${paper.title} ${paper.year} ${paper.venue}`.toLowerCase(),
        }));
        function updateSearch() {
          const query = searchInput.value.toLowerCase().trim();
          searchResults.replaceChildren();
          searchDropdown.hidden = !query;
          if (!query) {
            searchStatus.textContent = '';
            return;
          }
          const terms = query.split(/\s+/);
          const matches = searchable.filter(({ text }) => terms.every((term) => text.includes(term)));
          searchStatus.textContent = matches.length ? `${number.format(matches.length)} matching papers` : 'No matching papers';
          for (const { paper } of matches) {
            const item = document.createElement('li');
            const button = document.createElement('button');
            button.type = 'button';
            const resultTitle = document.createElement('strong');
            resultTitle.textContent = paper.title;
            const resultMeta = document.createElement('span');
            resultMeta.textContent = `${paper.year} · ${paper.venue}`;
            button.append(resultTitle, resultMeta);
            button.addEventListener('click', () => {
              searchInput.value = '';
              searchDropdown.hidden = true;
              choose(paper.id, true);
            });
            item.append(button);
            searchResults.append(item);
          }
        }
        searchInput.addEventListener('input', updateSearch);
        searchInput.addEventListener('focus', updateSearch);
        searchPanel.addEventListener('focusout', (event) => {
          if (!searchPanel.contains(event.relatedTarget)) searchDropdown.hidden = true;
        });
        searchPanel.addEventListener('keydown', (event) => {
          if (event.key === 'Escape') {
            searchInput.focus();
            searchDropdown.hidden = true;
          } else if (event.target === searchInput && !searchDropdown.hidden) {
            const first = searchResults.querySelector('button');
            if (!first) return;
            if (event.key === 'ArrowDown') {
              event.preventDefault();
              first.focus();
            } else if (event.key === 'Enter') {
              event.preventDefault();
              first.click();
            }
          }
        });
        status.textContent = `${number.format(papers.length)} papers · ${number.format(edges.length)} citation links · Data collected ${collectedOn}`;
        paintCamera(camera);
        document.getElementById('citation-explorer').hidden = false;
        showOverview();
      })
      .catch(() => {
        status.textContent = 'Could not load the citation network.';
      });
  }

  /* ---------- Load data ---------- */
  Promise.all([
    fetch('./data/methods.json?v=paper-table-1-20261129').then((r) => r.json()),
    fetch('./data/perplexity.json').then((r) => r.json()),
    fetch('./data/papers.json').then((r) => r.json()),
  ]).then(([methods, perplexity, papers]) => {
    const papersByCitation = new Map(papers.map((paper) => [paper.id, paper]));
    methodState.rows = methods.map((method) => {
      const paper = papersByCitation.get(method.cite);
      const url = paper?.url || method.paperUrl || '';
      return {
        ...method,
        paperTitle: paper?.title || method.paperTitle,
        paperUrl: /^https?:\/\//i.test(url) ? url : '',
        labels: Object.fromEntries(methodColumns.map(([key, , terms]) => [
          key, method[key] === '-' ? [] : method[key].split(/[\/;]/).map((value) => terms[value] ?? value),
        ])),
      };
    });
    benchState.rows = perplexity;
    updateMethodCounts();
    updateBenchCounts();
    renderMethods();
    renderBench();
  }).catch((error) => {
    console.error(error);
    if (methodMeta) methodMeta.textContent = 'Failed to load methods.json';
    if (benchMeta) benchMeta.textContent = 'Failed to load perplexity.json';
  });
})();
