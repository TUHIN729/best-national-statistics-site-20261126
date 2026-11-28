// views.js — one render function per page of DeshStats. Each returns HTML;
// router.js puts it on the page and wires the controls up afterwards.

import {
  META, PEOPLE, DIVISIONS, CITIES, GDP_SERIES, GROWTH_SERIES,
  INFLATION_SERIES, ECONOMY, SECTORS, WELLBEING, TRADE_SERIES,
  REMITTANCE_SERIES, TRADE, EXPORT_MIX, POPULATION_SERIES, indicatorIndex,
} from './data.js';
import { barChart, lineChart, groupedBarChart, donutChart, rankBars, fmt } from './charts.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function kpi(item, tone = '') {
  return `<div class="kpi ${tone}"><div class="k-label">${esc(item.label)}</div>`
    + `<div class="k-value">${esc(item.value)}</div>`
    + (item.note ? `<div class="k-note">${esc(item.note)}</div>` : '')
    + `<div class="k-src">${esc(item.source)} · ${esc(String(item.year))}</div></div>`;
}

function sourceLine(text) {
  return `<p class="source-note">${esc(text)}</p>`;
}

export function sortRows(rows, key, dir) {
  const sorted = [...rows];
  sorted.sort((a, b) => {
    const av = a[key];
    const bv = b[key];
    if (typeof av === 'number' && typeof bv === 'number') return dir === 'asc' ? av - bv : bv - av;
    return dir === 'asc' ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
  });
  return sorted;
}

// ---------- Overview ----------
export function renderOverview(state) {
  const year = state.year;
  const pop = POPULATION_SERIES.find((p) => p.year === year) ?? POPULATION_SERIES.at(-1);
  const gdp = [...GDP_SERIES].reverse().find((g) => g.year <= year) ?? GDP_SERIES.at(-1);
  const popPoints = POPULATION_SERIES.map((p) => ({ label: String(p.year), value: p.value }));
  const chart = state.chartMode === 'line'
    ? lineChart(popPoints, { unit: 'million people' })
    : barChart(popPoints, { unit: 'million people' });
  const yearOptions = POPULATION_SERIES.map((p) =>
    `<option value="${p.year}"${p.year === year ? ' selected' : ''}>${p.year}</option>`).join('');

  return `<h1>Bangladesh in numbers</h1>
  <p class="lede">One page for the figures people actually look up: how many people live
  here, how big the economy is, how healthy and connected the country is, and
  what it buys and sells. Every number names its source and its year.</p>

  <div class="controls">
    <label for="year-select">Year</label>
    <select id="year-select">${yearOptions}</select>
    <span class="small muted">The cards below follow the year you pick.</span>
  </div>

  <div class="kpi-grid">
    ${kpi({ label: 'Population', value: pop.value + ' million', year: pop.year, source: pop.source, note: '8th largest in the world' })}
    ${kpi({ label: 'GDP', value: '$' + gdp.value + ' billion', year: gdp.year, source: gdp.source, note: 'Current US dollars' }, 'gold')}
    ${kpi({ label: 'GDP per person', value: '$2,597', year: 2025, source: 'World Bank, World Development Indicators', note: 'PPP: $9,647 (2024)' })}
    ${kpi({ label: 'Life expectancy', value: '74.9 years', year: 2024, source: 'World Bank, World Development Indicators', note: 'Up from 68 years in 2010' }, 'red')}
    ${kpi({ label: 'Inflation', value: '8.8%', year: 2025, source: 'World Bank, World Development Indicators', note: 'Consumer prices' })}
    ${kpi({ label: 'Remittance', value: '$30.3 billion', year: 'FY25', source: 'Bangladesh Bank', note: 'Record year, up 26.8%' }, 'gold')}
  </div>

  <div class="two-col">
    <section class="card chart-box">
      <h3>Population, 2021–2025</h3>
      <div class="controls">
        <span class="toggle-group" role="group" aria-label="Chart type">
          <button type="button" data-chart="bar" aria-pressed="${state.chartMode !== 'line'}">Bars</button>
          <button type="button" data-chart="line" aria-pressed="${state.chartMode === 'line'}">Line</button>
        </span>
      </div>
      ${chart}
      ${sourceLine('World Bank, World Development Indicators (2025); Bangladesh Bureau of Statistics (2021–2023); Destatis (2024). Millions of people, mid-year estimates.')}
    </section>
    <section class="card chart-box">
      <h3>GDP, current US dollars</h3>
      ${barChart(GDP_SERIES.map((g) => ({ label: String(g.year), value: g.value })), { colour: '#c9a227', unit: 'US$ billion' })}
      ${sourceLine('World Bank, World Development Indicators (2015, 2025); CIA World Factbook 2025 (2024). The economy has more than doubled since 2015.')}
    </section>
  </div>

  <section class="card">
    <h3>Find any indicator</h3>
    <div class="controls">
      <span class="search-box"><input type="search" id="indicator-search" placeholder="Search, e.g. literacy, exports, mobile…" aria-label="Search indicators" value="${esc(state.query || '')}"></span>
    </div>
    <div class="table-wrap"><table>
      <thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead>
      <tbody id="indicator-rows">${indicatorRows(state.query || '')}</tbody>
    </table></div>
  </section>

  <p class="source-note">Country: ${esc(META.country)} · Capital: ${esc(META.capital)} · Currency: ${esc(META.currency)} · Area: ${fmt(META.areaKm2)} km². Figures updated ${esc(META.updated)}.</p>`;
}

