// Japan in Figures — page views. Each page is a render function returning HTML
// plus a mount function that draws its charts and wires its controls.
import { KPIS, FINDINGS, POPULATION_SERIES, AGE_STRUCTURE_2024, PREFECTURES, ECONOMY_SERIES, SECTORS, TRADE_2024, ENERGY_MIX, ECONOMY_FACTS, SOCIETY, BIRTHS_DEATHS, SOURCES } from './data.js';
import { drawLineChart, drawBarChart, drawHorizontalBars, drawStackedBar, drawDonut } from './charts.js';

function kpiCards() {
  return KPIS.map((k) => `
    <article class="kpi" data-kpi="${k.key}">
      <p class="kpi-label">${k.label}</p>
      <p class="kpi-value">${k.value}</p>
      <p class="kpi-note">${k.note}</p>
      <p class="kpi-source">Source: ${k.source}</p>
    </article>`).join('');
}

function sectionCards() {
  const cards = [
    { route: 'population', title: 'Population', body: 'Fifteen years of decline, the age pyramid, and the ten biggest prefectures.', stat: '123.8m people · 2024' },
    { route: 'economy', title: 'Economy', body: 'Growth, jobs, prices, trade and the energy mix behind a $4 trillion economy.', stat: '$4.03tn GDP · 2024' },
    { route: 'society', title: 'Society & health', body: 'Long lives, few births, and a death toll that outruns births two to one.', stat: '84.0 years · life expectancy' },
    { route: 'data', title: 'Data & sources', body: 'Every table on the site in one place, searchable, with nine named sources.', stat: '9 sources · all figures dated' },
  ];
  return cards.map((c) => `
    <a class="section-card" href="#/${c.route}">
      <h3>${c.title}</h3>
      <p>${c.body}</p>
      <p class="section-stat">${c.stat} <span aria-hidden="true">→</span></p>
    </a>`).join('');
}

export function renderOverview() {
  return `
  <section class="hero">
    <p class="eyebrow">National statistics · Japan · Updated November 2026</p>
    <h1>Japan in Figures</h1>
    <p class="lede">Japan, counted. Six headline numbers, the trends behind them, and the sources for every figure — on one site, with nothing to download.</p>
  </section>
  <section class="kpi-grid" aria-label="Headline indicators">${kpiCards()}</section>
  <section class="card">
    <div class="card-head">
      <h2>Japan at a glance</h2>
      <div class="toggle" role="group" aria-label="Choose a series">
        <button type="button" class="toggle-btn active" data-chart="population">Population</button>
        <button type="button" class="toggle-btn" data-chart="growth">GDP growth</button>
        <button type="button" class="toggle-btn" data-chart="inflation">Inflation</button>
      </div>
    </div>
    <canvas id="overview-chart" class="chart" height="260" aria-label="Chart of the selected series"></canvas>
    <p class="chart-caption" id="overview-caption">Population, millions, 2010–2024. Source: Statistics Bureau of Japan.</p>
  </section>
  <section>
    <h2>Four things the numbers say</h2>
    <div class="findings">
      ${FINDINGS.map((f, i) => `<article class="finding"><p class="finding-num">${i + 1}</p><h3>${f.title}</h3><p>${f.body}</p></article>`).join('')}
    </div>
  </section>
  <section>
    <h2>Explore the numbers</h2>
    <div class="section-grid">${sectionCards()}</div>
  </section>`;
}

const OVERVIEW_CHARTS = {
  population: { draw: () => drawLineChart('overview-chart', POPULATION_SERIES, {}), caption: 'Population, millions, 2010–2024. Source: Statistics Bureau of Japan.' },
  growth: { draw: () => drawBarChart('overview-chart', ECONOMY_SERIES.growth, {}), caption: 'Real GDP growth, % per year, 2015–2024. The 2020 bar is the pandemic crash (−4.2%). Source: Cabinet Office.' },
  inflation: { draw: () => drawBarChart('overview-chart', ECONOMY_SERIES.inflation, { colour: '#c73e2c' }), caption: 'Consumer price inflation, % per year, 2015–2024. Source: Statistics Bureau of Japan.' },
};

