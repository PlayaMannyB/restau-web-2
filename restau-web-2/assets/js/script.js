'use strict';

/**
 * Alab — Modern Filipino Hearth & Kitchen
 * Interactive Menu, Reservations, Modals, and localStorage Persistence
 * Engineered by Manuel Babaran
 */

const STORAGE_KEYS = {
  favorites: 'alab_menu_favorites_v1',
  reservations: 'alab_reservations_v1',
  newsletter: 'alab_newsletter_v1',
  eventRsvps: 'alab_event_rsvps_v1',
};

const MENU_ITEMS = [
  {
    id: 'kilawin-tanigue',
    name: 'Kilawin na Tanigue',
    category: 'Starters & Kinilaw',
    price: 540,
    featured: true,
    tags: ['signature', 'seafood'],
    kicker: 'Coastal Signature · Seafood',
    image: './assets/images/menu-1.png',
    desc: 'Line-caught Palawan Spanish mackerel cured in Negros cane vinegar, calamansi, green mango, and toasted coconut cream.',
    origin: 'Coron & Negros Occidental',
    pairing: 'Sampaguita & Lambanog Highball',
    allergens: 'Fish, Coconut',
  },
  {
    id: 'wood-fired-kare-kare',
    name: 'Wood-Fired Wagyu Kare-Kare',
    category: 'Wood-Fire Mains',
    price: 1680,
    featured: true,
    tags: ['signature'],
    kicker: "Chef's Signature · Hearth",
    image: './assets/images/menu-4.png',
    desc: 'Ember-seared beef short rib in roasted peanut-annatto jus, charred pechay, pickled eggplant, and house-aged bagoong.',
    origin: 'Batangas & Pampanga',
    pairing: 'Aged Sugarcane Rum Old Fashioned',
    allergens: 'Peanuts, Crustaceans (on the side)',
  },
  {
    id: 'kesong-puti-croquette',
    name: 'Smoked Tinapa & Kesong Puti Croquette',
    category: 'Starters & Kinilaw',
    price: 460,
    featured: false,
    tags: ['seafood'],
    kicker: 'Laguna Dairy · Crisp',
    image: './assets/images/menu-2.png',
    desc: 'Crisp warm carabao milk cheese croquettes folded with smoked mackerel flakes and roasted garlic calamansi aioli.',
    origin: 'Santa Cruz, Laguna',
    pairing: 'Chilled Calamansi Pilsner',
    allergens: 'Dairy, Fish, Gluten',
  },
  {
    id: 'pako-salted-egg',
    name: 'Ensaladang Pako & Salted Duck Egg',
    category: 'Starters & Kinilaw',
    price: 390,
    featured: true,
    tags: ['vegetarian'],
    kicker: 'Vegetarian · Seasonal',
    image: './assets/images/menu-3.png',
    desc: 'Wild Quezon fiddlehead ferns tossed with heirloom cherry tomatoes, cured red duck egg, and Batangas shallot vinaigrette.',
    origin: 'Lucban, Quezon & Pateros',
    pairing: 'Pomelo & Calamansi Soda',
    allergens: 'Egg',
  },
  {
    id: 'inihaw-lapu-lapu',
    name: 'Inihaw na Lapu-Lapu in Banana Leaf',
    category: 'Wood-Fire Mains',
    price: 1350,
    featured: true,
    tags: ['seafood', 'signature'],
    kicker: 'Whole Fish · Seafood',
    image: './assets/images/menu-6.png',
    desc: 'Fresh reef grouper stuffed with lemongrass, ginger, and native tomatoes, grilled over sampaloc wood coals.',
    origin: 'Zamboanga & Palawan',
    pairing: 'Crisp Sauvignon Blanc or Calamansi Spritz',
    allergens: 'Fish',
  },
  {
    id: 'bicol-express-liempo',
    name: 'Bicol Express Crispy Pork Belly',
    category: 'Wood-Fire Mains',
    price: 980,
    featured: false,
    tags: ['signature'],
    kicker: 'Spiced · Hearth Roast',
    image: './assets/images/menu-5.png',
    desc: 'Slow-roasted pork belly glazed in coconut milk reduction, siling labuyo chili oil, and charred winged beans.',
    origin: 'Legazpi, Albay',
    pairing: 'Cold Craft Amber Ale',
    allergens: 'Coconut, Shrimp Paste',
  },
  {
    id: 'lobster-aligue-tortellini',
    name: 'Visayan Lobster & Aligue Tortellini',
    category: 'Wood-Fire Mains',
    price: 1950,
    featured: true,
    tags: ['seafood', 'signature'],
    kicker: 'Limited Harvest · Seafood',
    image: './assets/images/special-dish-banner.jpg',
    desc: 'Hand-folded pasta filled with grilled slipper lobster, smoked crab fat emulsion, and calamansi brown butter.',
    origin: 'Iloilo & Negros',
    pairing: 'Chardonnay or Jasmine Highball',
    allergens: 'Shellfish, Gluten, Egg, Dairy',
  },
  {
    id: 'adobo-mushroom-sinangag',
    name: 'Truffled Adobo Mushroom Sinangag',
    category: 'Merienda & Rice',
    price: 520,
    featured: false,
    tags: ['vegetarian'],
    kicker: 'Vegetarian · Heirloom Rice',
    image: './assets/images/service-1.jpg',
    desc: 'Cordillera Tinawon red rice wok-seared with roasted oyster mushrooms, soy-cane glaze, and crisp native garlic.',
    origin: 'Ifugao & Tagaytay',
    pairing: 'Iced Benguet Pour-Over',
    allergens: 'Soy',
  },
  {
    id: 'chicharon-tartlet',
    name: 'Longganisa & Tinawon Rice Crisp',
    category: 'Merienda & Rice',
    price: 440,
    featured: false,
    tags: [],
    kicker: 'Midday Hearth · Savory',
    image: './assets/images/service-2.jpg',
    desc: 'Crispy heirloom rice cakes topped with smoked Vigan-style sausage ragout, pickled green papaya, and cured yolk.',
    origin: 'Vigan & Ilocos Sur',
    pairing: 'Dalandan & Ginger Cooler',
    allergens: 'Egg',
  },
  {
    id: 'tablea-calamansi-tart',
    name: 'Davao Tablea & Calamansi Tart',
    category: 'Drinks & Desserts',
    price: 410,
    featured: true,
    tags: ['vegetarian', 'signature'],
    kicker: 'Single-Origin Cacao · Sweet',
    image: './assets/images/event-3.jpg',
    desc: 'Warm 70% Davao dark cacao ganache over crisp muscovado pastry, torched calamansi meringue, and sea salt.',
    origin: 'Malagos, Davao',
    pairing: 'Batangas Barako Espresso',
    allergens: 'Dairy, Gluten, Egg',
  },
  {
    id: 'sampaguita-highball',
    name: 'Sampaguita & Lambanog Highball',
    category: 'Drinks & Desserts',
    price: 450,
    featured: false,
    tags: ['vegetarian'],
    kicker: 'Craft Cocktail · Quezon Spirit',
    image: './assets/images/service-3.jpg',
    desc: 'Double-distilled coconut blossom spirit infused with jasmine tea cordial, fresh calamansi zest, and sparkling soda.',
    origin: 'Tayabas, Quezon',
    pairing: 'Ideal with Kilawin & Small Plates',
    allergens: 'None',
  },
  {
    id: 'barako-espresso-martini',
    name: 'Batangas Barako Espresso Martini',
    category: 'Drinks & Desserts',
    price: 480,
    featured: false,
    tags: ['vegetarian'],
    kicker: 'Craft Cocktail · Liberica',
    image: './assets/images/event-1.jpg',
    desc: 'Single-estate Batangas liberica cold brew shaken with aged sugarcane rum, Negros muscovado syrup, and cacao bitters.',
    origin: 'Lipa, Batangas',
    pairing: 'Ideal with Tablea Cacao Tart',
    allergens: 'None',
  },
];

