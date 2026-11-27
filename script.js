/* Luxora — interaction layer (vanilla JS, no dependencies) */

const categories = [
  {
    id: 'ceiling', label: 'Ceiling Lights', products: [
      { name: 'LED Chandelier', img: 'img/flem%20image1.jpg', watt: '75 W', price: '$300', life: '5–10 yrs', note: 'Low-profile sparkle for hallways, dining nooks and entry halls.' },
      { name: 'Starburst Pendant', img: 'img/flex%20image2.jpg', watt: '100 W', price: '$400', life: '8–15 yrs', note: 'A sculptural focal point above kitchen islands and bars.' },
      { name: 'Flush Mount Studio', img: 'img/flex%20image3.jpg', watt: '50 W', price: '$700', life: '7–13 yrs', note: 'Clean, low-glare light for offices and modern homes.' },
      { name: 'Arc Ceiling Bar', img: 'img/flex%20image4.jpg', watt: '75 W', price: '$800', life: '10–15 yrs', note: 'Wide, even glow for open dining and living areas.' },
      { name: 'Soft Halo Disk', img: 'img/flex%20image5.jpg', watt: '60 W', price: '$200', life: '10–20 yrs', note: 'Diffused illumination that flatters every corner of the room.' },
      { name: 'Entry Dome Light', img: 'img/flex%20image6.jpg', watt: '50 W', price: '$300', life: '10–15 yrs', note: 'Weather-ready charm for porches, walkways and outdoor dining.' }
    ]
  },
  {
    id: 'wall', label: 'Wall Lights', products: [
      { name: 'Slim Reading Sconce', img: 'img/wall%20flex1.jpg', watt: '20 W', price: '$400', life: '30k–50k hrs', note: 'Focused light for study corners and bedside walls.' },
      { name: 'Stairwell Wall Light', img: 'img/wall%20flex2.jpg', watt: '60 W', price: '$100', life: '10–15 yrs', note: 'Safe, soft guidance for staircases and landings.' },
      { name: 'Clock Wall Piece', img: 'img/wall%20flex3.jpg', watt: '10 W', price: '$200', life: 'LED 10–15 yrs', note: 'A functional accent that works in offices and bedrooms.' },
      { name: 'Bedroom Sconce Pair', img: 'img/wall%20flex4.jpg', watt: '40 W', price: '$300', life: '5–10 yrs', note: 'Warm layering for calm bedrooms and living rooms.' },
      { name: 'Porch Wall Lantern', img: 'img/wall%20flex5.jpg', watt: '40 W', price: '$400', life: '7–13 yrs', note: 'Welcoming outdoor light with a familiar, classic profile.' },
      { name: 'Compact Wall Accent', img: 'img/wall%20flex6.jpg', watt: '50 W', price: '$200', life: '5–10 yrs', note: 'Small footprint, generous glow for covered porches.' }
    ]
  },
  {
    id: 'lamps', label: 'Lamps', products: [
      { name: 'Table Glow Lamp', img: 'img/flex%20lamp1.jpg', watt: '50 W', price: '$400', life: '20k–25k hrs', note: 'A soft companion for living rooms and bedrooms.' },
      { name: 'Bedside Pair', img: 'img/flex%20lamp2.jpg', watt: '60 W', price: '$100', life: '10–15 yrs', note: 'Balanced light for staircases, bedrooms and suites.' },
      { name: 'Desk Clock Lamp', img: 'img/flex%20lamp3.jpg', watt: '10 W', price: '$200', life: 'LED 10–15 yrs', note: 'A tidy desk companion with a gentle, useful readout.' },
      { name: 'Lounge Floor Lamp', img: 'img/flex%20lamp4.jpg', watt: '40 W', price: '$300', life: '5–10 yrs', note: 'Warm pools of light for reading corners and living rooms.' },
      { name: 'Sheltered Table Lamp', img: 'img/flex%20lamp5.jpg', watt: '40 W', price: '$400', life: '7–13 yrs', note: 'Ambience for patios and other sheltered outdoor seating.' },
      { name: 'Studio Task Lamp', img: 'img/flex%20lamp6.jpg', watt: '50 W', price: '$200', life: '5–10 yrs', note: 'Adjustable focus for workbenches, studios and offices.' }
    ]
  },
  {
    id: 'outdoor', label: 'Outdoor Lights', products: [
      { name: 'Path Marker Light', img: 'img/flex%20outdoor1.jpg', watt: '5 W', price: '$400', life: '20k–25k hrs', note: 'Guides walkways with a low, safe glow after dark.' },
      { name: 'Garden Wall Wash', img: 'img/flex%20outdoor2.jpg', watt: '60 W', price: '$100', life: '10–15 yrs', note: 'Soft grazing light for textures, planting and architecture.' },
      { name: 'Deck Post Light', img: 'img/flex%20outdoor3.jpg', watt: '10 W', price: '$200', life: 'LED 10–15 yrs', note: 'A compact marker for steps, deck edges and garden beds.' },
      { name: 'Courtyard Lantern', img: 'img/flex%20outdoor4.jpg', watt: '40 W', price: '$300', life: '5–10 yrs', note: 'A welcoming beacon for entries, courtyards and porches.' },
      { name: 'Covered Patio Sconce', img: 'img/flex%20outdoor5.jpg', watt: '40 W', price: '$400', life: '7–13 yrs', note: 'Layered ambience for sheltered outdoor rooms.' },
      { name: 'Entry Flood Light', img: 'img/flex%20outdoor6.jpg', watt: '50 W', price: '$200', life: '5–10 yrs', note: 'Reliable visibility exactly where you need it most.' }
    ]
  },
  {
    id: 'fans', label: 'Fans', products: [
      { name: 'Airflow Ceiling Fan', img: 'img/fan1.jpg', watt: '5 W', price: '$400', life: '20k–25k hrs', note: 'Quiet circulation with an integrated light kit.' },
      { name: 'Breeze Mini Fan', img: 'img/fan2.jpg', watt: '60 W', price: '$100', life: '10–15 yrs', note: 'Compact airflow for bedrooms, study rooms and small offices.' },
      { name: 'Remote Fan Light', img: 'img/fan3.jpg', watt: '10 W', price: '$200', life: 'LED 10–15 yrs', note: 'Set comfort and glow from anywhere in the room.' },
      { name: 'Living Room Fan', img: 'img/fan4.jpg', watt: '40 W', price: '$300', life: '5–10 yrs', note: 'A clean silhouette that moves air without noise.' },
      { name: 'Veranda Fan', img: 'img/fan5.jpg', watt: '40 W', price: '$400', life: '7–13 yrs', note: 'Outdoor-rated comfort for porches, patios and verandas.' },
      { name: 'Everyday Fan Light', img: 'img/fan6.jpg', watt: '50 W', price: '$200', life: '5–10 yrs', note: 'Simple, dependable airflow for any room in the house.' }
    ]
  },
  {
    id: 'accents', label: 'Home Accents', products: [
      { name: 'Ambient Accent Light', img: 'img/flex%20home1.jpg', watt: '5 W', price: '$400', life: '20k–25k hrs', note: 'A small glow that changes the feeling of a whole room.' },
      { name: 'Shelf Highlight', img: 'img/flex%20home2.jpg', watt: '60 W', price: '$100', life: '10–15 yrs', note: 'Show off art, books and collected objects with care.' },
      { name: 'Nook Night Light', img: 'img/flex%20home3.jpg', watt: '10 W', price: '$200', life: 'LED 10–15 yrs', note: 'Gentle guidance for late-night corners and hallways.' },
      { name: 'Console Glow Bar', img: 'img/flex%20home4.jpg', watt: '40 W', price: '$300', life: '5–10 yrs', note: 'Under-cabinet light with a clean, almost hidden profile.' },
      { name: 'Accent Wall Wash', img: 'img/flex%20home5.jpg', watt: '40 W', price: '$400', life: '7–13 yrs', note: 'A soft halo for textured walls and feature surfaces.' },
      { name: 'Tabletop Mood Light', img: 'img/flex%20home6.jpg', watt: '50 W', price: '$200', life: '5–10 yrs', note: 'Portable ambience for shelves, side tables and desks.' }
    ]
  }
];

