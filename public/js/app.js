/* -------------------------------------------------------------
   Siri Beauty Spot & Makeover - App Logic (With Pastel Pink Beams Canvas & Home Services)
   ------------------------------------------------------------- */

let currentCategory = 'hair';
let currentBookingStep = 1;
let selectedBookingData = {
  category: 'hair',
  treatment: '',
  date: '',
  time: '09:30 AM',
  artist: 'Any Available Senior Stylist',
  name: '',
  phone: '',
  email: ''
};

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Animated Pastel Pink Beams Canvas Background
  initPastelPinkBeamsCanvas();

  // 2. Initial Renderings
  renderServices(currentCategory);
  renderGalleryBelt('all');
  renderPackages();
  renderTestimonials();

  // 3. Initialize Before/After Slider
  initBeforeAfterSlider();

  // 4. Set minimum date for booking input to today
  const dateInput = document.getElementById('bookingDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  // 5. Close megamenu on outside click
  document.addEventListener('click', (e) => {
    const dropdown = document.getElementById('servicesDropdown');
    if (dropdown && !dropdown.contains(e.target)) {
      dropdown.classList.remove('open');
    }
  });

  // 6. Setup gallery filter listeners
  setupGalleryFilters();
});

/* -------------------------------------------------------------
   MEGAMENU DROPDOWN TOGGLE CONTROLLER
   ------------------------------------------------------------- */
function toggleServicesDropdown(e) {
  if (e) e.preventDefault();
  const dropdown = document.getElementById('servicesDropdown');
  if (dropdown) {
    dropdown.classList.toggle('open');
  }
}

/* -------------------------------------------------------------
   ANIMATED PASTEL PINK BEAMS CANVAS BACKGROUND RENDERER
   ------------------------------------------------------------- */