const CHEF_PROFILES = {
  mateo: {
    kicker: 'Executive Chef & Founder',
    name: 'Chef Mateo Pangilinan',
    image: './assets/images/chef-mateo.jpg',
    bio: 'Raised in Angeles City, Pampanga, Chef Mateo spent twelve years leading wood-fire kitchens across Asia before opening Alab in Legazpi Village in 2018. His kitchen philosophy centers on honest Filipino pantry ingredients—cane vinegars, heirloom mountain rice, and native hardwoods.',
    specialty: 'Ember-Aged Wagyu Kare-Kare & Whole Coastal Roasts',
    pantry: 'Sukang Iloko, Tinawon Red Rice, Sampaloc Hardwood',
  },
  bianca: {
    kicker: 'Pastry & Fermentation Lead',
    name: 'Chef Bianca Magpantay',
    image: './assets/images/chef-bianca.jpg',
    bio: 'Chef Bianca directs Alab’s fermentation larder and dessert bar. Working directly with cacao farmers in Malagos, Davao and vinegar makers in Negros, she crafts bright fermented glazes and balanced, low-sugar Filipino desserts.',
    specialty: 'Single-Origin Davao Tablea Tart & Mango-Habanero Koji',
    pantry: 'Malagos 70% Cacao, Negros Muscovado, Benguet Honey',
  },
  rafael: {
    kicker: 'Wood-Fire & Grill Master',
    name: 'Chef Rafael Katigbak',
    image: './assets/images/chef-rafael.jpg',
    bio: 'With over two decades commanding open-charcoal hearths in Manila and Cebu, Chef Rafael calibrates the temperature zones of Alab’s three-meter grill—searing coastal fish in banana leaves and slow-smoking pork belly over fruitwood embers.',
    specialty: 'Inihaw na Lapu-Lapu & Bicol Express Liempo',
    pantry: 'Palawan Reef Fish, Mango Wood, Siling Labuyo',
  },
};

const TESTIMONIALS = [
  {
    quote:
      'The wood-fired kare-kare and kilawin na tanigue balance smoke, acidity, and warmth better than any dining room in Makati today.',
    name: 'Clarisse Villanueva',
    role: 'Culinary & Travel Editor · Manila',
  },
  {
    quote:
      'Sitting at the open-fire counter watching Chef Rafael work the sampaloc coals turns dinner into an unforgettable theater of Philippine flavors.',
    name: 'Lorenzo Bautista',
    role: 'Sommelier & Hospitality Consultant · BGC',
  },
  {
    quote:
      'From the Davao tablea tart to the effortless table booking experience, Alab feels unmistakably Filipino and refined down to the last detail.',
    name: 'Marisol Santos-Reyes',
    role: 'Lifestyle Columnist · Makati',
  },
];

const EVENTS_DATA = {
  bicol: {
    id: 'bicol',
    kicker: 'Regional Tasting · 19 Dec 2026',
    title: 'Bicol Hearth & Heirloom Chili Night',
    price: '₱3,200 per guest',
    schedule: 'Saturday, 19 December 2026 · 7:00 PM – 10:00 PM',
    image: './assets/images/event-1.jpg',
    description:
      'Join Chef Mateo and guest growers from Albay for a five-course menu celebrating hand-pressed gata, smoked pili nut emulsions, charred sea bass, and heirloom chilies.',
  },
  coastal: {
    id: 'coastal',
    kicker: 'Coastal Harvest · 27 Dec 2026',
    title: 'Palawan & Negros Sea Table',
    price: '₱3,600 per guest',
    schedule: 'Sunday, 27 December 2026 · 6:30 PM – 9:30 PM',
    image: './assets/images/event-2.jpg',
    description:
      'A communal long-table dinner highlighting sustainable line-caught reef fish, sea urchin aligue rice, and a three-vinegar kinilaw flight.',
  },
  cacao: {
    id: 'cacao',
    kicker: 'Afternoon Workshop · 09 Jan 2027',
    title: 'Barako, Cacao & Fermentation Lab',
    price: '₱1,850 per guest',
    schedule: 'Saturday, 9 January 2027 · 2:00 PM – 4:30 PM',
    image: './assets/images/event-3.jpg',
    description:
      'An intimate afternoon tasting led by Chef Bianca Magpantay featuring Davao single-origin cacao tempering, house koji vinegars, and Batangas liberica pairings.',
  },
};