export function mountOverview() {
  const buttons = document.querySelectorAll('#app [data-chart]');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const key = btn.getAttribute('data-chart');
      OVERVIEW_CHARTS[key].draw();
      document.getElementById('overview-caption').textContent = OVERVIEW_CHARTS[key].caption;
    });
  });
  OVERVIEW_CHARTS.population.draw();
}

function prefectureRows(rows) {
  return rows.map((p) => `
    <tr data-pref="${p.name}" tabindex="0">
      <td>${p.name}</td>
      <td>${p.capital}</td>
      <td>${p.region}</td>
      <td class="num">${p.population.toFixed(2)}</td>
      <td class="num">${p.share.toFixed(1)}%</td>
      <td class="num">${p.density.toLocaleString('en-US')}</td>
    </tr>`).join('');
}

export function renderPopulation() {
  return `
  <section class="page-head">
    <p class="eyebrow">Population</p>
    <h1>A country getting smaller — and older</h1>
    <p class="lede">Japan's population has fallen every year since 2011. The decline is now about half a million people a year, and the age balance keeps tipping toward the old.</p>
  </section>
  <section class="card">
    <div class="card-head"><h2>Population, 2010–2024</h2><span class="tag">millions</span></div>
    <canvas id="pop-trend" class="chart" height="280" aria-label="Population trend chart"></canvas>
    <p class="chart-caption">Total population, 1 October each year. 128.1m in 2010 → 123.8m in 2024. Source: Statistics Bureau of Japan.</p>
  </section>
  <div class="two-col">
    <section class="card">
      <h2>Who lives here, 2024</h2>
      <canvas id="age-bar" class="chart chart-short" height="120" aria-label="Age structure stacked bar"></canvas>
      <ul class="legend">
        ${AGE_STRUCTURE_2024.map((a) => `<li><span class="swatch" style="background:${a.colour}"></span>${a.group} — <strong>${a.share.toFixed(1)}%</strong></li>`).join('')}
      </ul>
      <p class="note">29.3% aged 65+ is the highest share in the world. For every 100 working-age people there are about 49 children and older people to support. Source: Statistics Bureau of Japan.</p>
    </section>
    <section class="card">
      <h2>Reading the trend</h2>
      <ul class="bullets">
        <li><strong>2011</strong> — the first year-on-year fall, after the 2011 earthquake and a fertility rate already below 1.4.</li>
        <li><strong>2015–2019</strong> — the fall steadies at roughly 200,000 a year.</li>
        <li><strong>2020–2024</strong> — the fall doubles, then doubles again: 2024 loses about 550,000 people.</li>
        <li><strong>What drives it</strong> — deaths now outnumber births by about 900,000 a year; migration offsets only a small part.</li>
      </ul>
    </section>
  </div>
  <section class="card">
    <div class="card-head">
      <h2>Ten biggest prefectures, 2024</h2>
      <label class="filter-label">Filter <input id="pref-filter" type="search" placeholder="Type a prefecture, capital or region…" aria-label="Filter prefectures"></label>
    </div>
    <p class="note">Click a column heading to sort. Click a row for its detail.</p>
    <div class="table-wrap">
      <table id="pref-table">
        <thead><tr>
          <th><button type="button" class="sort-btn" data-sort="name">Prefecture</button></th>
          <th><button type="button" class="sort-btn" data-sort="capital">Capital</button></th>
          <th><button type="button" class="sort-btn" data-sort="region">Region</button></th>
          <th><button type="button" class="sort-btn" data-sort="population">Population (m)</button></th>
          <th><button type="button" class="sort-btn" data-sort="share">Share</button></th>
          <th><button type="button" class="sort-btn" data-sort="density">Density / km²</button></th>
        </tr></thead>
        <tbody id="pref-body">${prefectureRows(PREFECTURES)}</tbody>
      </table>
    </div>
    <div id="pref-detail" class="detail" aria-live="polite">
      <p class="detail-empty">Select a prefecture above to see its detail.</p>
    </div>
    <p class="chart-caption">Populations are 2024 estimates; density uses GSI areas. Source: Statistics Bureau of Japan; Geospatial Information Authority of Japan.</p>
  </section>`;
}

