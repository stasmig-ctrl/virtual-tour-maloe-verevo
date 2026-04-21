// ===== Tour Data =====
const tourScenes = [
  {
    id: 'exterior-front',
    name: 'Фасад дома',
    category: 'exterior',
    image: './assets/photos/photo-10.jpg',
    thumb: './assets/thumbs/thumb-10.jpg',
    hfov: 100,
    pitch: 0,
    yaw: 0,
    hotspots: [
      { pitch: -5, yaw: -15, target: 'terrace', label: 'Терраса' },
      { pitch: -2, yaw: 40, target: 'exterior-side', label: 'Вид сбоку' }
    ]
  },
  {
    id: 'exterior-side',
    name: 'Дом — вид сбоку',
    category: 'exterior',
    image: './assets/photos/photo-07.jpg',
    thumb: './assets/thumbs/thumb-07.jpg',
    hfov: 100,
    pitch: 0,
    yaw: 0,
    hotspots: [
      { pitch: -5, yaw: -30, target: 'exterior-front', label: 'Фасад' },
      { pitch: -5, yaw: 30, target: 'exterior-back', label: 'Задний двор' }
    ]
  },
  {
    id: 'exterior-back',
    name: 'Задний двор',
    category: 'exterior',
    image: './assets/photos/photo-08.jpg',
    thumb: './assets/thumbs/thumb-08.jpg',
    hfov: 100,
    pitch: 0,
    yaw: 0,
    hotspots: [
      { pitch: -5, yaw: -30, target: 'exterior-side', label: 'Вид сбоку' },
      { pitch: -8, yaw: 20, target: 'yard', label: 'Участок' }
    ]
  },
  {
    id: 'yard',
    name: 'Участок',
    category: 'exterior',
    image: './assets/photos/photo-15.jpg',
    thumb: './assets/thumbs/thumb-15.jpg',
    hfov: 110,
    pitch: 0,
    yaw: 0,
    hotspots: [
      { pitch: -2, yaw: 0, target: 'exterior-front', label: 'К дому' }
    ]
  },
  {
    id: 'terrace',
    name: 'Терраса',
    category: 'exterior',
    image: './assets/photos/photo-13.jpg',
    thumb: './assets/thumbs/thumb-13.jpg',
    hfov: 100,
    pitch: -5,
    yaw: 0,
    hotspots: [
      { pitch: -5, yaw: -20, target: 'exterior-front', label: 'Фасад' },
      { pitch: -5, yaw: 20, target: 'entrance', label: 'Вход в дом' }
    ]
  },
  {
    id: 'entrance',
    name: 'Тамбур',
    category: 'interior',
    image: './assets/photos/photo-25.jpg',
    thumb: './assets/thumbs/thumb-25.jpg',
    hfov: 90,
    pitch: 0,
    yaw: 0,
    hotspots: [
      { pitch: -5, yaw: -10, target: 'terrace', label: 'Терраса' },
      { pitch: -5, yaw: 20, target: 'hallway', label: 'Коридор' }
    ]
  },
  {
    id: 'hallway',
    name: 'Коридор',
    category: 'interior',
    image: './assets/photos/photo-26.jpg',
    thumb: './assets/thumbs/thumb-26.jpg',
    hfov: 95,
    pitch: 0,
    yaw: 0,
    hotspots: [
      { pitch: -2, yaw: -20, target: 'bedroom1', label: 'Спальня 1' },
      { pitch: -2, yaw: 20, target: 'bedroom2', label: 'Спальня 2' },
      { pitch: -5, yaw: 0, target: 'living-1', label: 'Кухня-гостиная' },
      { pitch: 0, yaw: -40, target: 'entrance', label: 'Тамбур' }
    ]
  },
  {
    id: 'hallway-attic',
    name: 'Коридор — лестница',
    category: 'interior',
    image: './assets/photos/photo-40.jpg',
    thumb: './assets/thumbs/thumb-40.jpg',
    hfov: 90,
    pitch: 5,
    yaw: 0,
    hotspots: [
      { pitch: -5, yaw: -20, target: 'hallway', label: 'Коридор' },
      { pitch: -5, yaw: 30, target: 'bathroom', label: 'Санузел' }
    ]
  },
  {
    id: 'living-1',
    name: 'Кухня-гостиная',
    category: 'interior',
    image: './assets/photos/photo-30.jpg',
    thumb: './assets/thumbs/thumb-30.jpg',
    hfov: 100,
    pitch: 0,
    yaw: 0,
    hotspots: [
      { pitch: -2, yaw: -40, target: 'hallway', label: 'Коридор' },
      { pitch: -2, yaw: 40, target: 'living-2', label: 'Гостиная (ракурс 2)' },
      { pitch: 0, yaw: 0, target: 'living-3', label: 'Гостиная (ракурс 3)' }
    ]
  },
  {
    id: 'living-2',
    name: 'Кухня-гостиная — окна',
    category: 'interior',
    image: './assets/photos/photo-32.jpg',
    thumb: './assets/thumbs/thumb-32.jpg',
    hfov: 100,
    pitch: 0,
    yaw: 0,
    hotspots: [
      { pitch: -2, yaw: -30, target: 'living-1', label: 'Гостиная' },
      { pitch: -2, yaw: 30, target: 'living-4', label: 'Вид на двери' }
    ]
  },
  {
    id: 'living-3',
    name: 'Кухня-гостиная — трек',
    category: 'interior',
    image: './assets/photos/photo-35.jpg',
    thumb: './assets/thumbs/thumb-35.jpg',
    hfov: 100,
    pitch: 0,
    yaw: 0,
    hotspots: [
      { pitch: -2, yaw: 0, target: 'living-1', label: 'Гостиная' },
      { pitch: -2, yaw: -30, target: 'living-window', label: 'Окна' }
    ]
  },
  {
    id: 'living-4',
    name: 'Кухня-гостиная — панорама',
    category: 'interior',
    image: './assets/photos/photo-31.jpg',
    thumb: './assets/thumbs/thumb-31.jpg',
    hfov: 100,
    pitch: 0,
    yaw: 0,
    hotspots: [
      { pitch: -2, yaw: -20, target: 'living-2', label: 'Гостиная' },
      { pitch: 0, yaw: 30, target: 'terrace', label: 'Терраса' }
    ]
  },
  {
    id: 'living-window',
    name: 'Гостиная — детали окон',
    category: 'interior',
    image: './assets/photos/photo-36.jpg',
    thumb: './assets/thumbs/thumb-36.jpg',
    hfov: 90,
    pitch: 0,
    yaw: 0,
    hotspots: [
      { pitch: -2, yaw: 0, target: 'living-3', label: 'Назад' }
    ]
  },
  {
    id: 'bedroom1',
    name: 'Спальня 1',
    category: 'interior',
    image: './assets/photos/photo-01.jpg',
    thumb: './assets/thumbs/thumb-01.jpg',
    hfov: 95,
    pitch: 0,
    yaw: 0,
    hotspots: [
      { pitch: -5, yaw: 30, target: 'bedroom1-2', label: 'Другой ракурс' },
      { pitch: -5, yaw: -30, target: 'hallway', label: 'Коридор' }
    ]
  },
  {
    id: 'bedroom1-2',
    name: 'Спальня 1 — ракурс 2',
    category: 'interior',
    image: './assets/photos/photo-03.jpg',
    thumb: './assets/thumbs/thumb-03.jpg',
    hfov: 95,
    pitch: 0,
    yaw: 0,
    hotspots: [
      { pitch: -5, yaw: -20, target: 'bedroom1', label: 'Спальня 1' },
      { pitch: -5, yaw: 20, target: 'hallway', label: 'Коридор' }
    ]
  },
  {
    id: 'bedroom2',
    name: 'Спальня 2',
    category: 'interior',
    image: './assets/photos/photo-04.jpg',
    thumb: './assets/thumbs/thumb-04.jpg',
    hfov: 95,
    pitch: 0,
    yaw: 0,
    hotspots: [
      { pitch: -5, yaw: 20, target: 'hallway', label: 'Коридор' }
    ]
  },
  {
    id: 'bathroom',
    name: 'Санузел',
    category: 'interior',
    image: './assets/photos/photo-42.jpg',
    thumb: './assets/thumbs/thumb-42.jpg',
    hfov: 90,
    pitch: 0,
    yaw: 0,
    hotspots: [
      { pitch: -5, yaw: -20, target: 'bathroom-2', label: 'Другой ракурс' },
      { pitch: -5, yaw: 30, target: 'hallway-attic', label: 'Коридор' }
    ]
  },
  {
    id: 'bathroom-2',
    name: 'Санузел — общий вид',
    category: 'interior',
    image: './assets/photos/photo-41.jpg',
    thumb: './assets/thumbs/thumb-41.jpg',
    hfov: 85,
    pitch: 0,
    yaw: 0,
    hotspots: [
      { pitch: -5, yaw: 20, target: 'bathroom', label: 'Санузел' }
    ]
  }
];