/*-----------------------------------*\
  #STORAGE HELPERS
\*-----------------------------------*/

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues safely
  }
}

/*-----------------------------------*\
  #APP STATE
\*-----------------------------------*/

const state = {
  category: 'all',
  diet: 'all',
  search: '',
  showAllMenu: true,
  favorites: readStorage(STORAGE_KEYS.favorites, []),
  reservations: readStorage(STORAGE_KEYS.reservations, []),
  newsletterEmail: readStorage(STORAGE_KEYS.newsletter, ''),
  eventRsvps: readStorage(STORAGE_KEYS.eventRsvps, {}),
  currentSlide: 0,
};

/*-----------------------------------*\
  #TOAST & MODAL SYSTEM
\*-----------------------------------*/

const toastEl = document.querySelector('[data-toast]');
let toastTimer;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('active');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('active');
  }, 3200);
}

const modalBackdrop = document.querySelector('[data-modal-backdrop]');
const modalKicker = document.querySelector('[data-modal-kicker]');
const modalTitle = document.querySelector('[data-modal-title]');
const modalBody = document.querySelector('[data-modal-body]');
const modalCloseBtn = document.querySelector('[data-modal-close]');
let lastFocusedEl = null;

function openModal({ kicker, title, html }) {
  if (!modalBackdrop || !modalTitle || !modalBody) return;
  lastFocusedEl = document.activeElement;
  if (modalKicker) modalKicker.textContent = kicker || '';
  modalTitle.textContent = title || '';
  modalBody.innerHTML = html || '';
  modalBackdrop.hidden = false;
  modalBackdrop.classList.add('active');
  document.body.classList.add('modal-open');
  if (modalCloseBtn) modalCloseBtn.focus();
}

function closeModal() {
  if (!modalBackdrop) return;
  modalBackdrop.classList.remove('active');
  modalBackdrop.hidden = true;
  document.body.classList.remove('modal-open');
  if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
    lastFocusedEl.focus();
  }
}

if (modalCloseBtn) {
  modalCloseBtn.addEventListener('click', closeModal);
}

if (modalBackdrop) {
  modalBackdrop.addEventListener('click', (event) => {
    if (event.target === modalBackdrop) closeModal();
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modalBackdrop && modalBackdrop.classList.contains('active')) {
    closeModal();
  }
});

/*-----------------------------------*\
  #PRELOADER
\*-----------------------------------*/

const preloader = document.querySelector('[data-preload]');

function dismissPreloader() {
  if (preloader && !preloader.classList.contains('loaded')) {
    preloader.classList.add('loaded');
  }
}

window.addEventListener('load', dismissPreloader);
setTimeout(dismissPreloader, 1200);

/*-----------------------------------*\
  #NAVIGATION, HEADER & SCROLL SPY
\*-----------------------------------*/

const navbar = document.querySelector('[data-navbar]');
const navTogglers = document.querySelectorAll('[data-nav-toggler]');
const overlay = document.querySelector('[data-overlay]');
const navLinks = document.querySelectorAll('[data-nav-link]');
const header = document.querySelector('[data-header]');
const topbar = document.querySelector('[data-topbar]');
const backTopBtn = document.querySelector('[data-back-top-btn]');

function setDrawerState(open) {
  if (!navbar || !overlay) return;
  navbar.classList.toggle('active', open);
  overlay.classList.toggle('active', open);
  document.body.classList.toggle('nav-active', open);
}

navTogglers.forEach((btn) => {
  btn.addEventListener('click', () => {
    const isOpen = navbar?.classList.contains('active');
    setDrawerState(!isOpen);
  });
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => setDrawerState(false));
});

document.querySelectorAll('[data-nav-close]').forEach((el) => {
  el.addEventListener('click', () => setDrawerState(false));
});

let lastScrollY = window.scrollY;

window.addEventListener(
  'scroll',
  () => {
    const currentY = window.scrollY;
    const scrolled = currentY >= 48;

    if (header) {
      header.classList.toggle('active', scrolled);
      if (scrolled && currentY > lastScrollY && currentY > 240) {
        header.classList.add('hide');
      } else {
        header.classList.remove('hide');
      }
    }

    if (topbar) {
      topbar.classList.toggle('hidden', scrolled);
    }

    if (backTopBtn) {
      backTopBtn.classList.toggle('active', currentY >= 240);
    }

    lastScrollY = currentY;
  },
  { passive: true }
);

// Scroll spy to highlight current section in navigation
const sections = ['home', 'menu', 'about', 'chefs', 'events']
  .map((id) => document.getElementById(id))
  .filter(Boolean);

if ('IntersectionObserver' in window && sections.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const targetHref = `#${entry.target.id}`;
          document.querySelectorAll('.navbar-link').forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === targetHref);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/*-----------------------------------*\
  #HERO SLIDER
\*-----------------------------------*/

const sliderItems = document.querySelectorAll('[data-hero-slider-item]');
const slideDots = document.querySelectorAll('[data-slide-to]');
const prevSlideBtn = document.querySelector('[data-prev-btn]');
const nextSlideBtn = document.querySelector('[data-next-btn]');
let autoSlideTimer;

function goToSlide(index) {
  if (!sliderItems.length) return;
  const total = sliderItems.length;
  state.currentSlide = ((index % total) + total) % total;

  sliderItems.forEach((item, idx) => {
    item.classList.toggle('active', idx === state.currentSlide);
  });

  slideDots.forEach((dot, idx) => {
    const active = idx === state.currentSlide;
    dot.classList.toggle('active', active);
    dot.setAttribute('aria-selected', String(active));
  });
}

function startAutoSlide() {
  clearInterval(autoSlideTimer);
  autoSlideTimer = setInterval(() => {
    goToSlide(state.currentSlide + 1);
  }, 7000);
}

if (prevSlideBtn) {
  prevSlideBtn.addEventListener('click', () => {
    goToSlide(state.currentSlide - 1);
    startAutoSlide();
  });
}

