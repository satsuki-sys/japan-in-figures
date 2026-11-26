// Japan in Figures — hash router. One page per route; every link is a hash link,
// so the site works from a plain static server or a file, with no build step.
import { NAV } from './data.js';
import { renderOverview, mountOverview, renderPopulation, mountPopulation, renderEconomy, mountEconomy, renderSociety, mountSociety, renderData, mountData, renderAbout, mountAbout } from './views.js';

const PAGES = {
  overview: { render: renderOverview, mount: mountOverview, title: 'Overview' },
  population: { render: renderPopulation, mount: mountPopulation, title: 'Population' },
  economy: { render: renderEconomy, mount: mountEconomy, title: 'Economy' },
  society: { render: renderSociety, mount: mountSociety, title: 'Society & health' },
  data: { render: renderData, mount: mountData, title: 'Data & sources' },
  about: { render: renderAbout, mount: mountAbout, title: 'About' },
};

const app = document.getElementById('app');
const nav = document.getElementById('site-nav');

nav.innerHTML = NAV.map((item) => `<a class="nav-link" href="#/${item.route}" data-route="${item.route}">${item.label}</a>`).join('');

function routeFromHash() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return PAGES[hash] ? hash : 'overview';
}

function render() {
  const route = routeFromHash();
  const page = PAGES[route];
  app.innerHTML = page.render();
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.classList.toggle('current', link.getAttribute('data-route') === route);
    if (link.getAttribute('data-route') === route) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.title = `${page.title} · Japan in Figures`;
  page.mount();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