export function mountPopulation() {
  drawLineChart('pop-trend', POPULATION_SERIES, {});
  drawStackedBar('age-bar', AGE_STRUCTURE_2024);
  const body = document.getElementById('pref-body');
  const detail = document.getElementById('pref-detail');
  const filter = document.getElementById('pref-filter');
  let rows = [...PREFECTURES];
  let sortKey = 'population';
  let sortDir = -1;
  function apply() {
    const q = filter.value.trim().toLowerCase();
    const shown = rows.filter((p) => !q || [p.name, p.capital, p.region].join(' ').toLowerCase().includes(q));
    body.innerHTML = prefectureRows(shown);
    if (shown.length === 0) body.innerHTML = '<tr><td colspan="6">No prefecture matches that filter.</td></tr>';
  }
  function sortBy(key) {
    if (sortKey === key) sortDir = -sortDir;
    else { sortKey = key; sortDir = key === 'name' || key === 'capital' || key === 'region' ? 1 : -1; }
    const num = (p) => p[key];
    rows.sort((a, b) => (typeof a[key] === 'string' ? String(a[key]).localeCompare(String(b[key])) : num(a) - num(b)) * sortDir);
    document.querySelectorAll('.sort-btn').forEach((b) => b.classList.remove('sorted'));
    document.querySelector(`[data-sort="${key}"]`).classList.add('sorted');
    apply();
  }
  document.querySelectorAll('.sort-btn').forEach((b) => b.addEventListener('click', () => sortBy(b.getAttribute('data-sort'))));
  document.querySelector('[data-sort="population"]').classList.add('sorted');
  filter.addEventListener('input', apply);
  body.addEventListener('click', (e) => {
    const tr = e.target.closest('tr[data-pref]');
    if (tr) showDetail(tr.getAttribute('data-pref'));
  });
  body.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const tr = e.target.closest('tr[data-pref]');
    if (tr) showDetail(tr.getAttribute('data-pref'));
  });
  function showDetail(name) {
    const p = PREFECTURES.find((x) => x.name === name);
    if (!p) return;
    detail.innerHTML = `
      <h3>${p.name} Prefecture</h3>
      <dl class="detail-grid">
        <div><dt>Capital</dt><dd>${p.capital}</dd></div>
        <div><dt>Region</dt><dd>${p.region}</dd></div>
        <div><dt>Population</dt><dd>${p.population.toFixed(2)} million (${p.share.toFixed(1)}% of Japan)</dd></div>
        <div><dt>Density</dt><dd>${p.density.toLocaleString('en-US')} people per km²</dd></div>
        <div><dt>Rank</dt><dd>#${PREFECTURES.indexOf(p) + 1} of 47 prefectures</dd></div>
      </dl>
      <p class="note">${p.name === 'Tokyo' ? 'Tokyo alone holds about 1 in 9 people in Japan — more than the ten smallest prefectures combined.' : p.name === 'Hokkaido' ? 'Hokkaido is Japan’s largest prefecture by area and its least dense of the top ten.' : p.name + ' is one of Japan’s ten most populous prefectures.'}</p>`;
  }
}