if (nextSlideBtn) {
  nextSlideBtn.addEventListener('click', () => {
    goToSlide(state.currentSlide + 1);
    startAutoSlide();
  });
}

slideDots.forEach((dot) => {
  dot.addEventListener('click', () => {
    const idx = Number(dot.getAttribute('data-slide-to'));
    goToSlide(idx);
    startAutoSlide();
  });
});

startAutoSlide();

/*-----------------------------------*\
  #INTERACTIVE MENU RENDER & FILTERS
\*-----------------------------------*/

const menuGrid = document.querySelector('[data-menu-grid]');
const categoryTabs = document.querySelectorAll('[data-category]');
const dietBtns = document.querySelectorAll('[data-diet]');
const searchInput = document.querySelector('[data-menu-search]');
const searchClearBtn = document.querySelector('[data-search-clear]');
const favCountEl = document.querySelector('[data-fav-count]');
const toggleMenuViewBtn = document.querySelector('[data-toggle-menu-view]');

function formatPeso(amount) {
  return `₱${amount.toLocaleString('en-PH')}`;
}

function updateFavoriteCount() {
  if (favCountEl) {
    favCountEl.textContent = String(state.favorites.length);
  }
}

function toggleFavorite(dishId) {
  const idx = state.favorites.indexOf(dishId);
  const dish = MENU_ITEMS.find((item) => item.id === dishId);
  if (idx >= 0) {
    state.favorites.splice(idx, 1);
    showToast(`Removed ${dish?.name || 'dish'} from saved favorites.`);
  } else {
    state.favorites.push(dishId);
    showToast(`Saved ${dish?.name || 'dish'} to your favorites.`);
  }
  writeStorage(STORAGE_KEYS.favorites, state.favorites);
  updateFavoriteCount();
  renderMenu();
}

function prefillReservationDish(dishName) {
  const notesEl = document.getElementById('res-notes');
  const resSection = document.getElementById('reservation');
  if (notesEl) {
    const addition = `Dish request: ${dishName}`;
    if (!notesEl.value.includes(dishName)) {
      notesEl.value = notesEl.value ? `${notesEl.value.trim()} · ${addition}` : addition;
    }
  }
  closeModal();
  if (resSection) {
    resSection.scrollIntoView({ behavior: 'smooth' });
  }
  setTimeout(() => {
    document.getElementById('res-name')?.focus();
  }, 450);
  showToast(`Added "${dishName}" to your reservation request.`);
}

function openDishModal(dishId) {
  const dish = MENU_ITEMS.find((item) => item.id === dishId);
  if (!dish) return;
  const isSaved = state.favorites.includes(dish.id);

  openModal({
    kicker: dish.category,
    title: `${dish.name} · ${formatPeso(dish.price)}`,
    html: `
      <div class="modal-media">
        <img src="${dish.image}" alt="${dish.name}" class="img-cover" referrerpolicy="no-referrer">
      </div>
      <p style="color: var(--text-ivory);">${dish.desc}</p>
      <div style="display: grid; gap: 8px; padding: 14px; background: var(--bg-obsidian); border: 1px solid var(--border-hairline); border-radius: 6px; font-size: 1.4rem;">
        <p><strong style="color: var(--accent-amber);">Provenance:</strong> ${dish.origin}</p>
        <p><strong style="color: var(--accent-amber);">Recommended Pairing:</strong> ${dish.pairing}</p>
        <p><strong style="color: var(--accent-amber);">Allergens:</strong> ${dish.allergens}</p>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary btn-sm" data-modal-reserve-dish="${dish.name}">
          Reserve With This Dish
        </button>
        <button type="button" class="btn btn-outline btn-sm" data-modal-fav="${dish.id}">
          ${isSaved ? 'Remove From Favorites' : 'Save to Favorites'}
        </button>
      </div>
    `,
  });

  const reserveBtn = modalBody?.querySelector('[data-modal-reserve-dish]');
  const favBtn = modalBody?.querySelector('[data-modal-fav]');

  if (reserveBtn) {
    reserveBtn.addEventListener('click', () => prefillReservationDish(dish.name));
  }
  if (favBtn) {
    favBtn.addEventListener('click', () => {
      toggleFavorite(dish.id);
      const nowSaved = state.favorites.includes(dish.id);
      favBtn.textContent = nowSaved ? 'Remove From Favorites' : 'Save to Favorites';
    });
  }
}