// Gallery data
const galleryPhotos = [
  { num: '10', label: 'Фасад дома', cat: 'exterior' },
  { num: '07', label: 'Вид сбоку', cat: 'exterior' },
  { num: '08', label: 'Задний двор', cat: 'exterior' },
  { num: '09', label: 'Вид с угла', cat: 'exterior' },
  { num: '11', label: 'Фасад — боковой', cat: 'exterior' },
  { num: '06', label: 'Крыльцо', cat: 'exterior' },
  { num: '13', label: 'Терраса', cat: 'exterior' },
  { num: '14', label: 'Вид с террасы', cat: 'exterior' },
  { num: '30', label: 'Кухня-гостиная', cat: 'interior' },
  { num: '29', label: 'Кухня-гостиная — ракурс 2', cat: 'interior' },
  { num: '35', label: 'Кухня-гостиная — обзор', cat: 'interior' },
  { num: '31', label: 'Гостиная — панорамные окна', cat: 'interior' },
  { num: '32', label: 'Гостиная — окна', cat: 'interior' },
  { num: '33', label: 'Гостиная — освещение', cat: 'interior' },
  { num: '34', label: 'Гостиная — вид на коридор', cat: 'interior' },
  { num: '27', label: 'Гостиная — высокий потолок', cat: 'interior' },
  { num: '28', label: 'Гостиная — электрощит', cat: 'interior' },
  { num: '36', label: 'Окно и дверь на террасу', cat: 'interior' },
  { num: '01', label: 'Спальня 1', cat: 'interior' },
  { num: '03', label: 'Спальня 1 — ракурс 2', cat: 'interior' },
  { num: '02', label: 'Спальня 1 — дверь', cat: 'interior' },
  { num: '04', label: 'Спальня 2', cat: 'interior' },
  { num: '05', label: 'Спальня 2 — дверь', cat: 'interior' },
  { num: '26', label: 'Коридор', cat: 'interior' },
  { num: '39', label: 'Коридор — двери', cat: 'interior' },
  { num: '40', label: 'Коридор — чердачная лестница', cat: 'interior' },
  { num: '25', label: 'Тамбур', cat: 'interior', portrait: true },
  { num: '24', label: 'Вход', cat: 'interior', portrait: true },
  { num: '42', label: 'Санузел — душевая', cat: 'interior' },
  { num: '41', label: 'Санузел — общий вид', cat: 'interior', portrait: true },
  { num: '37', label: 'Трековые светильники', cat: 'details' },
  { num: '38', label: 'Электрощит', cat: 'details' },
  { num: '12', label: 'Уличный светильник', cat: 'details' },
  { num: '23', label: 'Водосток', cat: 'details' },
  { num: '15', label: 'Участок — панорама', cat: 'yard' },
  { num: '16', label: 'Участок — вид издалека', cat: 'yard' },
  { num: '17', label: 'Участок — дорога', cat: 'yard' },
  { num: '18', label: 'Участок — вывеска', cat: 'yard' },
  { num: '19', label: 'Участок — задний', cat: 'yard' },
  { num: '20', label: 'Септик', cat: 'yard' },
  { num: '21', label: 'Канализация — деталь', cat: 'yard' },
  { num: '22', label: 'Колодец канализации', cat: 'yard' },
];