const galleryImages = [
  { src: 'img/gallery1.jpg', label: 'Warm living room' },
  { src: 'img/gallery2.jpg', label: 'Chandelier detail' },
  { src: 'img/gallery3.jpg', label: 'Catalog styling' },
  { src: 'img/gallery4.jpg', label: 'Modern room light' },
  { src: 'img/wall%20flex2.jpg', label: 'Wall light pairing' },
  { src: 'img/flex%20outdoor4.jpg', label: 'Outdoor dining' },
  { src: 'img/flex%20lamp3.jpg', label: 'Bedside glow' },
  { src: 'img/fan2.jpg', label: 'Fan and light kit' }
];

const allProducts = categories.flatMap(c =>
  c.products.map(p => ({ ...p, category: c.label, categoryId: c.id }))
);

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* Contact configuration */
const CONTACT_EMAIL = 'raufuabdullahmail@gmail.com';
const WHATSAPP_NUMBER = '2348035486527';
// Optional: set this to a Formspree/Getform endpoint for silent server-side delivery.
// Leave empty to open a prefilled Gmail compose window instead.
const FORM_ENDPOINT = '';

/* ---------- Announcements ---------- */
const announcements = [
  'Free delivery on orders over $500',
  'Request a quote — reply within 24 hours',
  'Spare-part support on selected collections',
  'Ceiling, wall, table and garden lighting in one place'
];
let announceIndex = 0;
setInterval(() => {
  announceIndex = (announceIndex + 1) % announcements.length;
  const el = $('#announce-text');
  if (el) { el.style.opacity = '0'; setTimeout(() => { el.textContent = announcements[announceIndex]; el.style.opacity = '1'; }, 220); }
}, 4200);
$('#announce-text').style.transition = 'opacity .2s';