export function renderEconomy() {
  return `
  <section class="page-head">
    <p class="eyebrow">Economy</p>
    <h1>A $4 trillion economy, growing slowly</h1>
    <p class="lede">Japan is the world's fourth-largest economy, but real growth has averaged under 1% a year for a decade. Jobs are plentiful — unemployment is 2.5% — and prices, after decades of flatness, are rising again.</p>
  </section>
  <section class="card">
    <div class="card-head">
      <h2>The decade in three series</h2>
      <div class="toggle" role="group" aria-label="Choose an economic series">
        <button type="button" class="toggle-btn active" data-econ="growth">GDP growth</button>
        <button type="button" class="toggle-btn" data-econ="unemployment">Unemployment</button>
        <button type="button" class="toggle-btn" data-econ="inflation">Inflation</button>
      </div>
    </div>
    <canvas id="econ-chart" class="chart" height="280" aria-label="Economic series chart"></canvas>
    <p class="chart-caption" id="econ-caption">Real GDP growth, % per year, 2015–2024. Source: Cabinet Office.</p>
  </section>
  <div class="two-col">
    <section class="card">
      <h2>What Japan makes and does</h2>
      <canvas id="sector-bars" class="chart chart-short" height="130" aria-label="Sector shares"></canvas>
      <ul class="bullets">
        ${SECTORS.map((s) => `<li><strong>${s.name}</strong> — ${s.share.toFixed(1)}% of value added. ${s.note}.</li>`).join('')}
      </ul>
      <p class="note">Shares are approximate, 2024. Source: Cabinet Office national accounts.</p>
    </section>
    <section class="card">
      <h2>Electricity, FY2023</h2>
      <canvas id="energy-donut" class="chart chart-short" height="200" aria-label="Energy mix donut chart"></canvas>
      <ul class="legend">
        ${ENERGY_MIX.map((e) => `<li><span class="swatch" style="background:${e.colour}"></span>${e.source} — <strong>${e.share}%</strong></li>`).join('')}
      </ul>
      <p class="note">Fossil fuels still generate about 72% of electricity; renewables about 19%. Source: ANRE.</p>
    </section>
  </div>
  <section class="card">
    <h2>Trade in goods, 2024</h2>
    <div class="trade-grid">
      <div class="trade-box"><p class="trade-label">Exports</p><p class="trade-value">¥${TRADE_2024.exports.toFixed(1)}tn</p><p class="note">${TRADE_2024.topExports}</p></div>
      <div class="trade-box"><p class="trade-label">Imports</p><p class="trade-value">¥${TRADE_2024.imports.toFixed(1)}tn</p><p class="note">${TRADE_2024.topImports}</p></div>
      <div class="trade-box deficit"><p class="trade-label">Balance</p><p class="trade-value">¥${TRADE_2024.balance.toFixed(1)}tn</p><p class="note">A deficit for the fourth year running, driven by energy import costs.</p></div>
    </div>
    <p class="chart-caption">Source: Ministry of Finance trade statistics.</p>
  </section>
  <section class="card">
    <h2>Economy in brief</h2>
    <div class="table-wrap"><table>
      <thead><tr><th>Indicator</th><th>Value</th><th>Year</th></tr></thead>
      <tbody>${ECONOMY_FACTS.map((f) => `<tr><td>${f.label}</td><td class="num">${f.value}</td><td>${f.year}</td></tr>`).join('')}</tbody>
    </table></div>
    <p class="chart-caption">GDP figures: IMF World Economic Outlook, Oct 2025. Debt and policy rate: Ministry of Finance; Bank of Japan.</p>
  </section>`;
}

const ECON_CHARTS = {
  growth: { draw: () => drawBarChart('econ-chart', ECONOMY_SERIES.growth, {}), caption: 'Real GDP growth, % per year, 2015–2024. Source: Cabinet Office.' },
  unemployment: { draw: () => drawLineChart('econ-chart', ECONOMY_SERIES.unemployment, {}), caption: 'Unemployment rate, annual average %, 2015–2024. Source: Statistics Bureau of Japan.' },
  inflation: { draw: () => drawBarChart('econ-chart', ECONOMY_SERIES.inflation, { colour: '#c73e2c' }), caption: 'Consumer price inflation, % per year, 2015–2024. Source: Statistics Bureau of Japan.' },
};