// ===== State =====
let viewer = null;
let currentSceneIdx = 0;
let autoRotating = false;
let currentFilter = 'all';
let lightboxIdx = 0;
let filteredPhotos = [...galleryPhotos];

// ===== Pannellum Init =====
function initTour() {
  const scene = tourScenes[0];
  viewer = pannellum.viewer('panorama', {
    type: 'equirectangular',
    panorama: scene.image,
    autoLoad: true,
    autoRotate: -2,
    autoRotateInactivityDelay: 3000,
    compass: false,
    showControls: false,
    hfov: scene.hfov,
    minHfov: 50,
    maxHfov: 120,
    pitch: scene.pitch,
    yaw: scene.yaw,
    hotSpots: buildHotspots(scene),
    haov: 180,
    vaov: 120,
    vOffset: 0,
    mouseZoom: true,
    friction: 0.15,
    hotSpotDebug: false
  });

  autoRotating = true;
  document.getElementById('btnAutorotate').classList.add('active');
  buildRoomList();
  updateRoomLabel(scene.name);
  highlightRoom(0);
}

function buildHotspots(scene) {
  return scene.hotspots.map(hs => ({
    pitch: hs.pitch,
    yaw: hs.yaw,
    type: 'custom',
    createTooltipFunc: (hotSpotDiv) => {
      hotSpotDiv.classList.add('custom-hotspot');
      hotSpotDiv.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
        <span class="custom-hotspot-label">${hs.label}</span>
      `;
    },
    clickHandlerFunc: () => {
      navigateToScene(hs.target);
    }
  }));
}

function navigateToScene(sceneId) {
  const idx = tourScenes.findIndex(s => s.id === sceneId);
  if (idx === -1) return;
  const scene = tourScenes[idx];
  currentSceneIdx = idx;

  viewer.destroy();
  viewer = pannellum.viewer('panorama', {
    type: 'equirectangular',
    panorama: scene.image,
    autoLoad: true,
    autoRotate: autoRotating ? -2 : 0,
    autoRotateInactivityDelay: 3000,
    compass: false,
    showControls: false,
    hfov: scene.hfov,
    minHfov: 50,
    maxHfov: 120,
    pitch: scene.pitch,
    yaw: scene.yaw,
    hotSpots: buildHotspots(scene),
    haov: 180,
    vaov: 120,
    vOffset: 0,
    mouseZoom: true,
    friction: 0.15
  });

  updateRoomLabel(scene.name);
  highlightRoom(idx);
}

function updateRoomLabel(name) {
  document.getElementById('roomLabel').textContent = name;
}

function highlightRoom(idx) {
  document.querySelectorAll('.room-item').forEach((el, i) => {
    el.classList.toggle('active', i === idx);
  });
  // Scroll active into view
  const active = document.querySelector('.room-item.active');
  if (active) active.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

// ===== Room List =====
function buildRoomList() {
  const list = document.getElementById('roomList');
  list.innerHTML = tourScenes.map((s, i) => `
    <div class="room-item${i === 0 ? ' active' : ''}" data-idx="${i}">
      <img class="room-thumb" src="${s.thumb}" alt="${s.name}" loading="lazy">
      <span class="room-name">${s.name}</span>
    </div>
  `).join('');

  list.addEventListener('click', (e) => {
    const item = e.target.closest('.room-item');
    if (!item) return;
    const idx = parseInt(item.dataset.idx);
    currentSceneIdx = idx;
    navigateToScene(tourScenes[idx].id);
    // Close mobile nav
    document.getElementById('tourNav').classList.remove('open');
  });
}

// ===== Tour Controls =====
function setupTourControls() {
  document.getElementById('btnPrev').addEventListener('click', () => {
    currentSceneIdx = (currentSceneIdx - 1 + tourScenes.length) % tourScenes.length;
    navigateToScene(tourScenes[currentSceneIdx].id);
  });

  document.getElementById('btnNext').addEventListener('click', () => {
    currentSceneIdx = (currentSceneIdx + 1) % tourScenes.length;
    navigateToScene(tourScenes[currentSceneIdx].id);
  });

  document.getElementById('btnAutorotate').addEventListener('click', () => {
    autoRotating = !autoRotating;
    const btn = document.getElementById('btnAutorotate');
    btn.classList.toggle('active', autoRotating);
    if (viewer) {
      if (autoRotating) {
        viewer.setAutoRotate(-2);
      } else {
        viewer.setAutoRotate(0);
      }
    }
  });

  document.getElementById('btnFullscreen').addEventListener('click', () => {
    // Toggle expanded view 
    const container = document.querySelector('.tour-container');
    container.classList.toggle('expanded');
    const btn = document.getElementById('btnFullscreen');
    btn.classList.toggle('active', container.classList.contains('expanded'));
  });

  // Mobile room toggle
  document.getElementById('roomToggle').addEventListener('click', () => {
    document.getElementById('tourNav').classList.toggle('open');
  });
}

// ===== Gallery =====
function buildGallery() {
  const grid = document.getElementById('galleryGrid');
  grid.innerHTML = filteredPhotos.map((p, i) => `
    <div class="gallery-item${p.portrait ? ' portrait' : ''}" data-idx="${i}">
      <img src="./assets/photos/photo-${p.num}.jpg" alt="${p.label}" loading="lazy">
      <div class="gallery-item-label">${p.label}</div>
    </div>
  `).join('');

  grid.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      lightboxIdx = parseInt(item.dataset.idx);
      openLightbox();
    });
  });
}

function setupFilters() {
  document.getElementById('galleryFilters').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    currentFilter = btn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filteredPhotos = currentFilter === 'all'
      ? [...galleryPhotos]
      : galleryPhotos.filter(p => p.cat === currentFilter);
    buildGallery();
  });
}

// ===== Lightbox =====
function openLightbox() {
  const lb = document.getElementById('lightbox');
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
  updateLightbox();
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function updateLightbox() {
  const p = filteredPhotos[lightboxIdx];
  document.getElementById('lightboxImg').src = `./assets/photos/photo-${p.num}.jpg`;
  document.getElementById('lightboxImg').alt = p.label;
  document.getElementById('lightboxCaption').textContent = p.label;
}

function setupLightbox() {
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev').addEventListener('click', () => {
    lightboxIdx = (lightboxIdx - 1 + filteredPhotos.length) % filteredPhotos.length;
    updateLightbox();
  });
  document.getElementById('lightboxNext').addEventListener('click', () => {
    lightboxIdx = (lightboxIdx + 1) % filteredPhotos.length;
    updateLightbox();
  });
  document.getElementById('lightbox').addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (!document.getElementById('lightbox').classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') {
      lightboxIdx = (lightboxIdx - 1 + filteredPhotos.length) % filteredPhotos.length;
      updateLightbox();
    }
    if (e.key === 'ArrowRight') {
      lightboxIdx = (lightboxIdx + 1) % filteredPhotos.length;
      updateLightbox();
    }
  });
}

// ===== Header & Navigation =====
function setupHeader() {
  const burger = document.getElementById('burger');
  const mobileNav = document.getElementById('mobileNav');
  
  burger.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
    burger.classList.toggle('active');
  });

  // Close mobile nav on link click
  document.querySelectorAll('.mobile-nav-link, .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      burger.classList.remove('active');
    });
  });

  // Active section tracking
  const sections = ['tour', 'gallery', 'plan', 'contacts'];
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        document.querySelectorAll('.nav-link').forEach(l => {
          l.classList.toggle('active', l.dataset.section === id);
        });
      }
    });
  }, { threshold: 0.3 });
  
  sections.forEach(s => {
    const el = document.getElementById(s);
    if (el) observer.observe(el);
  });
}

// ===== Plan room click → tour =====
function setupPlanInteraction() {
  document.querySelectorAll('.plan-room').forEach(room => {
    room.addEventListener('click', () => {
      const roomId = room.dataset.room;
      const mapping = {
        'living': 'living-1',
        'bedroom1': 'bedroom1',
        'bedroom2': 'bedroom2',
        'bathroom': 'bathroom',
        'entrance': 'entrance',
        'terrace': 'terrace'
      };
      const target = mapping[roomId];
      if (target) {
        document.getElementById('tour').scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => navigateToScene(target), 500);
      }
    });
  });
}

// ===== Scroll Animations =====
function setupScrollAnimations() {
  const fadeEls = document.querySelectorAll('.section-header, .plan-container, .contacts-grid, .cta-block');
  fadeEls.forEach(el => el.classList.add('fade-in'));

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  fadeEls.forEach(el => obs.observe(el));
}

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  initTour();
  setupTourControls();
  buildGallery();
  setupFilters();
  setupLightbox();
  setupHeader();
  setupPlanInteraction();
  setupScrollAnimations();
});