function setMenuCategory(category) {
  state.category = category;
  state.showAllMenu = true;
  categoryTabs.forEach((tab) => {
    const active = tab.getAttribute('data-category') === category;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  renderMenu();
}

function renderMenu() {
  if (!menuGrid) return;
  const q = state.search.trim().toLowerCase();

  let items = MENU_ITEMS.filter((item) => {
    const matchesCat = state.category === 'all' || item.category === state.category;
    const matchesDiet =
      state.diet === 'all' ||
      (state.diet === 'favorites' ? state.favorites.includes(item.id) : item.tags.includes(state.diet));
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.origin.toLowerCase().includes(q);
    return matchesCat && matchesDiet && matchesSearch;
  });

  if (!state.showAllMenu && state.category === 'all' && state.diet === 'all' && !q) {
    items = items.filter((item) => item.featured);
  }

  if (toggleMenuViewBtn) {
    toggleMenuViewBtn.textContent = state.showAllMenu ? 'Show Featured Six' : `Show Full Menu (${MENU_ITEMS.length})`;
  }

  if (items.length === 0) {
    menuGrid.innerHTML = `
      <li class="menu-empty">
        <p class="title-3">No dishes match your current filter.</p>
        <p class="body-3" style="color: var(--text-pewter);">Try clearing the search query or switching back to all courses.</p>
        <button type="button" class="btn btn-outline btn-sm" data-reset-menu-filters>Reset Menu Filters</button>
      </li>
    `;
    menuGrid.querySelector('[data-reset-menu-filters]')?.addEventListener('click', () => {
      state.category = 'all';
      state.diet = 'all';
      state.search = '';
      state.showAllMenu = true;
      if (searchInput) searchInput.value = '';
      if (searchClearBtn) searchClearBtn.hidden = true;
      categoryTabs.forEach((t) => {
        const isAll = t.getAttribute('data-category') === 'all';
        t.classList.toggle('active', isAll);
        t.setAttribute('aria-selected', String(isAll));
      });
      dietBtns.forEach((b) => b.classList.toggle('active', b.getAttribute('data-diet') === 'all'));
      renderMenu();
    });
    return;
  }

  menuGrid.innerHTML = items
    .map((item) => {
      const saved = state.favorites.includes(item.id);
      return `
        <li class="menu-card">
          <div class="menu-card-thumb">
            <img src="${item.image}" width="92" height="92" loading="lazy" alt="${item.name}" class="img-cover" referrerpolicy="no-referrer">
          </div>
          <div class="menu-card-body">
            <div class="menu-card-top">
              <button type="button" class="menu-card-title-btn" data-dish-open="${item.id}">${item.name}</button>
              <span class="menu-card-price mono-num">${formatPeso(item.price)}</span>
            </div>
            <p class="menu-card-meta">${item.kicker}</p>
            <p class="menu-card-desc">${item.desc}</p>
            <div class="menu-card-actions">
              <button type="button" class="menu-action-link" data-dish-open="${item.id}">
                <ion-icon name="information-circle-outline" aria-hidden="true"></ion-icon>
                <span>Ingredients &amp; Pairing</span>
              </button>
              <button type="button" class="menu-action-link ${saved ? 'saved' : ''}" data-dish-fav="${item.id}" aria-pressed="${saved}">
                <ion-icon name="${saved ? 'heart' : 'heart-outline'}" aria-hidden="true"></ion-icon>
                <span>${saved ? 'Saved' : 'Save'}</span>
              </button>
            </div>
          </div>
        </li>
      `;
    })
    .join('');

  menuGrid.querySelectorAll('[data-dish-open]').forEach((btn) => {
    btn.addEventListener('click', () => openDishModal(btn.getAttribute('data-dish-open')));
  });

  menuGrid.querySelectorAll('[data-dish-fav]').forEach((btn) => {
    btn.addEventListener('click', () => toggleFavorite(btn.getAttribute('data-dish-fav')));
  });
}

categoryTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    setMenuCategory(tab.getAttribute('data-category') || 'all');
  });
});

dietBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    state.diet = btn.getAttribute('data-diet') || 'all';
    state.showAllMenu = true;
    dietBtns.forEach((b) => b.classList.toggle('active', b === btn));
    renderMenu();
  });
});

if (searchInput) {
  searchInput.addEventListener('input', () => {
    state.search = searchInput.value;
    if (searchClearBtn) searchClearBtn.hidden = !state.search;
    renderMenu();
  });
}

if (searchClearBtn) {
  searchClearBtn.addEventListener('click', () => {
    state.search = '';
    if (searchInput) {
      searchInput.value = '';
      searchInput.focus();
    }
    searchClearBtn.hidden = true;
    renderMenu();
  });
}

if (toggleMenuViewBtn) {
  toggleMenuViewBtn.addEventListener('click', () => {
    state.showAllMenu = !state.showAllMenu;
    if (!state.showAllMenu) {
      setMenuCategory('all');
    } else {
      renderMenu();
    }
  });
}

// Experience & Hero Filter Jumps
document.querySelectorAll('[data-filter-jump], [data-hero-filter]').forEach((link) => {
  link.addEventListener('click', () => {
    const targetCat = link.getAttribute('data-filter-jump') || link.getAttribute('data-hero-filter') || 'all';
    setMenuCategory(targetCat);
  });
});

// Special Dish Reserve button
document.querySelectorAll('[data-reserve-dish]').forEach((btn) => {
  btn.addEventListener('click', () => {
    prefillReservationDish(btn.getAttribute('data-reserve-dish'));
  });
});

// Book A Table smooth scroll + focus
document.querySelectorAll('[data-book-scroll]').forEach((el) => {
  el.addEventListener('click', () => {
    setTimeout(() => {
      document.getElementById('res-name')?.focus();
    }, 500);
  });
});

/*-----------------------------------*\
  #CHEFS, STORY, LOCATION & EVENTS MODALS
\*-----------------------------------*/

document.querySelectorAll('[data-open-chef]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.getAttribute('data-open-chef');
    const chef = CHEF_PROFILES[key];
    if (!chef) return;
    openModal({
      kicker: chef.kicker,
      title: chef.name,
      html: `
        <div class="modal-media" style="aspect-ratio: 4 / 3;">
          <img src="${chef.image}" alt="${chef.name}" class="img-cover" style="object-position: top center;" referrerpolicy="no-referrer">
        </div>
        <p style="color: var(--text-ivory);">${chef.bio}</p>
        <div style="display: grid; gap: 8px; padding: 14px; background: var(--bg-obsidian); border: 1px solid var(--border-hairline); border-radius: 6px; font-size: 1.4rem;">
          <p><strong style="color: var(--accent-amber);">Signature Focus:</strong> ${chef.specialty}</p>
          <p><strong style="color: var(--accent-amber);">Favorite Ingredients:</strong> ${chef.pantry}</p>
        </div>
        <div class="modal-actions">
          <a href="#reservation" class="btn btn-primary btn-sm" data-modal-book-counter>Book Chef's Fire Counter</a>
        </div>
      `,
    });
    modalBody?.querySelector('[data-modal-book-counter]')?.addEventListener('click', () => {
      const areaEl = document.getElementById('res-area');
      if (areaEl) areaEl.value = "Chef's Open-Fire Counter";
      closeModal();
      showToast("Selected Chef's Open-Fire Counter in the booking form.");
    });
  });
});

