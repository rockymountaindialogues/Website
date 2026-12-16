/** Hash navigation keeps both pages and the Partners section directly linkable. */
const routes = {
  '#about': { page: 'about', navigation: 'about', title: 'About' },
  '#conference': { page: 'conference', navigation: 'conference', title: '2027 Conference' },
  '#partners': {
    page: 'about',
    navigation: 'partners',
    title: 'Partners',
    section: 'partners',
  },
  '#notify': {
    navigation: 'notify',
    title: 'Get updates',
    section: 'notify',
  },
};

const pages = document.querySelectorAll('.page');
const navigationLinks = document.querySelectorAll('[data-nav]');

function renderRoute() {
  const route = routes[window.location.hash] ?? routes['#about'];
  const activePage = route.page ?? document.querySelector('.page.active')?.id ?? 'about';

  for (const page of pages) {
    page.classList.toggle('active', page.id === activePage);
  }

  for (const link of navigationLinks) {
    const active = link.dataset.nav === route.navigation;
    link.classList.toggle('active', active);

    if (active) {
      link.setAttribute('aria-current', route.section ? 'location' : 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  }

  document.title = `${route.title} | Rocky Mountain Dialogues`;

  if (route.section) {
    document.getElementById(route.section).scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }
}

window.addEventListener('hashchange', renderRoute);
renderRoute();