function indicatorRows(query) {
  const q = query.trim().toLowerCase();
  const rows = indicatorIndex().filter((r) =>
    !q || r.label.toLowerCase().includes(q) || r.section.toLowerCase().includes(q)
      || r.source.toLowerCase().includes(q));
  if (!rows.length) return '<tr><td colspan="4" class="empty">No indicator matches that search.</td></tr>';
  return rows.map((r) => `<tr><td><strong>${esc(r.label)}</strong><br><span class="small muted">${esc(r.section)}</span></td><td><strong>${esc(r.value)}</strong>${r.note ? `<br><span class="small muted">${esc(r.note)}</span>` : ''}</td><td>${esc(String(r.year))}</td><td class="small">${esc(r.source)}</td></tr>`).join('');
}

// ---------- Population ----------
export function renderPopulation(state) {
  const rows = sortRows(DIVISIONS, state.sortKey || 'population', state.sortDir || 'desc');
  const arrow = (key) => (state.sortKey === key ? (state.sortDir === 'asc' ? ' ▲' : ' ▼') : '');
  const cityRows = sortRows(CITIES, state.citySortKey || 'population', state.citySortDir || 'desc');
  const cityArrow = (key) => (state.citySortKey === key ? (state.citySortDir === 'asc' ? ' ▲' : ' ▼') : '');

  return `<h1>Population</h1>
  <p class="lede">175.7 million people in 2025 — the world's 8th largest population, living
  on 147,570 km². Growth has slowed to 1.2% a year and a third of the country
  now lives in towns and cities.</p>

  <div class="kpi-grid">
    ${PEOPLE.slice(0, 3).map((p) => kpi(p)).join('')}
    ${kpi(PEOPLE[3], 'gold')}
    ${kpi(PEOPLE[4])}
    ${kpi(PEOPLE[5], 'red')}
  </div>

  <section class="card chart-box">
    <h3>People by division — Census 2022</h3>
    ${rankBars(DIVISIONS.map((d) => ({ name: d.name, value: d.population })), { unit: '' })}
    ${sourceLine('Population and Housing Census 2022, Bangladesh Bureau of Statistics (adjusted populations). Dhaka division alone holds 45.6 million people — more than a quarter of the country.')}
  </section>

  <section class="card">
    <h3>Divisions — sort the table</h3>
    <div class="table-wrap"><table>
      <thead><tr>
        <th><button type="button" class="sort" data-table="div" data-key="name">Division${arrow('name')}</button></th>
        <th class="num"><button type="button" class="sort" data-table="div" data-key="population">Population${arrow('population')}</button></th>
        <th class="num"><button type="button" class="sort" data-table="div" data-key="districts">Districts${arrow('districts')}</button></th>
        <th class="num"><button type="button" class="sort" data-table="div" data-key="upazilas">Upazilas${arrow('upazilas')}</button></th>
        <th>Capital</th>
      </tr></thead>
      <tbody>${rows.map((d) => `<tr><td><strong>${esc(d.name)}</strong></td><td class="num">${fmt(d.population)}</td><td class="num">${d.districts}</td><td class="num">${d.upazilas}</td><td>${esc(d.capital)}</td></tr>`).join('')}</tbody>
    </table></div>
    ${sourceLine('Population and Housing Census 2022, Bangladesh Bureau of Statistics; administrative units from the Local Government Division, December 2022.')}
  </section>

  <section class="card">
    <h3>Largest cities</h3>
    <div class="table-wrap"><table>
      <thead><tr>
        <th><button type="button" class="sort" data-table="city" data-key="name">City${cityArrow('name')}</button></th>
        <th><button type="button" class="sort" data-table="city" data-key="division">Division${cityArrow('division')}</button></th>
        <th class="num"><button type="button" class="sort" data-table="city" data-key="population">Population${cityArrow('population')}</button></th>
      </tr></thead>
      <tbody>${cityRows.map((c) => `<tr><td><strong>${esc(c.name)}</strong></td><td>${esc(c.division)}</td><td class="num">${fmt(c.population)}</td></tr>`).join('')}</tbody>
    </table></div>
    ${sourceLine('CIA World Factbook, 2025 edition. Dhaka city proper counts about 10.3 million; the wider metro area is far larger.')}
  </section>`;
}