document.querySelectorAll('[data-open-story]').forEach((btn) => {
  btn.addEventListener('click', () => {
    openModal({
      kicker: 'Est. 2018 · Legazpi Village, Makati',
      title: 'The Alab Culinary Manifesto',
      html: `
        <div class="modal-media">
          <img src="./assets/images/alab-dining-room.jpg" alt="Alab dining room interior" class="img-cover" referrerpolicy="no-referrer">
        </div>
        <p style="color: var(--text-ivory);">
          In Tagalog, <em>alab</em> means the glowing ember and living warmth at the heart of a fire. Since opening on Paseo de Roxas in 2018, our kitchen has worked exclusively with live sampaloc and mango wood—never gas—to honor the smoky depth of traditional Filipino gatherings.
        </p>
        <p>
          Every season, our culinary team travels to partner farms and small-boat fishing communities in Palawan, Benguet, Laguna, and Davao to source heirloom rice, raw cacao, and artisan cane vinegars directly from the producers.
        </p>
        <div class="modal-actions">
          <a href="#menu" class="btn btn-primary btn-sm" data-modal-goto-menu>Explore Seasonal Menu</a>
          <a href="#reservation" class="btn btn-outline btn-sm" data-modal-goto-res>Book A Table</a>
        </div>
      `,
    });
    modalBody?.querySelector('[data-modal-goto-menu]')?.addEventListener('click', closeModal);
    modalBody?.querySelector('[data-modal-goto-res]')?.addEventListener('click', closeModal);
  });
});

document.querySelectorAll('[data-open-location]').forEach((btn) => {
  btn.addEventListener('click', () => {
    openModal({
      kicker: 'Metro Manila · Philippines',
      title: 'Visit Alab Makati',
      html: `
        <div style="display: grid; gap: 10px; padding: 16px; background: var(--bg-obsidian); border: 1px solid var(--border-hairline); border-radius: 6px;">
          <p style="color: var(--text-ivory); font-weight: 600;">142 Paseo de Roxas, Legazpi Village, Makati, Metro Manila 1229</p>
          <p><strong>Landmarks:</strong> Across from Washington SyCip Park, a 3-minute walk from Ayala Triangle Gardens.</p>
          <p><strong>Parking &amp; Valet:</strong> Complimentary evening valet along Paseo de Roxas and Legaspi Active Park basement parking.</p>
          <p><strong>Hours:</strong> Daily · 11:30 AM – 3:00 PM (Lunch) &amp; 5:30 PM – 10:30 PM (Dinner).</p>
          <p><strong>Host Desk:</strong> <span class="mono-num" style="color: var(--accent-amber);">+63 2 8555 0194</span> · <span class="mono-num">+63 917 842 0194</span></p>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-primary btn-sm" data-copy-address>Copy Makati Address</button>
          <a href="https://maps.google.com/?q=Paseo+de+Roxas+Legazpi+Village+Makati+Philippines" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Open in Google Maps</a>
        </div>
      `,
    });
    modalBody?.querySelector('[data-copy-address]')?.addEventListener('click', async () => {
      const addr = '142 Paseo de Roxas, Legazpi Village, Makati, Metro Manila 1229, Philippines';
      try {
        await navigator.clipboard.writeText(addr);
        showToast('Copied Makati address to clipboard.');
      } catch {
        showToast(addr);
      }
    });
  });
});

document.querySelectorAll('[data-social-channel]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const channel = btn.getAttribute('data-social-channel');
    openModal({
      kicker: 'Alab Official Channels',
      title: channel || 'Connect With Alab',
      html: `
        <p style="color: var(--text-ivory);">
          Follow our seasonal tasting previews, harvest dispatches from Palawan and Davao, and behind-the-scenes hearth notes on <strong style="color: var(--accent-amber);">${channel}</strong>.
        </p>
        <p>For press inquiries, private buyouts, or corporate catering in Metro Manila, contact <a href="mailto:hello@alabmanila.ph" style="display: inline; color: var(--accent-amber); text-decoration: underline;">hello@alabmanila.ph</a>.</p>
        <div class="modal-actions">
          <button type="button" class="btn btn-primary btn-sm" data-copy-handle>Copy @alabmanila</button>
        </div>
      `,
    });
    modalBody?.querySelector('[data-copy-handle]')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('@alabmanila');
        showToast('Copied @alabmanila handle.');
      } catch {
        showToast('Handle: @alabmanila');
      }
    });
  });
});

function syncEventRsvpBadges() {
  document.querySelectorAll('[data-rsvp-badge]').forEach((badge) => {
    const id = badge.getAttribute('data-rsvp-badge');
    badge.hidden = !state.eventRsvps[id];
  });
}

function openEventModal(eventId) {
  const ev = EVENTS_DATA[eventId];
  if (!ev) return;
  const existingRsvp = state.eventRsvps[eventId];

  openModal({
    kicker: ev.kicker,
    title: ev.title,
    html: `
      <div class="modal-media">
        <img src="${ev.image}" alt="${ev.title}" class="img-cover" referrerpolicy="no-referrer">
      </div>
      <p style="color: var(--text-ivory);">${ev.description}</p>
      <div style="display: grid; gap: 6px; padding: 12px 14px; background: var(--bg-obsidian); border: 1px solid var(--border-hairline); border-radius: 6px; font-size: 1.4rem;">
        <p><strong style="color: var(--accent-amber);">Schedule:</strong> ${ev.schedule}</p>
        <p><strong style="color: var(--accent-amber);">Seat Rate:</strong> <span class="mono-num">${ev.price}</span></p>
      </div>
      ${
        existingRsvp
          ? `<div class="status-banner success visible">
               <span>Seat reserved for <strong>${existingRsvp.name}</strong> (${existingRsvp.seats} seat/s · ${existingRsvp.email}).</span>
             </div>
             <div class="modal-actions">
               <button type="button" class="btn btn-ghost btn-sm" data-cancel-rsvp="${eventId}">Cancel Event RSVP</button>
             </div>`
          : `<form data-rsvp-form style="display: grid; gap: 12px; padding-top: 6px;">
               <div class="form-grid-2">
                 <input type="text" name="rsvpName" class="input-field" placeholder="Your Full Name" required>
                 <input type="email" name="rsvpEmail" class="input-field" placeholder="Email Address" required>
               </div>
               <div class="form-grid-2">
                 <select name="rsvpSeats" class="input-field">
                   <option value="1">1 Seat</option>
                   <option value="2" selected>2 Seats</option>
                   <option value="4">4 Seats</option>
                 </select>
                 <button type="submit" class="btn btn-primary btn-sm">Reserve Event Seat</button>
               </div>
               <span class="field-error" data-rsvp-error></span>
             </form>`
      }
    `,
  });

  modalBody?.querySelector('[data-cancel-rsvp]')?.addEventListener('click', () => {
    delete state.eventRsvps[eventId];
    writeStorage(STORAGE_KEYS.eventRsvps, state.eventRsvps);
    syncEventRsvpBadges();
    showToast('Event RSVP cancelled.');
    openEventModal(eventId);
  });

  modalBody?.querySelector('[data-rsvp-form]')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = form.rsvpName.value.trim();
    const email = form.rsvpEmail.value.trim();
    const seats = form.rsvpSeats.value;
    const errEl = modalBody.querySelector('[data-rsvp-error]');

    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (errEl) {
        errEl.textContent = 'Please enter your full name and a valid email address.';
        errEl.classList.add('visible');
      }
      return;
    }

    state.eventRsvps[eventId] = { name, email, seats, createdAt: new Date().toISOString() };
    writeStorage(STORAGE_KEYS.eventRsvps, state.eventRsvps);
    syncEventRsvpBadges();
    showToast(`RSVP confirmed for ${ev.title}.`);
    openEventModal(eventId);
  });
}