export function mountEconomy() {
  const buttons = document.querySelectorAll('#app [data-econ]');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const key = btn.getAttribute('data-econ');
      ECON_CHARTS[key].draw();
      document.getElementById('econ-caption').textContent = ECON_CHARTS[key].caption;
    });
  });
  ECON_CHARTS.growth.draw();
  drawHorizontalBars('sector-bars', SECTORS.map((s) => ({ label: s.name, value: s.share, valueText: s.share.toFixed(1) + '%', colour: s.name.startsWith('Services') ? '#2e3a87' : s.name.startsWith('Industry') ? '#7a86c2' : '#c73e2c' })), { labelWidth: 210 });
  drawDonut('energy-donut', ENERGY_MIX, '72% fossil');
}

export function renderSociety() {
  const s = SOCIETY;
  return `
  <section class="page-head">
    <p class="eyebrow">Society &amp; health</p>
    <h1>Long lives, few births</h1>
    <p class="lede">Japan lives longer than any other large country — 84.0 years at birth — and has fewer children than ever. In 2024, deaths outnumbered births by about 898,000.</p>
  </section>
  <section class="kpi-grid" aria-label="Society indicators">
    <article class="kpi"><p class="kpi-label">Life expectancy</p><p class="kpi-value">${s.lifeExpectancy.total.toFixed(1)} yrs</p><p class="kpi-note">Men ${s.lifeExpectancy.men.toFixed(1)} · Women ${s.lifeExpectancy.women.toFixed(1)}</p><p class="kpi-source">Source: MHLW, 2024</p></article>
    <article class="kpi"><p class="kpi-label">Fertility rate</p><p class="kpi-value">${s.fertility.toFixed(2)}</p><p class="kpi-note">Children per woman, 2024</p><p class="kpi-source">Source: MHLW</p></article>
    <article class="kpi"><p class="kpi-label">Births, 2024</p><p class="kpi-value">${s.births.toLocaleString('en-US')}</p><p class="kpi-note">Lowest on record</p><p class="kpi-source">Source: MHLW vital statistics</p></article>
    <article class="kpi"><p class="kpi-label">Deaths, 2024</p><p class="kpi-value">${s.deaths.toLocaleString('en-US')}</p><p class="kpi-note">Highest on record</p><p class="kpi-source">Source: MHLW vital statistics</p></article>
    <article class="kpi"><p class="kpi-label">Natural change</p><p class="kpi-value">${s.naturalChange.toLocaleString('en-US')}</p><p class="kpi-note">Births minus deaths, 2024</p><p class="kpi-source">Source: MHLW</p></article>
    <article class="kpi"><p class="kpi-label">Aged 65+</p><p class="kpi-value">${s.ageingRate.toFixed(1)}%</p><p class="kpi-note">Share of the population, 2024</p><p class="kpi-source">Source: Statistics Bureau</p></article>
  </section>
  <section class="card">
    <div class="card-head"><h2>Births against deaths</h2><span class="tag">people per year</span></div>
    <canvas id="births-deaths" class="chart" height="260" aria-label="Births and deaths chart"></canvas>
    <p class="chart-caption">Births (indigo) and deaths (vermilion) for selected years. The gap widened from about 285,000 in 2015 to about 898,000 in 2024. Source: MHLW vital statistics.</p>
  </section>
  <div class="two-col">
    <section class="card">
      <h2>Why births keep falling</h2>
      <ul class="bullets">
        <li><strong>Later marriage.</strong> The average age at first marriage is now about 31 for men and 29 for women, and about half of marriages in 2024 involved a partner over 30.</li>
        <li><strong>Fewer marriages.</strong> Roughly 500,000 couples married in 2024, down from about 700,000 a year in the 1990s.</li>
        <li><strong>Smaller families.</strong> The fertility rate of 1.20 is far below the 2.07 needed to hold the population steady without migration.</li>
      </ul>
    </section>
    <section class="card">
      <h2>Reading notes</h2>
      <ul class="bullets">
        <li>Life expectancy is a period measure: it describes a newborn's prospects if today's death rates held for a whole lifetime.</li>
        <li>Births and deaths here are vital-statistics counts for the calendar year, including Japanese nationals living abroad in some tallies — small differences between sources are normal.</li>
        <li>Marriage and divorce figures are approximate 2024 counts from the same MHLW release.</li>
      </ul>
      <p class="note">Figures: MHLW, Annual Vital Statistics, 2024.</p>
    </section>
  </div>`;
}

