// router.js — hash routing and control wiring for DeshStats. Routes:
//   #/            overview dashboard
//   #/population  people, divisions table, cities
//   #/economy     GDP, growth, inflation, jobs
//   #/health      health, education, connectivity
//   #/trade       exports, imports, remittance
//   #/divisions  division explorer and compare

import {
  renderOverview, renderPopulation, renderEconomy, renderHealth,
  renderTrade, renderDivisions,
} from './views.js';

export const ROUTES = [
  { hash: '#/', label: 'Overview', render: renderOverview },
  { hash: '#/population', label: 'Population', render: renderPopulation },
  { hash: '#/economy', label: 'Economy', render: renderEconomy },
  { hash: '#/health', label: 'Health & Education', render: renderHealth },
  { hash: '#/trade', label: 'Trade & Remittance', render: renderTrade },
  { hash: '#/divisions', label: 'Divisions', render: renderDivisions },
];

// Per-page control state, kept across re-renders within one visit.
export const state = {
  year: 2025,
  chartMode: 'bar',
  query: '',
  sortKey: 'population',
  sortDir: 'desc',
  citySortKey: 'population',
  citySortDir: 'desc',
  division: 'Dhaka',
  compareA: 'Dhaka',
  compareB: 'Chattogram',
};

function currentRoute() {
  const hash = window.location.hash || '#/';
  return ROUTES.find((r) => r.hash === hash) ?? ROUTES[0];
}

function renderNav(activeHash) {
  document.querySelectorAll('.main-nav a').forEach((a) => {
    if (a.getAttribute('href') === activeHash) a.classList.add('active');
    else a.classList.remove('active');
  });
}

function wireControls(route) {
  const app = document.getElementById('app');

  const yearSelect = document.getElementById('year-select');
  if (yearSelect) {
    yearSelect.addEventListener('change', () => {
      state.year = Number(yearSelect.value);
      render();
    });
  }

  app.querySelectorAll('[data-chart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.chartMode = btn.dataset.chart;
      render();
    });
  });

  const search = document.getElementById('indicator-search');
  if (search) {
    search.addEventListener('input', () => {
      state.query = search.value;
      // Re-render keeps the search box focused at the end; render(true)
      // restores focus and the caret after rebuilding the rows.
      render(true);
    });
  }

  app.querySelectorAll('button.sort').forEach((btn) => {
    btn.addEventListener('click', () => {
      const table = btn.dataset.table;
      const key = btn.dataset.key;
      if (table === 'div') {
        if (state.sortKey === key) state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
        else { state.sortKey = key; state.sortDir = key === 'name' ? 'asc' : 'desc'; }
      } else {
        if (state.citySortKey === key) state.citySortDir = state.citySortDir === 'asc' ? 'desc' : 'asc';
        else { state.citySortKey = key; state.citySortDir = key === 'name' ? 'asc' : 'desc'; }
      }
      render();
    });
  });

  const divisionSelect = document.getElementById('division-select');
  if (divisionSelect) {
    divisionSelect.addEventListener('change', () => {
      state.division = divisionSelect.value;
      render();
    });
  }
  const compareA = document.getElementById('compare-a');
  if (compareA) {
    compareA.addEventListener('change', () => { state.compareA = compareA.value; render(); });
  }
  const compareB = document.getElementById('compare-b');
  if (compareB) {
    compareB.addEventListener('change', () => { state.compareB = compareB.value; render(); });
  }
}

export function render(keepFocus = false) {
  const route = currentRoute();
  const app = document.getElementById('app');
  const activeId = keepFocus ? document.activeElement?.id : null;
  const caret = keepFocus && document.activeElement?.selectionStart != null
    ? document.activeElement.selectionStart : null;
  app.innerHTML = route.render(state);
  renderNav(route.hash);
  wireControls(route);
  if (keepFocus && activeId) {
    const el = document.getElementById(activeId);
    if (el) {
      el.focus();
      if (caret != null && el.setSelectionRange) {
        try { el.setSelectionRange(caret, caret); } catch { /* input type */ }
      }
    }
  }
  window.scrollTo(0, 0);
}

export function startRouter() {
  window.addEventListener('hashchange', () => render());
  render();
}