document.querySelectorAll('[data-open-event]').forEach((btn) => {
  btn.addEventListener('click', () => openEventModal(btn.getAttribute('data-open-event')));
});

document.querySelector('[data-open-journal]')?.addEventListener('click', () => {
  openModal({
    kicker: 'Alab Dispatch · 2026–2027',
    title: 'The Hearth Culinary Journal',
    html: `
      <div style="display: grid; gap: 14px;">
        <article style="padding: 16px; background: var(--bg-obsidian); border: 1px solid var(--border-hairline); border-radius: 6px; display: grid; gap: 6px;">
          <span class="info-label">Issue 04 · Sourcing</span>
          <h3 class="title-3">Why We Cook Exclusively With Sampaloc &amp; Mango Wood</h3>
          <p>Dense tamarind wood burns clean and steady for four hours, lending delicate sweetness to coastal grouper and caramelized crusts to Batangas beef ribs.</p>
        </article>
        <article style="padding: 16px; background: var(--bg-obsidian); border: 1px solid var(--border-hairline); border-radius: 6px; display: grid; gap: 6px;">
          <span class="info-label">Issue 03 · Fermentation</span>
          <h3 class="title-3">Tracing Five Regional Cane Vinegars Across the Visayas</h3>
          <p>From earthen jar sukang Iloko to smoked coconut sap tuba, acidity is the backbone of every kinilaw plate at Alab.</p>
        </article>
        <article style="padding: 16px; background: var(--bg-obsidian); border: 1px solid var(--border-hairline); border-radius: 6px; display: grid; gap: 6px;">
          <span class="info-label">Issue 02 · Cacao &amp; Coffee</span>
          <h3 class="title-3">Single-Origin Davao Tablea Meets Batangas Liberica</h3>
          <p>Exploring how roasted cacao nibs and bold barako espresso mirror the bitterness of open-fire charring.</p>
        </article>
      </div>
    `,
  });
});

/*-----------------------------------*\
  #TESTIMONIALS SWITCHER
\*-----------------------------------*/

const testiQuoteEl = document.querySelector('[data-testi-quote]');
const testiNameEl = document.querySelector('[data-testi-name]');
const testiRoleEl = document.querySelector('[data-testi-role]');
const testiTabs = document.querySelectorAll('[data-testi-idx]');

testiTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const idx = Number(tab.getAttribute('data-testi-idx'));
    const entry = TESTIMONIALS[idx];
    if (!entry) return;
    if (testiQuoteEl) testiQuoteEl.textContent = entry.quote;
    if (testiNameEl) testiNameEl.textContent = entry.name;
    if (testiRoleEl) testiRoleEl.textContent = entry.role;
    testiTabs.forEach((t) => t.classList.toggle('active', t === tab));
  });
});

/*-----------------------------------*\
  #ONLINE RESERVATION & PERSISTENCE
\*-----------------------------------*/

const resForm = document.querySelector('[data-reservation-form]');
const resDateInput = document.getElementById('res-date');
const resStatusBanner = document.querySelector('[data-res-status]');
const bookingsPanel = document.querySelector('[data-bookings-panel]');
const bookingsList = document.querySelector('[data-bookings-list]');
const resResetBtn = document.querySelector('[data-res-reset]');

function getTodayISO() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().split('T')[0];
}

if (resDateInput) {
  const today = getTodayISO();
  resDateInput.min = today;
  if (!resDateInput.value) {
    resDateInput.value = today;
  }
}

function setFieldError(fieldName, message) {
  const input = resForm?.elements[fieldName];
  const errEl = resForm?.querySelector(`[data-error-for="${fieldName}"]`);
  if (input) input.classList.toggle('has-error', Boolean(message));
  if (errEl) {
    errEl.textContent = message || '';
    errEl.classList.toggle('visible', Boolean(message));
  }
}

function showResStatus(type, message) {
  if (!resStatusBanner) return;
  resStatusBanner.className = `status-banner visible ${type}`;
  resStatusBanner.innerHTML = `
    <ion-icon name="${type === 'success' ? 'checkmark-circle' : 'alert-circle'}" aria-hidden="true" style="font-size: 2rem; flex-shrink: 0;"></ion-icon>
    <span>${message}</span>
  `;
}

function isValidPhilippinePhone(value) {
  const digits = value.replace(/[\s\-().]/g, '');
  return /^(\+?63|0)(9\d{9}|2\d{7,8}|[3-8]\d{7,8})$/.test(digits);
}