export function mountSociety() {
  const items = [];
  for (const row of BIRTHS_DEATHS) {
    items.push({ label: `Births ${row.year}`, value: row.births, valueText: row.births.toLocaleString('en-US'), colour: '#2e3a87' });
    items.push({ label: `Deaths ${row.year}`, value: row.deaths, valueText: row.deaths.toLocaleString('en-US'), colour: '#c73e2c' });
  }
  drawHorizontalBars('births-deaths', items, { labelWidth: 120 });
}

export function renderData() {
  return `
  <section class="page-head">
    <p class="eyebrow">Data &amp; sources</p>
    <h1>Every table, in one place</h1>
    <p class="lede">All the figures on this site, with their years and sources. Use the search box to filter every table at once.</p>
  </section>
  <section class="card">
    <label class="filter-label big">Search all tables <input id="data-search" type="search" placeholder="Try “Tokyo”, “2024”, “trade” or “fertility”…" aria-label="Search all tables"></label>
    <p class="note" id="data-count"></p>
  </section>
  <section class="card" data-table-block>
    <h2>Population, 2010–2024 (millions)</h2>
    <div class="table-wrap"><table class="data-table">
      <thead><tr><th>Year</th><th>Population (m)</th><th>Change on year before</th></tr></thead>
      <tbody>${POPULATION_SERIES.map((p, i) => `<tr><td>${p.year}</td><td class="num">${p.value.toFixed(1)}</td><td class="num">${i === 0 ? '—' : (p.value - POPULATION_SERIES[i - 1].value).toFixed(1)}</td></tr>`).join('')}</tbody>
    </table></div>
    <p class="chart-caption">Source: Statistics Bureau of Japan.</p>
  </section>
  <section class="card" data-table-block>
    <h2>Top 10 prefectures, 2024</h2>
    <div class="table-wrap"><table class="data-table">
      <thead><tr><th>Prefecture</th><th>Capital</th><th>Region</th><th>Population (m)</th><th>Share</th><th>Density / km²</th></tr></thead>
      <tbody>${PREFECTURES.map((p) => `<tr><td>${p.name}</td><td>${p.capital}</td><td>${p.region}</td><td class="num">${p.population.toFixed(2)}</td><td class="num">${p.share.toFixed(1)}%</td><td class="num">${p.density.toLocaleString('en-US')}</td></tr>`).join('')}</tbody>
    </table></div>
    <p class="chart-caption">Source: Statistics Bureau of Japan; Geospatial Information Authority of Japan.</p>
  </section>
  <section class="card" data-table-block>
    <h2>Economy in brief</h2>
    <div class="table-wrap"><table class="data-table">
      <thead><tr><th>Indicator</th><th>Value</th><th>Year</th></tr></thead>
      <tbody>${ECONOMY_FACTS.map((f) => `<tr><td>${f.label}</td><td class="num">${f.value}</td><td>${f.year}</td></tr>`).join('')}</tbody>
    </table></div>
    <p class="chart-caption">Source: IMF WEO Oct 2025; Cabinet Office; Ministry of Finance; Bank of Japan.</p>
  </section>
  <section class="card" data-table-block>
    <h2>Births and deaths (selected years)</h2>
    <div class="table-wrap"><table class="data-table">
      <thead><tr><th>Year</th><th>Births</th><th>Deaths</th><th>Natural change</th></tr></thead>
      <tbody>${BIRTHS_DEATHS.map((r) => `<tr><td>${r.year}</td><td class="num">${r.births.toLocaleString('en-US')}</td><td class="num">${r.deaths.toLocaleString('en-US')}</td><td class="num">${(r.births - r.deaths).toLocaleString('en-US')}</td></tr>`).join('')}</tbody>
    </table></div>
    <p class="chart-caption">Source: MHLW vital statistics.</p>
  </section>
  <section class="card" data-table-block>
    <h2>Sources</h2>
    <div class="table-wrap"><table class="data-table">
      <thead><tr><th>Source</th><th>What it supplied</th><th>Site</th></tr></thead>
      <tbody>${SOURCES.map((s) => `<tr><td>${s.name}</td><td>${s.what}</td><td>${s.url}</td></tr>`).join('')}</tbody>
    </table></div>
    <p class="note">Figures are rounded and approximate; where official releases revise a number, the latest release wins. See About for the method and the limits.</p>
  </section>`;
}