// ---------- Economy ----------
export function renderEconomy(state) {
  const growthChart = state.chartMode === 'bar'
    ? barChart(GROWTH_SERIES.map((g) => ({ label: String(g.year), value: g.value })), { unit: '%', colour: '#0b5d3b' })
    : lineChart(GROWTH_SERIES.map((g) => ({ label: String(g.year), value: g.value })), { unit: '%', colour: '#0b5d3b' });
  return `<h1>Economy</h1>
  <p class="lede">A $456 billion economy in 2025 — the 36th largest — built largely on
  garments, remittance and a young workforce. Growth has cooled to 3.5% while
  inflation eases from its 2024 peak.</p>

  <div class="kpi-grid">
    ${ECONOMY.slice(0, 3).map((e) => kpi(e)).join('')}
    ${kpi(ECONOMY[3], 'red')}
    ${kpi(ECONOMY[4])}
    ${kpi(ECONOMY[5], 'gold')}
  </div>

  <div class="two-col">
    <section class="card chart-box">
      <h3>GDP growth, % a year</h3>
      <div class="controls">
        <span class="toggle-group" role="group" aria-label="Chart type">
          <button type="button" data-chart="line" aria-pressed="${state.chartMode !== 'bar'}">Line</button>
          <button type="button" data-chart="bar" aria-pressed="${state.chartMode === 'bar'}">Bars</button>
        </span>
      </div>
      ${growthChart}
      ${sourceLine('World Bank, World Development Indicators. Growth averaged over 6% a year in the 2010s; the slowdown since 2023 reflects high inflation and weak investment.')}
    </section>
    <section class="card chart-box">
      <h3>Inflation, consumer prices</h3>
      ${barChart(INFLATION_SERIES.map((g) => ({ label: String(g.year), value: g.value })), { unit: '%', colour: '#d21f3c' })}
      ${sourceLine('World Bank, World Development Indicators (2025); IMF via World Bank (2024). Prices rose fastest in 2024 and are now coming down.')}
    </section>
  </div>

  <section class="card">
    <h3>Who works where — share of employment, 2023</h3>
    <div class="donut-wrap">
      ${donutChart(SECTORS, { centre: '77.4m' })}
      <ul class="legend-list">
        ${SECTORS.map((s) => `<li><span class="swatch" style="background:${s.colour}"></span><strong>${esc(s.name)}</strong> — ${s.share}% of workers</li>`).join('')}
      </ul>
    </div>
    ${sourceLine('World Bank / ILO modelled estimates, 2023. Agriculture still employs over a third of workers while producing a far smaller share of output.')}
  </section>

  <section class="card">
    <h3>The economy at a glance</h3>
    <div class="table-wrap"><table>
      <thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead>
      <tbody>${ECONOMY.map((e) => `<tr><td><strong>${esc(e.label)}</strong></td><td><strong>${esc(e.value)}</strong>${e.note ? `<br><span class="small muted">${esc(e.note)}</span>` : ''}</td><td>${esc(String(e.year))}</td><td class="small">${esc(e.source)}</td></tr>`).join('')}</tbody>
    </table></div>
  </section>`;
}