function initPastelPinkBeamsCanvas() {
  const canvas = document.getElementById('beamsCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let animationFrameId;
  const MINIMUM_BEAMS = 26;
  let beams = [];

  function createBeam(width, height) {
    const angle = -35 + Math.random() * 12;
    return {
      x: Math.random() * width * 1.5 - width * 0.25,
      y: Math.random() * height * 1.5 - height * 0.25,
      width: 50 + Math.random() * 80,
      length: height * 2.2,
      angle: angle,
      speed: 2.0 + Math.random() * 2.4,
      opacity: 0.5 + Math.random() * 0.3,
      hue: 330 + Math.random() * 25,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: 0.04 + Math.random() * 0.05
    };
  }

  function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    const parent = canvas.parentElement || document.body;
    canvas.width = parent.clientWidth * dpr;
    canvas.height = parent.clientHeight * dpr;
    ctx.scale(dpr, dpr);

    const totalBeams = Math.floor(MINIMUM_BEAMS * 1.5);
    beams = Array.from({ length: totalBeams }, () => createBeam(parent.clientWidth, parent.clientHeight));
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  function resetBeam(beam, index, totalBeams) {
    const parent = canvas.parentElement || document.body;
    const spacing = parent.clientWidth / 3;
    const column = index % 3;

    beam.y = parent.clientHeight + 150;
    beam.x = column * spacing + spacing / 2 + (Math.random() - 0.5) * spacing * 0.5;
    beam.width = 60 + Math.random() * 90;
    beam.speed = 1.8 + Math.random() * 2.2;
    beam.hue = 330 + (index * 25) / totalBeams;
    beam.opacity = 0.5 + Math.random() * 0.3;
    return beam;
  }

  function drawBeam(beam) {
    ctx.save();
    ctx.translate(beam.x, beam.y);
    ctx.rotate((beam.angle * Math.PI) / 180);

    const pulsingOpacity = beam.opacity * (0.85 + Math.sin(beam.pulse) * 0.25);
    const gradient = ctx.createLinearGradient(0, 0, 0, beam.length);

    gradient.addColorStop(0, `hsla(${beam.hue}, 88%, 72%, 0)`);
    gradient.addColorStop(0.1, `hsla(${beam.hue}, 88%, 72%, ${pulsingOpacity * 0.6})`);
    gradient.addColorStop(0.4, `hsla(${beam.hue}, 88%, 72%, ${pulsingOpacity})`);
    gradient.addColorStop(0.6, `hsla(${beam.hue}, 88%, 72%, ${pulsingOpacity})`);
    gradient.addColorStop(0.9, `hsla(${beam.hue}, 88%, 72%, ${pulsingOpacity * 0.6})`);
    gradient.addColorStop(1, `hsla(${beam.hue}, 88%, 72%, 0)`);

    ctx.fillStyle = gradient;
    ctx.fillRect(-beam.width / 2, 0, beam.width, beam.length);
    ctx.restore();
  }

  function animate() {
    const parent = canvas.parentElement || document.body;
    ctx.clearRect(0, 0, parent.clientWidth, parent.clientHeight);

    beams.forEach((beam, index) => {
      beam.y -= beam.speed;
      beam.x += Math.sin(beam.pulse) * 0.6;
      beam.pulse += beam.pulseSpeed;

      if (beam.y + beam.length < -150) {
        resetBeam(beam, index, beams.length);
      }

      drawBeam(beam);
    });

    animationFrameId = requestAnimationFrame(animate);
  }

  animate();
}

/* -------------------------------------------------------------
   PAGE NAVIGATION CONTROLLER (Home vs Dedicated Service Page)
   ------------------------------------------------------------- */
function showMainHomeView() {
  const homeView = document.getElementById('mainHomeView');
  const serviceView = document.getElementById('servicePageView');

  if (homeView && serviceView) {
    serviceView.classList.add('hidden');
    homeView.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function openServicePage(category) {
  currentCategory = category;
  const homeView = document.getElementById('mainHomeView');
  const serviceView = document.getElementById('servicePageView');
  const catData = salonData.categories[category] || salonData.categories['hair'];

  // Close megamenu if open
  const dropdown = document.getElementById('servicesDropdown');
  if (dropdown) dropdown.classList.remove('open');

  if (homeView && serviceView) {
    homeView.classList.add('hidden');
    serviceView.classList.remove('hidden');

    const categoryTitle = catData.name || catData.title || 'Service Category';
    document.getElementById('breadcrumbCategory').innerText = categoryTitle;
    document.getElementById('servicePageTitle').innerText = categoryTitle;
    document.getElementById('servicePageTagline').innerText = catData.tagline;

    const descBox = document.getElementById('servicePageDescriptionBox');
    if (descBox) {
      descBox.innerHTML = `<p class="service-page-desc">${catData.description}</p>`;
    }

    const banner = document.getElementById('servicePageBanner');
    if (banner) {
      banner.style.backgroundImage = `linear-gradient(180deg, rgba(46, 24, 34, 0.75) 0%, rgba(46, 24, 34, 0.9) 100%), url('${catData.bannerImage}')`;
    }

    renderServicePageGrid(category);

    const switcherBtns = document.querySelectorAll('.switcher-btn');
    switcherBtns.forEach(btn => {
      if (btn.dataset.cat === category) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function toggleFeatureSelection(liElement, e) {
  if (e) e.stopPropagation();
  liElement.classList.toggle('selected');
  const title = liElement.innerText.replace('✓', '').trim();
  showToast(liElement.classList.contains('selected') ? `Selected feature: ${title}` : `Deselected: ${title}`);
}

function renderServicePageGrid(cat) {
  const grid = document.getElementById('servicePageGrid');
  if (!grid) return;

  const serviceList = salonData.services[cat] || [];

  if (serviceList.length === 0) {
    grid.innerHTML = `<p class="text-center">No services found in this category.</p>`;
    return;
  }

  let html = '';
  serviceList.forEach(item => {
    html += `
      <div class="service-card interactive-card">
        <div class="service-card-banner" onclick="openLightbox('${item.image}', '${item.title}', '${item.price}')" title="Click to view full image zoom">
          <img src="${item.image}" alt="${item.title}">
          <span class="service-price-tag">${item.price}</span>
          <span class="expand-badge">🔍 Zoom Artwork ↗</span>
        </div>
        <div class="service-card-body">
          <span class="service-duration">Duration: ${item.duration}</span>
          <h3 class="service-card-title">${item.title}</h3>
          <p class="service-card-desc">${item.desc}</p>
          
          <ul class="service-features-list interactive-features">
            ${item.features.map(f => `<li onclick="toggleFeatureSelection(this, event)" title="Click to toggle feature">${f}</li>`).join('')}
          </ul>

          <div class="service-card-actions">
            <button class="btn btn-primary btn-block" onclick="openBookingForService('${cat}', '${item.title}')">
              Reserve This Treatment
            </button>
          </div>
        </div>
      </div>
    `;
  });

  grid.innerHTML = html;
}

/* -------------------------------------------------------------
   SERVICES CATALOG OVERVIEW CONTROLLER
   ------------------------------------------------------------- */
function selectServiceCategory(cat) {
  currentCategory = cat;

  const tabBtns = document.querySelectorAll('#serviceTabs .tab-btn');
  tabBtns.forEach(btn => {
    if (btn.dataset.category === cat) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  renderServices(cat);
}

function renderServices(cat) {
  const container = document.getElementById('serviceContentWrapper');
  if (!container) return;

  const serviceList = salonData.services[cat] || [];

  if (serviceList.length === 0) {
    container.innerHTML = `<p class="text-center">No services found in this category.</p>`;
    return;
  }

  let html = `<div class="service-grid">`;
  serviceList.forEach(item => {
    html += `
      <div class="service-card interactive-card">
        <div class="service-card-banner" onclick="openLightbox('${item.image}', '${item.title}', '${item.price}')" title="Click to view full image zoom">
          <img src="${item.image}" alt="${item.title}">
          <span class="service-price-tag">${item.price}</span>
          <span class="expand-badge">🔍 Zoom Artwork ↗</span>
        </div>
        <div class="service-card-body">
          <span class="service-duration">Duration: ${item.duration}</span>
          <h3 class="service-card-title">${item.title}</h3>
          <p class="service-card-desc">${item.desc}</p>
          
          <ul class="service-features-list interactive-features">
            ${item.features.map(f => `<li onclick="toggleFeatureSelection(this, event)" title="Click to toggle feature">${f}</li>`).join('')}
          </ul>
          
          <div class="service-card-actions">
            <button class="btn btn-secondary btn-block" onclick="openServicePage('${cat}')">
              Open Dedicated Service Page →
            </button>
          </div>
        </div>
      </div>
    `;
  });
  html += `</div>`;

  container.innerHTML = html;
}

/* -------------------------------------------------------------
   INFINITE SCROLLING BELT WORK GALLERY CONTROLLER
   ------------------------------------------------------------- */
function setupGalleryFilters() {
  const filterBtns = document.querySelectorAll('#galleryFilters .filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderGalleryBelt(btn.dataset.filter);
    });
  });
}

function renderGalleryBelt(filter) {
  const track1 = document.getElementById('marqueeTrack1');
  const track2 = document.getElementById('marqueeTrack2');

  if (!track1 || !track2) return;

  const items = salonData.gallery.filter(g => filter === 'all' || g.category === filter);

  if (items.length === 0) {
    track1.innerHTML = `<p class="text-center">No works found in this filter.</p>`;
    track2.innerHTML = '';
    return;
  }

  const loopItems = [...items, ...items, ...items, ...items];
  const loopItemsReverse = [...items].reverse();
  const loopItemsReverseQuad = [...loopItemsReverse, ...loopItemsReverse, ...loopItemsReverse, ...loopItemsReverse];

  let html1 = '';
  loopItems.forEach(item => {
    html1 += `
      <div class="marquee-card" onclick="openLightbox('${item.image}', '${item.title}', '${item.category.toUpperCase()}')">
        <img src="${item.image}" alt="${item.title}" loading="lazy">
        <div class="marquee-card-overlay">
          <span class="gallery-cat">${item.category}</span>
          <h4 class="gallery-title">${item.title}</h4>
        </div>
      </div>
    `;
  });

  let html2 = '';
  loopItemsReverseQuad.forEach(item => {
    html2 += `
      <div class="marquee-card" onclick="openLightbox('${item.image}', '${item.title}', '${item.category.toUpperCase()}')">
        <img src="${item.image}" alt="${item.title}" loading="lazy">
        <div class="marquee-card-overlay">
          <span class="gallery-cat">${item.category}</span>
          <h4 class="gallery-title">${item.title}</h4>
        </div>
      </div>
    `;
  });

  track1.innerHTML = html1;
  track2.innerHTML = html2;
}

function openLightbox(imgSrc, title, category) {
  const modal = document.getElementById('lightboxModal');
  const img = document.getElementById('lightboxImg');
  const titleEl = document.getElementById('lightboxTitle');
  const catEl = document.getElementById('lightboxCategory');

  if (modal && img) {
    img.src = imgSrc;
    if (titleEl) titleEl.innerText = title;
    if (catEl) catEl.innerText = category;
    modal.classList.add('open');
  }
}

function closeLightbox() {
  const modal = document.getElementById('lightboxModal');
  if (modal) modal.classList.remove('open');
}

/* -------------------------------------------------------------
   BEFORE / AFTER SLIDER SHOWCASE
   ------------------------------------------------------------- */
function initBeforeAfterSlider() {
  const container = document.getElementById('baSlider');
  const afterImg = document.getElementById('baAfterImage');
  const handle = document.getElementById('baHandle');

  if (!container || !afterImg || !handle) return;

  let isDragging = false;

  const updateSlider = (x) => {
    const rect = container.getBoundingClientRect();
    let offsetX = x - rect.left;
    if (offsetX < 0) offsetX = 0;
    if (offsetX > rect.width) offsetX = rect.width;

    const percentage = (offsetX / rect.width) * 100;
    afterImg.style.width = `${percentage}%`;
    handle.style.left = `${percentage}%`;
  };

  handle.addEventListener('mousedown', () => isDragging = true);
  window.addEventListener('mouseup', () => isDragging = false);
  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    updateSlider(e.clientX);
  });

  handle.addEventListener('touchstart', () => isDragging = true);
  window.addEventListener('touchend', () => isDragging = false);
  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    updateSlider(e.touches[0].clientX);
  });
}

/* -------------------------------------------------------------
   PACKAGES & TESTIMONIALS RENDERERS
   ------------------------------------------------------------- */
function renderPackages() {
  const grid = document.getElementById('packagesGrid');
  if (!grid) return;

  let html = '';
  salonData.packages.forEach(pkg => {
    html += `
      <div class="package-card ${pkg.featured ? 'featured' : ''}">
        ${pkg.badge ? `<span class="package-badge">${pkg.badge}</span>` : ''}
        <h3 class="package-name">${pkg.name}</h3>
        <div class="package-price">
          ${pkg.price} <span>${pkg.originalPrice}</span>
        </div>
        <ul class="package-inclusions">
          ${pkg.inclusions.map(inc => `<li>${inc}</li>`).join('')}
        </ul>
        <button class="btn ${pkg.featured ? 'btn-primary' : 'btn-secondary'} btn-block" onclick="openBookingForService('home', '${pkg.name}')">
          Book Package Now
        </button>
      </div>
    `;
  });

  grid.innerHTML = html;
}

function renderTestimonials() {
  const grid = document.getElementById('testimonialsGrid');
  if (!grid) return;

  let html = '';
  salonData.testimonials.forEach(t => {
    html += `
      <div class="testimonial-card">
        <div>
          <div class="testimonial-stars">${t.rating}</div>
          <p class="testimonial-quote">"${t.quote}"</p>
        </div>
        <div class="testimonial-author">
          <div class="author-avatar">${t.name.charAt(0)}</div>
          <div class="author-info">
            <strong>${t.name}</strong>
            <span>${t.role}</span>
          </div>
        </div>
      </div>
    `;
  });

  grid.innerHTML = html;
}

/* -------------------------------------------------------------
   INTERACTIVE BOOKING MODAL WIZARD
   ------------------------------------------------------------- */
function openBookingModal() {
  const modal = document.getElementById('bookingModal');
  if (modal) {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    updateModalServiceOptions(selectedBookingData.category || 'hair');
    goToBookingStep(1);
  }
}

function closeBookingModal() {
  const modal = document.getElementById('bookingModal');
  if (modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }
}

function openBookingForService(category, treatmentName) {
  selectedBookingData.category = category;
  selectedBookingData.treatment = treatmentName;

  const radios = document.querySelectorAll('input[name="modalCategory"]');
  radios.forEach(r => {
    if (r.value === category) {
      r.checked = true;
      r.parentElement.classList.add('active');
    } else {
      r.parentElement.classList.remove('active');
    }
  });

  openBookingModal();
  updateModalServiceOptions(category, treatmentName);
}

function updateModalServiceOptions(category, selectedTreatment = '') {
  selectedBookingData.category = category;
  const select = document.getElementById('modalServiceSelect');
  if (!select) return;

  const services = salonData.services[category] || [];
  let optionsHtml = '';

  if (services.length > 0) {
    services.forEach(s => {
      const isSel = s.title === selectedTreatment ? 'selected' : '';
      optionsHtml += `<option value="${s.title}" ${isSel}>${s.title} (${s.price})</option>`;
    });
  } else {
    optionsHtml = `<option value="Doorstep Home Pamper Consultation">Doorstep Home Pamper Consultation</option>`;
  }

  select.innerHTML = optionsHtml;
}

function goToBookingStep(step) {
  currentBookingStep = step;

  const step1Content = document.getElementById('step1Content');
  const step2Content = document.getElementById('step2Content');
  const step3Content = document.getElementById('step3Content');

  const ind1 = document.getElementById('step1Indicator');
  const ind2 = document.getElementById('step2Indicator');
  const ind3 = document.getElementById('step3Indicator');

  [step1Content, step2Content, step3Content].forEach(c => c && c.classList.add('hidden'));
  [ind1, ind2, ind3].forEach(i => i && i.classList.remove('active'));

  if (step === 1) {
    step1Content && step1Content.classList.remove('hidden');
    ind1 && ind1.classList.add('active');
  } else if (step === 2) {
    const select = document.getElementById('modalServiceSelect');
    if (select) selectedBookingData.treatment = select.value;
    
    step2Content && step2Content.classList.remove('hidden');
    ind2 && ind2.classList.add('active');
  } else if (step === 3) {
    const dateInput = document.getElementById('bookingDate');
    const timeInput = document.getElementById('bookingTime');
    const artistInput = document.getElementById('bookingArtist');

    if (dateInput) selectedBookingData.date = dateInput.value;
    if (timeInput) selectedBookingData.time = timeInput.value;
    if (artistInput) selectedBookingData.artist = artistInput.value;

    const summaryBox = document.getElementById('bookingSummaryBox');
    if (summaryBox) {
      summaryBox.innerHTML = `
        <strong>Booking Details Summary:</strong><br>
        • <strong>Treatment:</strong> ${selectedBookingData.treatment}<br>
        • <strong>Date & Slot:</strong> ${selectedBookingData.date || 'Today'} at ${selectedBookingData.time}<br>
        • <strong>Specialist:</strong> ${selectedBookingData.artist}
      `;
    }

    step3Content && step3Content.classList.remove('hidden');
    ind3 && ind3.classList.add('active');
  }
}

function handleBookingSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('bName').value;
  const phone = document.getElementById('bPhone').value;

  closeBookingModal();
  showToast(`Appointment Confirmed for ${name} at Siri Beauty Spot & Makeover! Details sent to ${phone}.`);
}

/* -------------------------------------------------------------
   CONTACT FORM & TOAST UTILITIES
   ------------------------------------------------------------- */
function handleContactSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('cName').value;
  showToast(`Thank you ${name}! A Siri Beauty Spot consultant will call you back within 15 minutes.`);
  e.target.reset();
}

function toggleMobileNav() {
  const drawer = document.getElementById('mobileDrawer');
  if (drawer) {
    drawer.classList.toggle('open');
  }
}

function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerText = message;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.4s ease';
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}