export function mountData() {
  const input = document.getElementById('data-search');
  const count = document.getElementById('data-count');
  const rows = Array.from(document.querySelectorAll('#app .data-table tbody tr'));
  const blocks = Array.from(document.querySelectorAll('#app [data-table-block]'));
  function apply() {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    rows.forEach((tr) => {
      const hit = !q || tr.textContent.toLowerCase().includes(q);
      tr.style.display = hit ? '' : 'none';
      if (hit) shown += 1;
    });
    blocks.forEach((b) => {
      const visible = Array.from(b.querySelectorAll('tbody tr')).some((tr) => tr.style.display !== 'none');
      b.style.display = visible ? '' : 'none';
    });
    count.textContent = q ? `${shown} row${shown === 1 ? '' : 's'} match “${input.value.trim()}” across ${rows.length} rows.` : `${rows.length} rows across ${blocks.length} tables.`;
  }
  input.addEventListener('input', apply);
  apply();
}

export function renderAbout() {
  return `
  <section class="page-head">
    <p class="eyebrow">About</p>
    <h1>How this site is made</h1>
    <p class="lede">Japan in Figures is an independent, original reference site. It is not affiliated with any government agency, and it copies no other site's design, text or images.</p>
  </section>
  <section class="card">
    <h2>Method</h2>
    <ul class="bullets">
      <li><strong>One country, one year at a time.</strong> Every figure carries its year; headline figures are for 2024 unless the label says otherwise.</li>
      <li><strong>Official sources first.</strong> Population, prices and labour figures come from the Statistics Bureau of Japan; births, deaths and fertility from MHLW; trade from the Ministry of Finance; GDP from the IMF's October 2025 World Economic Outlook.</li>
      <li><strong>Rounded on purpose.</strong> Figures are rounded to the precision a general reader needs — population to 0.1 million, prefectures to 0.01 million — and marked approximate where sources disagree in the last digit.</li>
      <li><strong>Drawn, not fetched.</strong> Every chart is drawn in the browser from the site's own data files. The site makes no network requests and loads no library.</li>
    </ul>
  </section>
  <section class="card">
    <h2>Limits — read before you quote</h2>
    <ul class="bullets">
      <li>Population figures are estimates as of 1 October each year; census years may revise them.</li>
      <li>GDP per person is nominal and in US dollars, so exchange-rate moves change it even when nothing in Japan changes.</li>
      <li>Prefecture populations and densities are 2024 estimates; densities use land area from the Geospatial Information Authority.</li>
      <li>Energy shares are for fiscal year 2023 and are approximate; the mix changes as nuclear plants restart and renewables grow.</li>
      <li>Marriage and divorce counts are rounded approximations from the same MHLW release as the births and deaths.</li>
    </ul>
  </section>
  <section class="card">
    <h2>Using the figures</h2>
    <p>Figures may be quoted with attribution to the source named beside them. For anything that matters — a report, a lesson, a business decision — check the source publication itself; this site is a starting point, not the record.</p>
    <p class="note">Japan in Figures · Updated November 2026 · All data files live under app/; the site works offline.</p>
  </section>`;
}

export function mountAbout() {}