// ---------- Health & education ----------
export function renderHealth() {
  const access = WELLBEING.slice(2).map((w) => ({
    name: w.label.replace('Households with a mobile phone', 'Households with a phone'),
    value: parseFloat(w.value),
  }));
  return `<h1>Health &amp; education</h1>
  <p class="lede">Bangladeshis now live 74.9 years on average — up nearly seven years since
  2010 — and four in five adults can read. Nearly every household has
  electricity and a mobile phone.</p>

  <div class="kpi-grid">
    ${WELLBEING.map((w, i) => kpi(w, i === 1 ? 'gold' : i === 4 ? 'red' : '')).join('')}
  </div>

  <section class="card chart-box">
    <h3>Access, % of people or households</h3>
    ${barChart(access, { unit: '%', colour: '#0b5d3b' })}
    ${sourceLine('World Bank, World Development Indicators (2024); Bangladesh Bureau of Statistics (2025). Internet use is the laggard: only about half the population is online, though 129.7 million internet subscriptions were active in December 2025 (BTRC).')}
  </section>

  <section class="card">
    <h3>What the numbers mean</h3>
    <p><strong>Life expectancy 74.9 years (2024).</strong> The gain since 2010 comes
    from falling child mortality, better nutrition and wider health coverage —
    the WHO universal health coverage index stands at 54 out of 100 (2023).</p>
    <p><strong>Adult literacy 79.0% (2022).</strong> Literacy has climbed steadily
    with near-universal primary enrolment; the gap is now mostly among older
    rural adults.</p>
    <p><strong>Electricity 99.5% (2024).</strong> Grid access is effectively
    universal; 98.9% of households hold a connection (BBS, 2025).</p>
    <p><strong>Mobile 108 subscriptions per 100 people (2024).</strong> 185.9
    million mobile subscribers were active in December 2025 (BTRC) — more
    subscriptions than people, as many carry two SIMs.</p>
    ${sourceLine('Sources: World Bank, World Development Indicators; Bangladesh Bureau of Statistics, Statistical Pocketbook 2025; Bangladesh Telecommunication Regulatory Commission; WHO.')}
  </section>`;
}

// ---------- Trade & remittance ----------
export function renderTrade(state) {
  const remChart = state.chartMode === 'bar'
    ? barChart(REMITTANCE_SERIES.map((r) => ({ label: r.year, value: r.value })), { unit: 'US$ billion', colour: '#c9a227' })
    : lineChart(REMITTANCE_SERIES.map((r) => ({ label: r.year, value: r.value })), { unit: 'US$ billion', colour: '#c9a227' });
  return `<h1>Trade &amp; remittance</h1>
  <p class="lede">Bangladesh sells the world clothes and buys fuel, machinery and food — and
  the money its workers abroad send home, $30.3 billion in FY25, is now worth
  almost two-thirds of export earnings.</p>

  <div class="kpi-grid">
    ${TRADE.slice(0, 3).map((t) => kpi(t)).join('')}
    ${kpi(TRADE[3], 'gold')}
    ${kpi(TRADE[4])}
    ${kpi(TRADE[5], 'red')}
  </div>

  <section class="card chart-box">
    <h3>Exports vs imports, US$ billion</h3>
    ${groupedBarChart(TRADE_SERIES, [
      { key: 'exports', name: 'Exports', colour: '#0b5d3b' },
      { key: 'imports', name: 'Imports', colour: '#d21f3c' },
    ], { unit: 'US$ billion' })}
    ${sourceLine('Bangladesh Bank. The FY23 export figure uses the National Board of Revenue revised count — a data break, not a collapse. The import bill was cut sharply in FY23–FY24, then rose again in FY25.')}
  </section>

  <div class="two-col">
    <section class="card chart-box">
      <h3>Remittance, US$ billion</h3>
      <div class="controls">
        <span class="toggle-group" role="group" aria-label="Chart type">
          <button type="button" data-chart="line" aria-pressed="${state.chartMode !== 'bar'}">Line</button>
          <button type="button" data-chart="bar" aria-pressed="${state.chartMode === 'bar'}">Bars</button>
        </span>
      </div>
      ${remChart}
      ${sourceLine('Bangladesh Bank. FY25 was a record: $30.33 billion, up 26.8%, helped by a steadier exchange rate and a crackdown on informal channels. March 2025 alone brought $3.29 billion.')}
    </section>
    <section class="card">
      <h3>What Bangladesh exports</h3>
      <div class="donut-wrap">
        ${donutChart(EXPORT_MIX, { centre: '$48.3bn' })}
        <ul class="legend-list">
          ${EXPORT_MIX.map((s) => `<li><span class="swatch" style="background:${s.colour}"></span><strong>${esc(s.name)}</strong> — $${s.value}bn</li>`).join('')}
        </ul>
      </div>
      ${sourceLine('Bangladesh Bank, FY25. Ready-made garments are 81.4% of exports — the economy’s biggest concentration risk.')}
    </section>
  </div>

  <section class="card">
    <h3>Trade at a glance</h3>
    <div class="table-wrap"><table>
      <thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead>
      <tbody>${TRADE.map((t) => `<tr><td><strong>${esc(t.label)}</strong></td><td><strong>${esc(t.value)}</strong>${t.note ? `<br><span class="small muted">${esc(t.note)}</span>` : ''}</td><td>${esc(String(t.year))}</td><td class="small">${esc(t.source)}</td></tr>`).join('')}</tbody>
    </table></div>
    ${sourceLine('All figures: Bangladesh Bank. Fiscal years run July to June.')}
  </section>`;
}

