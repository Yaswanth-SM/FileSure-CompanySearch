/*
 * app.js — Loads companies.csv, manages search/filter state, formats values
 * for Indian readers, and renders accessible DOM nodes safely (no innerHTML
 * with user or CSV data).
 */
(function () {
  'use strict';

  const CSV_URL = 'companies.csv';
  const PAGE_SIZE = 25;
  const MIN_NAME_QUERY_LEN = 3;

  const MONTHS = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];

  const EXAMPLE_QUERIES = [
    { query: 'blue peak', note: 'spacing' },
    { query: 'udyaan', note: 'swapped letters' },
    { query: 'kaveria tradi', note: 'typo + prefix' },
    { query: 'Harbourly Electricals', note: 'old name' },
    { query: 'Indrayani Packaging (India)', note: '(India) / India' },
    { query: 'U16488TG1997PTC100685', note: 'CIN' },
    { query: 'Manthan Logistics', note: 'duplicate names' },
  ];

  // App state
  let companies = [];
  let nameCounts = new Map();
  let currentMatches = [];
  let visibleCount = PAGE_SIZE;
  let loadError = false;

  // DOM references
  const dom = {
    subtitle: document.getElementById('dataset-subtitle'),
    form: document.getElementById('search-form'),
    input: document.getElementById('search-input'),
    clearQueryBtn: document.getElementById('clear-query-btn'),
    stateFilter: document.getElementById('state-filter'),
    statusFilter: document.getElementById('status-filter'),
    clearAllBtn: document.getElementById('clear-all-btn'),
    lengthWarning: document.getElementById('length-warning'),
    summary: document.getElementById('results-summary'),
    statePanel: document.getElementById('state-panel'),
    list: document.getElementById('results-list'),
    paginationWrap: document.getElementById('pagination-wrap'),
    loadMoreBtn: document.getElementById('load-more-btn'),
  };

  /* -------------------- CSV parsing & loading -------------------- */

  /** Small RFC-4180-compatible CSV parser (handles quoted fields & CRLF). */
  function parseCsv(text) {
    const rows = [];
    const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/);
    if (lines.length === 0) return rows;

    const headers = parseCsvLine(lines[0]);
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i];
      if (!line.trim()) continue;
      const values = parseCsvLine(line);
      const record = {};
      for (let c = 0; c < headers.length; c++) {
        record[headers[c]] = (values[c] || '').trim();
      }
      rows.push(record);
    }
    return rows;
  }

  function parseCsvLine(line) {
    const out = [];
    let field = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (inQuotes) {
        if (ch === '"' && line[i + 1] === '"') {
          field += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          field += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        out.push(field);
        field = '';
      } else {
        field += ch;
      }
    }
    out.push(field);
    return out;
  }

  async function loadCompanies() {
    loadError = false;
    setControlsDisabled(true);
    dom.summary.textContent = '';
    dom.list.replaceChildren();
    dom.paginationWrap.hidden = true;
    showMessagePanel('Loading company records…', 'Reading companies.csv.');

    try {
      const response = await fetch(CSV_URL);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const csvText = await response.text();
      const rawRows = parseCsv(csvText);
      if (rawRows.length === 0) {
        throw new Error('CSV file is empty');
      }

      companies = rawRows.map(CompanySearch.prepareCompany);
      // Compute shared-name counts across ALL rows once, before any filtering.
      nameCounts = CompanySearch.buildNameCounts(companies);

      dom.subtitle.textContent =
        `Search ${companies.length.toLocaleString('en-IN')} sample Indian companies`;

      populateFilters(companies);
      setControlsDisabled(false);
      updateView();
    } catch (err) {
      loadError = true;
      renderErrorState(err);
    }
  }

  function setControlsDisabled(disabled) {
    dom.stateFilter.disabled = disabled;
    dom.statusFilter.disabled = disabled;
  }

  function populateFilters(rows) {
    const states = Array.from(new Set(rows.map((r) => r.state))).sort();
    const statuses = Array.from(new Set(rows.map((r) => r.status))).sort();

    fillSelect(dom.stateFilter, 'All states', states);
    fillSelect(dom.statusFilter, 'All statuses', statuses);
  }

  function fillSelect(selectEl, defaultLabel, values) {
    selectEl.replaceChildren();
    const first = document.createElement('option');
    first.value = '';
    first.textContent = defaultLabel;
    selectEl.appendChild(first);

    for (const val of values) {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = val;
      selectEl.appendChild(opt);
    }
  }

  /* -------------------- Formatting helpers -------------------- */

  /** Trim trailing zeros after the decimal point (e.g. "4.00" -> "4", "1.50" -> "1.5"). */
  function formatCompactDecimal(value) {
    return value.toFixed(2).replace(/\.?0+$/, '');
  }

  /** Format INR paid-up capital in Indian lakh / crore units. */
  function formatCapital(rawAmount) {
    const amount = Number(rawAmount);
    if (!Number.isFinite(amount)) return rawAmount || '—';
    if (amount >= 1e7) {
      return `₹${formatCompactDecimal(amount / 1e7)} Cr`;
    }
    if (amount >= 1e5) {
      return `₹${formatCompactDecimal(amount / 1e5)} L`;
    }
    return `₹${amount.toLocaleString('en-IN')}`;
  }

  /** Format YYYY-MM-DD as "22 Jul 2023" to avoid day/month ambiguity. */
  function formatDate(isoDate) {
    const parts = (isoDate || '').split('-');
    if (parts.length !== 3) return isoDate || '—';
    const year = parts[0];
    const monthIndex = Number(parts[1]) - 1;
    const day = Number(parts[2]);
    if (!MONTHS[monthIndex] || !day) return isoDate;
    return `${day} ${MONTHS[monthIndex]} ${year}`;
  }

  /* -------------------- SVG icon helpers -------------------- */

  function makeSvg(paths, viewBox = '0 0 24 24') {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', viewBox);
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');
    for (const def of paths) {
      const el = document.createElementNS(ns, def.tag);
      for (const [k, v] of Object.entries(def.attrs)) {
        el.setAttribute(k, v);
      }
      svg.appendChild(el);
    }
    return svg;
  }

  function statusMeta(status) {
    switch (status) {
      case 'Active':
        return {
          className: 'status-active',
          icon: [
            { tag: 'circle', attrs: { cx: '12', cy: '12', r: '9', stroke: 'currentColor', 'stroke-width': '2' } },
            { tag: 'path', attrs: { d: 'M8.5 12.2l2.3 2.3 4.8-5', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' } },
          ],
        };
      case 'Amalgamated':
        return {
          className: 'status-amalgamated',
          icon: [
            { tag: 'circle', attrs: { cx: '9', cy: '12', r: '5', stroke: 'currentColor', 'stroke-width': '2' } },
            { tag: 'circle', attrs: { cx: '15', cy: '12', r: '5', stroke: 'currentColor', 'stroke-width': '2' } },
          ],
        };
      case 'Strike Off':
        return {
          className: 'status-strike-off',
          icon: [
            { tag: 'circle', attrs: { cx: '12', cy: '12', r: '9', stroke: 'currentColor', 'stroke-width': '2' } },
            { tag: 'path', attrs: { d: 'M5.7 5.7l12.6 12.6', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round' } },
          ],
        };
      case 'Under Liquidation':
        return {
          className: 'status-under-liquidation',
          icon: [
            { tag: 'path', attrs: { d: 'M12 4l9 16H3L12 4z', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linejoin': 'round' } },
            { tag: 'path', attrs: { d: 'M12 10v4M12 17h.01', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round' } },
          ],
        };
      default:
        return {
          className: 'status-amalgamated',
          icon: [
            { tag: 'circle', attrs: { cx: '12', cy: '12', r: '8', stroke: 'currentColor', 'stroke-width': '2' } },
          ],
        };
    }
  }

  /* -------------------- Safe DOM rendering -------------------- */

  /** Render text with <mark> elements around given [start, end] ranges. */
  function appendHighlightedText(parent, text, ranges) {
    if (!ranges || ranges.length === 0) {
      parent.appendChild(document.createTextNode(text));
      return;
    }

    let cursor = 0;
    for (const r of ranges) {
      if (r.start > cursor) {
        parent.appendChild(document.createTextNode(text.slice(cursor, r.start)));
      }
      const mark = document.createElement('mark');
      mark.textContent = text.slice(r.start, r.end);
      parent.appendChild(mark);
      cursor = r.end;
    }
    if (cursor < text.length) {
      parent.appendChild(document.createTextNode(text.slice(cursor)));
    }
  }

  function matchTagLabel(match) {
    if (!match) return null;
    if (match.tier === CompanySearch.TIER.CIN_FUZZY) {
      return 'CIN match (1 character off)';
    }
    if (match.tier === CompanySearch.TIER.CIN_PARTIAL) {
      return 'Partial CIN match';
    }
    if (match.tier === CompanySearch.TIER.NAME_FUZZY) {
      return 'Close spelling / spacing match';
    }
    return null;
  }

  function renderCard(company, match) {
    const li = document.createElement('li');
    li.className = 'result-card';

    // Top row: name + status badge
    const top = document.createElement('div');
    top.className = 'card-top';

    const title = document.createElement('h2');
    title.className = 'company-name';
    const nameRanges = match && match.field === 'name' ? match.ranges : null;
    appendHighlightedText(title, company.name, nameRanges);

    const statusInfo = statusMeta(company.status);
    const badge = document.createElement('span');
    badge.className = `status-badge ${statusInfo.className}`;
    badge.appendChild(makeSvg(statusInfo.icon));
    badge.appendChild(document.createTextNode(company.status));

    top.appendChild(title);
    top.appendChild(badge);
    li.appendChild(top);

    // CIN row with optional copy button and match-type label
    const cinRow = document.createElement('div');
    cinRow.className = 'cin-row';

    const cinText = document.createElement('span');
    cinText.className = 'cin-value';
    const cinRanges = match && match.field === 'cin' ? match.ranges : null;
    appendHighlightedText(cinText, company.company_number, cinRanges);
    cinRow.appendChild(cinText);

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'copy-btn';
    copyBtn.textContent = 'Copy';
    copyBtn.setAttribute('aria-label', `Copy company number ${company.company_number}`);
    copyBtn.addEventListener('click', () => copyCin(company.company_number, copyBtn));
    cinRow.appendChild(copyBtn);

    const tagText = matchTagLabel(match);
    if (tagText) {
      const tag = document.createElement('span');
      tag.className = 'match-tag';
      tag.textContent = tagText;
      cinRow.appendChild(tag);
    }

    li.appendChild(cinRow);

    // Former name (highlighted & labelled when it was the matched field)
    if (company.old_name) {
      const former = document.createElement('div');
      const isOldMatch = Boolean(match && match.isOldName);
      former.className = isOldMatch ? 'former-name former-name-matched' : 'former-name';

      if (isOldMatch) {
        const badgeEl = document.createElement('span');
        badgeEl.className = 'former-badge';
        badgeEl.textContent = 'Matched old name';
        former.appendChild(badgeEl);
      }

      const labelSpan = document.createElement('span');
      labelSpan.textContent = 'Formerly: ';
      const oldValue = document.createElement('span');
      appendHighlightedText(oldValue, company.old_name, isOldMatch ? match.ranges : null);
      labelSpan.appendChild(oldValue);
      former.appendChild(labelSpan);

      li.appendChild(former);
    }

    // Shared-name warning computed across ALL 600 companies
    const shareCount = nameCounts.get(company.normName) || 1;
    if (shareCount > 1) {
      const note = document.createElement('div');
      note.className = 'duplicate-note';
      note.appendChild(
        makeSvg([
          { tag: 'circle', attrs: { cx: '12', cy: '12', r: '9', stroke: 'currentColor', 'stroke-width': '2' } },
          { tag: 'path', attrs: { d: 'M12 8v4M12 16h.01', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round' } },
        ])
      );
      note.appendChild(
        document.createTextNode(
          `${shareCount} companies share this name — check state, date & CIN`
        )
      );
      li.appendChild(note);
    }

    // Distinguishing details grid
    const meta = document.createElement('dl');
    meta.className = 'meta-grid';
    meta.appendChild(makeMetaItem('State', company.state));
    meta.appendChild(makeMetaItem('Incorporated', formatDate(company.incorporated)));
    meta.appendChild(makeMetaItem('Paid-up capital', formatCapital(company.paid_up_capital_inr)));
    li.appendChild(meta);

    return li;
  }

  function makeMetaItem(label, value) {
    const wrap = document.createElement('div');
    wrap.className = 'meta-item';
    const dt = document.createElement('dt');
    dt.textContent = label;
    const dd = document.createElement('dd');
    dd.textContent = value;
    wrap.appendChild(dt);
    wrap.appendChild(dd);
    return wrap;
  }

  async function copyCin(cin, buttonEl) {
    try {
      await navigator.clipboard.writeText(cin);
      buttonEl.textContent = 'Copied';
    } catch {
      // Fallback for non-HTTPS or older clipboard contexts
      const temp = document.createElement('input');
      temp.value = cin;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      temp.remove();
      buttonEl.textContent = 'Copied';
    }
    window.setTimeout(() => {
      buttonEl.textContent = 'Copy';
    }, 1500);
  }

  /* -------------------- View & state rendering -------------------- */

  function showMessagePanel(title, body, opts = {}) {
    dom.statePanel.className = opts.error ? 'state-panel state-panel-error' : 'state-panel';
    dom.statePanel.replaceChildren();

    const h = document.createElement('h2');
    h.className = 'state-title';
    h.textContent = title;
    dom.statePanel.appendChild(h);

    if (body) {
      const p = document.createElement('p');
      p.className = 'state-body';
      p.textContent = body;
      dom.statePanel.appendChild(p);
    }

    if (opts.tips && opts.tips.length) {
      const ul = document.createElement('ul');
      ul.className = 'state-tips';
      for (const tip of opts.tips) {
        const li = document.createElement('li');
        li.textContent = tip;
        ul.appendChild(li);
      }
      dom.statePanel.appendChild(ul);
    }

    if (opts.actions && opts.actions.length) {
      const wrap = document.createElement('div');
      wrap.className = 'state-actions';
      for (const action of opts.actions) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = action.primary ? 'btn btn-primary' : 'btn btn-secondary';
        btn.textContent = action.label;
        btn.addEventListener('click', action.onClick);
        wrap.appendChild(btn);
      }
      dom.statePanel.appendChild(wrap);
    }

    if (opts.showExamples) {
      const label = document.createElement('p');
      label.className = 'examples-label';
      label.textContent = 'Try an example:';
      dom.statePanel.appendChild(label);

      const chips = document.createElement('div');
      chips.className = 'example-chips';
      for (const ex of EXAMPLE_QUERIES) {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'chip-btn';
        chip.appendChild(document.createTextNode(ex.query));
        const note = document.createElement('span');
        note.className = 'chip-note';
        note.textContent = `· ${ex.note}`;
        chip.appendChild(note);
        chip.addEventListener('click', () => {
          dom.input.value = ex.query;
          visibleCount = PAGE_SIZE;
          updateView();
          dom.input.focus();
        });
        chips.appendChild(chip);
      }
      dom.statePanel.appendChild(chips);
    }

    dom.statePanel.hidden = false;
  }

  function renderErrorState(err) {
    dom.summary.textContent = '';
    dom.list.replaceChildren();
    dom.paginationWrap.hidden = true;
    showMessagePanel(
      'Could not load company data',
      `Failed to read ${CSV_URL} (${err.message}). If you opened index.html directly from your folder (file://), browsers block fetch requests. Open it via a local server (for example, "python -m http.server") or GitHub Pages.`,
      {
        error: true,
        actions: [{ label: 'Try again', primary: true, onClick: loadCompanies }],
      }
    );
  }

  function renderResultsSlice() {
    dom.list.replaceChildren();
    const shown = currentMatches.slice(0, visibleCount);
    const frag = document.createDocumentFragment();
    for (const item of shown) {
      frag.appendChild(renderCard(item.company, item.match));
    }
    dom.list.appendChild(frag);

    const remaining = currentMatches.length - shown.length;
    if (remaining > 0) {
      const nextStep = Math.min(PAGE_SIZE, remaining);
      dom.loadMoreBtn.textContent = `Show ${nextStep} more (${remaining.toLocaleString('en-IN')} remaining)`;
      dom.paginationWrap.hidden = false;
    } else {
      dom.paginationWrap.hidden = true;
    }
  }

  function filterCompanies(items, stateVal, statusVal) {
    if (!stateVal && !statusVal) return items;
    return items.filter(({ company }) => {
      if (stateVal && company.state !== stateVal) return false;
      if (statusVal && company.status !== statusVal) return false;
      return true;
    });
  }

  function describeActiveFilters(stateVal, statusVal) {
    const parts = [];
    if (stateVal) parts.push(`State: ${stateVal}`);
    if (statusVal) parts.push(`Status: ${statusVal}`);
    return parts;
  }

  function updateView() {
    if (loadError || companies.length === 0) return;

    const rawQuery = dom.input.value;
    const trimmed = rawQuery.trim();
    const stateVal = dom.stateFilter.value;
    const statusVal = dom.statusFilter.value;
    const hasFilters = Boolean(stateVal || statusVal);

    dom.clearQueryBtn.hidden = rawQuery.length === 0;
    dom.clearAllBtn.hidden = rawQuery.length === 0 && !hasFilters;

    // Long input notice (capped inside search.js at MAX_QUERY_LENGTH chars).
    const parsed = CompanySearch.parseQuery(rawQuery);
    if (parsed.truncated) {
      dom.lengthWarning.textContent =
        `Input is very long (${trimmed.length} characters). Only the first ${CompanySearch.MAX_QUERY_LENGTH} characters are used for matching.`;
      dom.lengthWarning.hidden = false;
    } else {
      dom.lengthWarning.hidden = true;
    }

    // 1. Empty search box
    if (!trimmed) {
      if (!hasFilters) {
        currentMatches = [];
        dom.list.replaceChildren();
        dom.paginationWrap.hidden = true;
        dom.summary.textContent = '';
        showMessagePanel(
          'Search by name, former name, or company number',
          `Look up any of the ${companies.length.toLocaleString('en-IN')} records above, or pick a state or status filter to browse.`,
          { showExamples: true }
        );
        return;
      }

      // Filters chosen with empty search box -> browse matching companies.
      const browseAll = companies
        .slice()
        .sort(CompanySearch.compareRows)
        .map((company) => ({ company, match: null }));
      currentMatches = filterCompanies(browseAll, stateVal, statusVal);
      renderFilteredSummaryAndList(null, stateVal, statusVal);
      return;
    }

    // 2. Very short query (1-2 characters) — keep prompt as requested.
    if (trimmed.length < MIN_NAME_QUERY_LEN) {
      currentMatches = [];
      dom.list.replaceChildren();
      dom.paginationWrap.hidden = true;
      dom.summary.textContent = '';
      showMessagePanel(
        'Type at least 3 characters to search',
        'Short 1–2 character inputs match too many companies. Enter a few more letters, or paste at least 4 characters of a company number.',
        {
          actions: hasFilters
            ? [{ label: 'Remove filters', onClick: clearFiltersOnly }]
            : [],
        }
      );
      return;
    }

    // 3. Normal search + filters
    const ranked = CompanySearch.rankCompanies(companies, trimmed);
    currentMatches = filterCompanies(ranked, stateVal, statusVal);
    renderFilteredSummaryAndList(parsed.effective, stateVal, statusVal, ranked.length);
  }

  function renderFilteredSummaryAndList(queryText, stateVal, statusVal, unfilteredCount) {
    const total = currentMatches.length;
    const filterParts = describeActiveFilters(stateVal, statusVal);

    if (total === 0) {
      dom.list.replaceChildren();
      dom.paginationWrap.hidden = true;
      dom.summary.textContent = '0 companies found.';

      const tips = [
        'Check for extra or missing words, or try a shorter part of the name.',
        'Search by a former company name or part of the CIN (for example, 100685).',
      ];
      if (filterParts.length && unfilteredCount > 0) {
        tips.unshift(
          `${unfilteredCount.toLocaleString('en-IN')} ${unfilteredCount === 1 ? 'company matches' : 'companies match'} your search outside the selected filters (${filterParts.join(', ')}).`
        );
      } else if (filterParts.length) {
        tips.push(`Try removing the active filters (${filterParts.join(', ')}).`);
      }

      const actions = [];
      if (filterParts.length) {
        actions.push({
          label: 'Remove filters',
          primary: unfilteredCount > 0,
          onClick: clearFiltersOnly,
        });
      }
      if (queryText) {
        actions.push({
          label: 'Clear search',
          primary: !(filterParts.length && unfilteredCount > 0),
          onClick: clearQueryOnly,
        });
      }

      const heading = queryText
        ? `No companies match “${queryText.length > 40 ? queryText.slice(0, 40) + '…' : queryText}”`
        : 'No companies match those filters';

      showMessagePanel(heading, 'Try one of the following:', { tips, actions });
      return;
    }

    dom.statePanel.hidden = true;
    const shown = Math.min(visibleCount, total);
    const noun = total === 1 ? 'company' : 'companies';
    const baseSummary =
      total > shown
        ? `Showing ${shown.toLocaleString('en-IN')} of ${total.toLocaleString('en-IN')} ${noun}`
        : `${total.toLocaleString('en-IN')} ${noun} found`;
    const filterSuffix = filterParts.length ? ` · ${filterParts.join(' · ')}` : '';
    dom.summary.textContent = baseSummary + filterSuffix;

    renderResultsSlice();
  }

  function clearQueryOnly() {
    dom.input.value = '';
    visibleCount = PAGE_SIZE;
    updateView();
    dom.input.focus();
  }

  function clearFiltersOnly() {
    dom.stateFilter.value = '';
    dom.statusFilter.value = '';
    visibleCount = PAGE_SIZE;
    updateView();
  }

  function clearAll() {
    dom.input.value = '';
    dom.stateFilter.value = '';
    dom.statusFilter.value = '';
    visibleCount = PAGE_SIZE;
    updateView();
    dom.input.focus();
  }

  /* -------------------- Events -------------------- */

  function bindEvents() {
    dom.form.addEventListener('submit', (event) => {
      event.preventDefault();
      visibleCount = PAGE_SIZE;
      updateView();
    });

    dom.input.addEventListener('input', () => {
      visibleCount = PAGE_SIZE;
      updateView();
    });

    dom.stateFilter.addEventListener('change', () => {
      visibleCount = PAGE_SIZE;
      updateView();
    });

    dom.statusFilter.addEventListener('change', () => {
      visibleCount = PAGE_SIZE;
      updateView();
    });

    dom.clearQueryBtn.addEventListener('click', clearQueryOnly);
    dom.clearAllBtn.addEventListener('click', clearAll);

    dom.loadMoreBtn.addEventListener('click', () => {
      visibleCount += PAGE_SIZE;
      updateView();
    });

    // Keyboard shortcuts: "/" focuses search, "Escape" clears search when focused.
    document.addEventListener('keydown', (event) => {
      const tag = document.activeElement?.tagName;
      if (event.key === '/' && tag !== 'INPUT' && tag !== 'SELECT' && tag !== 'TEXTAREA') {
        event.preventDefault();
        dom.input.focus();
      } else if (event.key === 'Escape' && document.activeElement === dom.input && dom.input.value) {
        event.preventDefault();
        clearQueryOnly();
      }
    });
  }

  bindEvents();
  loadCompanies();
})();
