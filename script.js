/* ===== 导航栏滚动效果 ===== */
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 80);
});

/* 移动端菜单 */
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

/* 点击导航链接后关闭菜单 */
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

/* ===== 滚动揭示动画 ===== */
const revealElements = document.querySelectorAll(
  '.culture-card, .visit-item, .product-card'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

revealElements.forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

/* ===== 互动地图 ===== */
const pins = document.querySelectorAll('.map-pin');
const popup = document.getElementById('mapPopup');
const popupTitle = document.getElementById('popupTitle');
const popupDesc = document.getElementById('popupDesc');
const popupClose = document.getElementById('popupClose');

pins.forEach(pin => {
  pin.addEventListener('click', () => {
    popupTitle.textContent = pin.dataset.info;
    popupDesc.textContent = pin.dataset.desc;
    popup.classList.add('active');
  });
});

popupClose.addEventListener('click', () => {
  popup.classList.remove('active');
});

/* 点击地图空白处关闭弹窗 */
document.querySelector('.map-wrapper').addEventListener('click', (e) => {
  if (!e.target.closest('.map-pin')) {
    popup.classList.remove('active');
  }
});

/* ===== 平滑滚动增强 ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offset = 60;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ===== 导航高亮 ===== */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    if (window.pageYOffset >= top) {
      current = section.getAttribute('id');
    }
  });
  navItems.forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('href') === `#${current}`) {
      item.classList.add('active');
    }
  });
});

/* ===== 视频加载失败时显示封面 ===== */
const heroVideo = document.querySelector('.hero-video');
heroVideo.addEventListener('error', () => {
  heroVideo.style.display = 'none';
});