/* ---------- Navigation ---------- */
const menuToggle = $('#menu-toggle');
const nav = $('#primary-nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});

const dropToggle = $('.nav-drop-toggle');
const navPanel = $('#nav-panel');
dropToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  const open = navPanel.hidden;
  navPanel.hidden = !open;
  dropToggle.setAttribute('aria-expanded', String(open));
});
document.addEventListener('click', (e) => {
  if (!navPanel.hidden && !e.target.closest('.nav-dropdown')) {
    navPanel.hidden = true;
    dropToggle.setAttribute('aria-expanded', 'false');
  }
});
$$('#primary-nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  navPanel.hidden = true;
  dropToggle.setAttribute('aria-expanded', 'false');
}));

/* ---------- Collection carousel ---------- */
const filterBar = $('#filter-bar');
const track = $('#product-track');
let activeCategory = 'all';

const tabs = [{ id: 'all', label: 'All lighting' }, ...categories.map(c => ({ id: c.id, label: c.label }))];
tabs.forEach(tab => {
  const btn = document.createElement('button');
  btn.className = 'filter-btn';
  btn.type = 'button';
  btn.role = 'tab';
  btn.dataset.category = tab.id;
  btn.textContent = tab.label;
  btn.setAttribute('aria-selected', String(tab.id === activeCategory));
  filterBar.appendChild(btn);
});
$$('.filter-btn', filterBar).forEach(btn => btn.addEventListener('click', () => setCategory(btn.dataset.category)));

function setCategory(id, scroll = false) {
  activeCategory = id;
  $$('.filter-btn', filterBar).forEach(btn => btn.setAttribute('aria-selected', String(btn.dataset.category === id)));
  renderProducts();
  track.scrollTo({ left: 0, behavior: 'smooth' });
  if (scroll) $('#collections').scrollIntoView({ behavior: 'smooth' });
}

function renderProducts() {
  const list = activeCategory === 'all' ? allProducts : (categories.find(c => c.id === activeCategory)?.products || []).map(p => ({ ...p, category: categories.find(c => c.id === activeCategory).label }));
  track.innerHTML = list.map(p => `
    <article class="product-card">
      <div class="product-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
        <span class="product-chip">${p.category || ''}</span>
      </div>
      <div class="product-body">
        <h3>${p.name}</h3>
        <p>${p.note}</p>
        <div class="product-specs"><span><strong>${p.watt}</strong> wattage</span><span><strong>${p.life}</strong> lifespan</span></div>
        <span class="product-price">${p.price}</span>
        <a class="product-action" href="#contact">Add to quote →</a>
      </div>
    </article>`).join('');
  updateCarouselButtons();
}

const prevBtn = $('#carousel-prev');
const nextBtn = $('#carousel-next');
function updateCarouselButtons() {
  const max = track.scrollWidth - track.clientWidth;
  prevBtn.disabled = track.scrollLeft < 8;
  nextBtn.disabled = track.scrollLeft > max - 8;
}
function slide(dir) {
  const card = $('.product-card', track);
  const amount = card ? card.getBoundingClientRect().width + 22 : 340;
  track.scrollBy({ left: dir * amount, behavior: 'smooth' });
}
prevBtn.addEventListener('click', () => slide(-1));
nextBtn.addEventListener('click', () => slide(1));
track.addEventListener('scroll', updateCarouselButtons, { passive: true });
window.addEventListener('resize', updateCarouselButtons);
renderProducts();

/* Jump links from dropdown / LED tiles / footer */
$$('[data-jump]').forEach(el => el.addEventListener('click', () => setCategory(el.dataset.jump)));

/* ---------- Gallery lightbox ---------- */
const galleryGrid = $('#gallery-grid');
galleryGrid.innerHTML = galleryImages.map((img, i) => `
  <button class="gallery-item" type="button" data-index="${i}" data-label="${img.label}" aria-label="Open image: ${img.label}">
    <img src="${img.src}" alt="${img.label}" loading="lazy" />
  </button>`).join('');