// ---------- Divisions explorer ----------
export function renderDivisions(state) {
  const selected = DIVISIONS.find((d) => d.name === state.division) ?? DIVISIONS[0];
  const total = DIVISIONS.reduce((a, d) => a + d.population, 0);
  const share = ((selected.population / total) * 100).toFixed(1);
  const a = DIVISIONS.find((d) => d.name === state.compareA) ?? DIVISIONS[0];
  const b = DIVISIONS.find((d) => d.name === state.compareB) ?? DIVISIONS[1];
  const options = (current) => DIVISIONS.map((d) =>
    `<option value="${esc(d.name)}"${d.name === current ? ' selected' : ''}>${esc(d.name)}</option>`).join('');

  const compareCard = (d) => `<div class="card">
    <h3>${esc(d.name)}</h3>
    <p class="big-stat">${fmt(d.population)}</p>
    <p class="muted">people · ${((d.population / total) * 100).toFixed(1)}% of Bangladesh</p>
    <p>${d.districts} districts · ${d.upazilas} upazilas<br>Capital: ${esc(d.capital)}</p>
  </div>`;

  return `<h1>Divisions explorer</h1>
  <p class="lede">Bangladesh has 8 divisions, 64 districts and 495 upazilas. Pick a division
  to see its size, or put two side by side.</p>

  <section class="card">
    <h3>Pick a division</h3>
    <div class="controls">
      <label for="division-select">Division</label>
      <select id="division-select">${options(selected.name)}</select>
    </div>
    <p class="big-stat">${fmt(selected.population)} people</p>
    <p><strong>${esc(selected.name)}</strong> holds ${share}% of the country, across
    ${selected.districts} districts and ${selected.upazilas} upazilas. Its capital
    is ${esc(selected.capital)}.</p>
    <p class="source-note">Population and Housing Census 2022, Bangladesh Bureau of Statistics (adjusted populations).</p>
  </section>

  <section class="card chart-box">
    <h3>All divisions by population</h3>
    ${rankBars(DIVISIONS.map((d) => ({ name: d.name, value: d.population })))}
    ${sourceLine('Population and Housing Census 2022, Bangladesh Bureau of Statistics.')}
  </section>

  <section class="card">
    <h3>Compare two divisions</h3>
    <div class="controls">
      <label for="compare-a">First</label>
      <select id="compare-a">${options(a.name)}</select>
      <label for="compare-b">Second</label>
      <select id="compare-b">${options(b.name)}</select>
    </div>
    ${a.name === b.name
      ? '<p class="empty">Pick two different divisions to compare them.</p>'
      : `<div class="compare-grid">${compareCard(a)}${compareCard(b)}</div>
         <p>${esc(a.name)} is <strong>${(a.population / b.population).toFixed(1)}×</strong> the size of ${esc(b.name)}
         (${fmt(Math.abs(a.population - b.population))} more people), with
         ${Math.abs(a.districts - b.districts)} ${a.districts >= b.districts ? 'more' : 'fewer'} districts.</p>`}
  </section>`;
}