function renderSavedBookings() {
  if (!bookingsPanel || !bookingsList) return;
  if (state.reservations.length === 0) {
    bookingsPanel.hidden = true;
    bookingsList.innerHTML = '';
    return;
  }

  bookingsPanel.hidden = false;
  bookingsList.innerHTML = state.reservations
    .map(
      (b) => `
      <div class="booking-item">
        <div class="booking-item-info">
          <span class="booking-code mono-num">${b.code} · ${b.name}</span>
          <span class="booking-meta">${b.guests} · ${b.date} at ${b.time} · ${b.area}</span>
        </div>
        <div class="booking-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-edit-booking="${b.code}">Edit</button>
          <button type="button" class="btn btn-outline btn-sm" data-cancel-booking="${b.code}">Cancel</button>
        </div>
      </div>
    `
    )
    .join('');

  bookingsList.querySelectorAll('[data-cancel-booking]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.getAttribute('data-cancel-booking');
      state.reservations = state.reservations.filter((r) => r.code !== code);
      writeStorage(STORAGE_KEYS.reservations, state.reservations);
      renderSavedBookings();
      showToast(`Cancelled reservation ${code}.`);
    });
  });

  bookingsList.querySelectorAll('[data-edit-booking]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.getAttribute('data-edit-booking');
      const booking = state.reservations.find((r) => r.code === code);
      if (!booking || !resForm) return;
      resForm.elements.name.value = booking.name;
      resForm.elements.phone.value = booking.phone;
      resForm.elements.guests.value = booking.guests;
      resForm.elements.date.value = booking.date;
      resForm.elements.time.value = booking.time;
      resForm.elements.area.value = booking.area;
      resForm.elements.occasion.value = booking.occasion;
      resForm.elements.notes.value = booking.notes || '';
      state.reservations = state.reservations.filter((r) => r.code !== code);
      writeStorage(STORAGE_KEYS.reservations, state.reservations);
      renderSavedBookings();
      resForm.elements.name.focus();
      showToast(`Loaded reservation ${code} into the form for editing.`);
    });
  });
}

if (resForm) {
  ['name', 'phone', 'date'].forEach((field) => {
    resForm.elements[field]?.addEventListener('input', () => setFieldError(field, ''));
  });

  resForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = resForm.elements.name.value.trim();
    const phone = resForm.elements.phone.value.trim();
    const guests = resForm.elements.guests.value;
    const date = resForm.elements.date.value;
    const time = resForm.elements.time.value;
    const area = resForm.elements.area.value;
    const occasion = resForm.elements.occasion.value;
    const notes = resForm.elements.notes.value.trim();

    let hasError = false;

    if (name.length < 2) {
      setFieldError('name', 'Please enter your full name (at least 2 characters).');
      hasError = true;
    } else {
      setFieldError('name', '');
    }

    if (!isValidPhilippinePhone(phone)) {
      setFieldError('phone', 'Enter a valid Philippine mobile (+63 9XX... / 09XX...) or Manila landline (+63 2...).');
      hasError = true;
    } else {
      setFieldError('phone', '');
    }

    const today = getTodayISO();
    if (!date || date < today) {
      setFieldError('date', 'Please choose today or an upcoming date.');
      hasError = true;
    } else {
      setFieldError('date', '');
    }

    if (hasError) {
      showResStatus('error', 'Please review the highlighted fields before confirming.');
      return;
    }

    const code = `ALB-${Math.floor(1000 + Math.random() * 9000)}`;
    const record = { code, name, phone, guests, date, time, area, occasion, notes };
    state.reservations.unshift(record);
    writeStorage(STORAGE_KEYS.reservations, state.reservations);
    renderSavedBookings();

    showResStatus(
      'success',
      `Confirmed! Reference <strong class="mono-num">${code}</strong> for ${name} (${guests}) on ${date} at ${time} (${area}).`
    );
    showToast(`Table confirmed (${code}). Saved to your browser.`);

    resForm.reset();
    if (resDateInput) resDateInput.value = today;
  });
}

if (resResetBtn && resForm) {
  resResetBtn.addEventListener('click', () => {
    resForm.reset();
    if (resDateInput) resDateInput.value = getTodayISO();
    ['name', 'phone', 'date'].forEach((f) => setFieldError(f, ''));
    if (resStatusBanner) resStatusBanner.className = 'status-banner';
  });
}

/*-----------------------------------*\
  #NEWSLETTER PERSISTENCE
\*-----------------------------------*/

const newsletterForm = document.querySelector('[data-newsletter-form]');
const newsletterError = document.querySelector('[data-newsletter-error]');
const newsletterStatus = document.querySelector('[data-newsletter-status]');

function syncNewsletterUI() {
  if (!newsletterForm || !newsletterStatus) return;
  if (state.newsletterEmail) {
    newsletterStatus.className = 'status-banner success visible';
    newsletterStatus.innerHTML = `
      <span>Subscribed with <strong>${state.newsletterEmail}</strong>. <button type="button" data-unsub style="display:inline; text-decoration:underline; color:inherit; font-weight:600; margin-left:6px;">Unsubscribe</button></span>
    `;
    newsletterStatus.querySelector('[data-unsub]')?.addEventListener('click', () => {
      state.newsletterEmail = '';
      writeStorage(STORAGE_KEYS.newsletter, '');
      newsletterStatus.className = 'status-banner';
      newsletterStatus.innerHTML = '';
      showToast('Unsubscribed from seasonal dispatches.');
    });
  } else {
    newsletterStatus.className = 'status-banner';
    newsletterStatus.innerHTML = '';
  }
}

if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterForm.elements.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (newsletterError) {
        newsletterError.textContent = 'Please enter a valid email address.';
        newsletterError.classList.add('visible');
      }
      return;
    }
    if (newsletterError) {
      newsletterError.textContent = '';
      newsletterError.classList.remove('visible');
    }
    state.newsletterEmail = email;
    writeStorage(STORAGE_KEYS.newsletter, email);
    newsletterForm.reset();
    syncNewsletterUI();
    showToast('Subscribed to Alab Manila seasonal invitations.');
  });
}

/*-----------------------------------*\
  #INITIALIZE UI
\*-----------------------------------*/

updateFavoriteCount();
renderMenu();
renderSavedBookings();
syncEventRsvpBadges();
syncNewsletterUI();