const lightbox = $('#lightbox');
const lightboxImg = $('#lightbox-img');
const lightboxCaption = $('#lightbox-caption');
let lightboxIndex = 0;
function showLightbox(i) {
  lightboxIndex = (i + galleryImages.length) % galleryImages.length;
  const item = galleryImages[lightboxIndex];
  lightboxImg.src = item.src;
  lightboxImg.alt = item.label;
  lightboxCaption.textContent = `${item.label} · ${lightboxIndex + 1} / ${galleryImages.length}`;
  if (!lightbox.open) lightbox.showModal();
}
$$('.gallery-item', galleryGrid).forEach(btn => btn.addEventListener('click', () => showLightbox(Number(btn.dataset.index))));
$('#lightbox-close').addEventListener('click', () => lightbox.close());
$('#lightbox-prev').addEventListener('click', () => showLightbox(lightboxIndex - 1));
$('#lightbox-next').addEventListener('click', () => showLightbox(lightboxIndex + 1));
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); });
document.addEventListener('keydown', (e) => {
  if (!lightbox.open) return;
  if (e.key === 'ArrowLeft') showLightbox(lightboxIndex - 1);
  if (e.key === 'ArrowRight') showLightbox(lightboxIndex + 1);
});

/* ---------- Search ---------- */
const searchDialog = $('#search-dialog');
const searchInput = $('#search-input');
const searchResults = $('#search-results');

function renderSearch(query = '') {
  const q = query.trim().toLowerCase();
  const matches = q
    ? allProducts.filter(p => `${p.name} ${p.category} ${p.price} ${p.watt} ${p.note}`.toLowerCase().includes(q))
    : allProducts.slice(0, 6);
  if (!matches.length) {
    searchResults.innerHTML = '<p class="search-empty">No matches yet. Try a collection name, a price, or “ceiling”.</p>';
    return;
  }
  searchResults.innerHTML = matches.slice(0, 9).map((p, i) => `
    <button class="search-card" type="button" data-id="${allProducts.indexOf(p)}">
      <img src="${p.img}" alt="${p.name}" />
      <span>${p.category}</span>
      <strong>${p.name}</strong>
    </button>`).join('');
  $$('.search-card', searchResults).forEach(card => card.addEventListener('click', () => {
    const product = allProducts[Number(card.dataset.id)];
    searchDialog.close();
    setCategory(product.categoryId, true);
  }));
}
$('#search-open').addEventListener('click', () => {
  searchDialog.showModal();
  renderSearch('');
  searchInput.focus();
});
$('#search-close').addEventListener('click', () => searchDialog.close());
$('#search-form').addEventListener('submit', (e) => e.preventDefault());
searchInput.addEventListener('input', () => renderSearch(searchInput.value));

/* ---------- Contact form ---------- */
const form = $('#contact-form');
const formStatus = $('#form-status');

function gmailComposeUrl(data) {
  const subject = encodeURIComponent(`New Luxora inquiry from ${data.name}`);
  const body = encodeURIComponent(
    `Hello Luxora,\n\nI'd like to ask about your lighting.\n\n` +
    `Name: ${data.name}\n` +
    `Email: ${data.email}\n` +
    `Phone: ${data.phone || 'Not provided'}\n` +
    `Interested in: ${data.interest || 'Not specified'}\n\n` +
    `${data.message}\n\nSent from the Luxora website.`
  );
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${subject}&body=${body}`;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!form.checkValidity()) {
    formStatus.style.color = '#b4472f';
    formStatus.textContent = 'Please complete the required fields before sending.';
    form.reportValidity();
    return;
  }

  const data = Object.fromEntries(new FormData(form).entries());
  formStatus.style.color = '#3c7c62';

  if (FORM_ENDPOINT) {
    formStatus.textContent = 'Sending your inquiry…';
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, _to: CONTACT_EMAIL })
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      formStatus.textContent = 'Thanks — your inquiry was sent. We usually reply within one working day.';
      form.reset();
    } catch (err) {
      formStatus.style.color = '#b4472f';
      formStatus.textContent = 'Could not send automatically. Please email us directly or use WhatsApp.';
    }
    return;
  }

  // No backend configured: open Gmail with the message prefilled for the visitor to send.
  const url = gmailComposeUrl(data);
  formStatus.innerHTML = `Gmail opened with your inquiry — press Send to finish. <a href="${url}" target="_blank" rel="noopener">Open Gmail again</a>`;
  window.open(url, '_blank', 'noopener');
});

/* ---------- Back to top ---------- */
const toTop = $('#to-top');
window.addEventListener('scroll', () => toTop.classList.toggle('visible', window.scrollY > 420), { passive: true });
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ---------- Reveal on scroll ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
  });
}, { threshold: 0.12 });
$$('.reveal').forEach(el => revealObserver.observe(el));

$('#year').textContent = new Date().getFullYear();
