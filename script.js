/* ==============================================
   LUMINA PHOTOGRAPHY — script.js
   Premium Interactions & Animations
   ============================================== */

"use strict";

/* ===========================
   1. LOADING SCREEN
=========================== */
window.addEventListener("load", () => {
  setTimeout(() => {
    const loader = document.getElementById("loader");
    if (loader) loader.classList.add("hidden");
    document.body.style.overflow = "";
    initHeroAnimations();
  }, 2200);
});

/* ===========================
   2. CUSTOM CURSOR
=========================== */
const cursor = document.getElementById("cursor");
const cursorTrail = document.getElementById("cursor-trail");
let mouseX = 0, mouseY = 0;
let trailX = 0, trailY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  if (cursor) {
    cursor.style.left = mouseX + "px";
    cursor.style.top = mouseY + "px";
  }
  updateSpotlight(e);
});

function animateTrail() {
  trailX += (mouseX - trailX) * 0.12;
  trailY += (mouseY - trailY) * 0.12;
  if (cursorTrail) {
    cursorTrail.style.left = trailX + "px";
    cursorTrail.style.top = trailY + "px";
  }
  requestAnimationFrame(animateTrail);
}
animateTrail();

// Hover effects on interactive elements
const hoverTargets = document.querySelectorAll("a, button, .portfolio-item, .service-card, .blog-card, .filter-btn, .ig-item");
hoverTargets.forEach((el) => {
  el.addEventListener("mouseenter", () => {
    cursor?.classList.add("hovered");
    cursorTrail?.classList.add("hovered");
  });
  el.addEventListener("mouseleave", () => {
    cursor?.classList.remove("hovered");
    cursorTrail?.classList.remove("hovered");
  });
});

/* ===========================
   3. SCROLL PROGRESS BAR
=========================== */
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / docHeight) * 100;
  const bar = document.getElementById("scroll-progress");
  if (bar) bar.style.width = progress + "%";
  handleNavScroll(scrollTop);
  handleBackToTop(scrollTop);
  handleActiveNav(scrollTop);
});

/* ===========================
   4. NAVBAR
=========================== */
function handleNavScroll(scrollTop) {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;
  if (scrollTop > 80) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}

// Hamburger menu
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");
hamburger?.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  navLinks?.classList.toggle("open");
  document.body.classList.toggle("menu-open");
});
// Close on link click
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger?.classList.remove("open");
    navLinks?.classList.remove("open");
    document.body.classList.remove("menu-open");
  });
});

// Active nav highlight
function handleActiveNav(scrollTop) {
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-link");
  sections.forEach((section) => {
    const top = section.offsetTop - 120;
    const height = section.offsetHeight;
    if (scrollTop >= top && scrollTop < top + height) {
      const id = section.getAttribute("id");
      navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("data-section") === id);
      });
    }
  });
}

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      const offset = 80;
      window.scrollTo({ top: target.offsetTop - offset, behavior: "smooth" });
    }
  });
});

/* ===========================
   5. HERO SECTION
=========================== */
// Slider
const slides = document.querySelectorAll(".slide");
const sliderDotsContainer = document.getElementById("slider-dots");
let currentSlide = 0;
let slideInterval;

function buildSliderDots() {
  slides.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.className = "sdot" + (i === 0 ? " active" : "");
    dot.addEventListener("click", () => goToSlide(i));
    sliderDotsContainer?.appendChild(dot);
  });
}

function goToSlide(index) {
  slides[currentSlide]?.classList.remove("active");
  document.querySelectorAll(".sdot")[currentSlide]?.classList.remove("active");
  currentSlide = index;
  slides[currentSlide]?.classList.add("active");
  document.querySelectorAll(".sdot")[currentSlide]?.classList.add("active");
}

function nextSlide() {
  goToSlide((currentSlide + 1) % slides.length);
}

function startSlider() {
  slideInterval = setInterval(nextSlide, 5000);
}

buildSliderDots();
startSlider();

// Typing Animation
const typingEl = document.getElementById("typing-text");
const phrases = [
  "Wedding • Portrait • Fashion • Wildlife • Travel Photography",
  "Capturing souls, not just smiles.",
  "Mumbai · Udaipur · Paris · New York · Bali",
  "Award-winning photography since 2014.",
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingTimeout;

function typeText() {
  if (!typingEl) return;
  const current = phrases[phraseIndex];
  if (!isDeleting) {
    typingEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      isDeleting = false;
      typingTimeout = setTimeout(() => { isDeleting = true; typeText(); }, 2800);
      return;
    }
  } else {
    typingEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }
  typingTimeout = setTimeout(typeText, isDeleting ? 40 : 65);
}

function initHeroAnimations() {
  setTimeout(typeText, 3600);
}

// Mouse Spotlight Effect
function updateSpotlight(e) {
  const spotlight = document.getElementById("spotlight");
  if (!spotlight) return;
  spotlight.style.background = `radial-gradient(circle 350px at ${e.clientX}px ${e.clientY}px, rgba(212,175,55,0.07), transparent 70%)`;
}

// Magnetic Button
const magneticBtns = document.querySelectorAll(".btn-magnetic, .nav-cta");
magneticBtns.forEach((btn) => {
  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
  });
  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "";
  });
});

/* ===========================
   6. PARTICLE CANVAS
=========================== */
function initParticles() {
  const canvas = document.getElementById("particles-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let particles = [];
  let animFrame;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.size = Math.random() * 2 + 0.5;
      this.life = 0;
      this.maxLife = Math.random() * 300 + 200;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.life++;
      if (this.life > this.maxLife) this.reset();
      if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }
    draw() {
      const fade = this.life < 30 ? this.life / 30 : this.life > this.maxLife - 30 ? (this.maxLife - this.life) / 30 : 1;
      ctx.save();
      ctx.globalAlpha = this.opacity * fade;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(212,175,55,0.8)";
      ctx.fill();
      ctx.restore();
    }
  }

  const COUNT = 80;
  for (let i = 0; i < COUNT; i++) {
    const p = new Particle();
    p.life = Math.floor(Math.random() * p.maxLife); // stagger
    particles.push(p);
  }

  // Connect nearby particles
  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(212,175,55,${0.08 * (1 - dist / 100)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawConnections();
    particles.forEach((p) => { p.update(); p.draw(); });
    animFrame = requestAnimationFrame(animate);
  }
  animate();
}
initParticles();

/* ===========================
   7. COUNTER ANIMATION
=========================== */
function animateCounters() {
  const counters = document.querySelectorAll(".stat-num");
  counters.forEach((counter) => {
    const target = parseInt(counter.getAttribute("data-target"), 10);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      counter.textContent = Math.floor(current);
      if (current >= target) clearInterval(timer);
    }, 16);
  });
}

// Intersection Observer for counters
const aboutSection = document.getElementById("about");
let countersAnimated = false;
if (aboutSection) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && !countersAnimated) {
        countersAnimated = true;
        animateCounters();
      }
    },
    { threshold: 0.3 }
  );
  counterObserver.observe(aboutSection);
}

/* ===========================
   8. PORTFOLIO FILTER
=========================== */
const filterBtns = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", function () {
    filterBtns.forEach((b) => b.classList.remove("active"));
    this.classList.add("active");
    const filter = this.getAttribute("data-filter");
    portfolioItems.forEach((item) => {
      const cat = item.getAttribute("data-category");
      if (filter === "all" || cat === filter) {
        item.style.display = "";
        item.style.animation = "fadeIn 0.4s ease";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// Load More
const loadMoreBtn = document.getElementById("load-more-btn");
if (loadMoreBtn) {
  loadMoreBtn.addEventListener("click", function () {
    this.textContent = "All Photos Loaded ✓";
    this.disabled = true;
    this.style.opacity = "0.5";
  });
}

/* ===========================
   9. LIGHTBOX
=========================== */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxCat = document.getElementById("lightbox-cat");
let allPortfolioImages = [];
let currentLbIndex = 0;

// Collect all portfolio images
document.querySelectorAll(".portfolio-view").forEach((btn, i) => {
  allPortfolioImages.push({
    src: btn.getAttribute("data-src"),
    title: btn.getAttribute("data-title"),
    cat: btn.getAttribute("data-cat"),
  });
});

function openLightbox(btn) {
  const src = btn.getAttribute("data-src");
  const title = btn.getAttribute("data-title");
  const cat = btn.getAttribute("data-cat");
  currentLbIndex = allPortfolioImages.findIndex((img) => img.src === src);
  setLightboxContent(currentLbIndex);
  lightbox?.classList.add("open");
  document.body.style.overflow = "hidden";
}

function setLightboxContent(index) {
  const img = allPortfolioImages[index];
  if (!img || !lightboxImg) return;
  lightboxImg.style.opacity = "0";
  lightboxImg.src = img.src;
  lightboxImg.alt = img.title;
  if (lightboxTitle) lightboxTitle.textContent = img.title;
  if (lightboxCat) lightboxCat.textContent = img.cat;
  lightboxImg.onload = () => {
    lightboxImg.style.transition = "opacity 0.3s";
    lightboxImg.style.opacity = "1";
  };
}

function closeLightbox() {
  lightbox?.classList.remove("open");
  document.body.style.overflow = "";
}

document.getElementById("lb-prev")?.addEventListener("click", () => {
  currentLbIndex = (currentLbIndex - 1 + allPortfolioImages.length) % allPortfolioImages.length;
  setLightboxContent(currentLbIndex);
});
document.getElementById("lb-next")?.addEventListener("click", () => {
  currentLbIndex = (currentLbIndex + 1) % allPortfolioImages.length;
  setLightboxContent(currentLbIndex);
});
document.addEventListener("keydown", (e) => {
  if (!lightbox?.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") {
    currentLbIndex = (currentLbIndex - 1 + allPortfolioImages.length) % allPortfolioImages.length;
    setLightboxContent(currentLbIndex);
  }
  if (e.key === "ArrowRight") {
    currentLbIndex = (currentLbIndex + 1) % allPortfolioImages.length;
    setLightboxContent(currentLbIndex);
  }
});
// Make openLightbox and closeLightbox globally available
window.openLightbox = openLightbox;
window.closeLightbox = closeLightbox;

/* ===========================
   10. TESTIMONIALS SLIDER
=========================== */
const testimonialSlides = document.querySelectorAll(".testimonial-slide");
const testimonialDotsContainer = document.getElementById("testimonial-dots");
let currentTestimonial = 0;
let testimonialInterval;

function buildTestimonialDots() {
  testimonialSlides.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.className = "tdot" + (i === 0 ? " active" : "");
    dot.addEventListener("click", () => goToTestimonial(i));
    testimonialDotsContainer?.appendChild(dot);
  });
}

function goToTestimonial(index) {
  testimonialSlides[currentTestimonial]?.classList.remove("active");
  document.querySelectorAll(".tdot")[currentTestimonial]?.classList.remove("active");
  currentTestimonial = index;
  testimonialSlides[currentTestimonial]?.classList.add("active");
  document.querySelectorAll(".tdot")[currentTestimonial]?.classList.add("active");
}

document.getElementById("prev-testimonial")?.addEventListener("click", () => {
  clearInterval(testimonialInterval);
  goToTestimonial((currentTestimonial - 1 + testimonialSlides.length) % testimonialSlides.length);
  testimonialInterval = setInterval(() => goToTestimonial((currentTestimonial + 1) % testimonialSlides.length), 5000);
});
document.getElementById("next-testimonial")?.addEventListener("click", () => {
  clearInterval(testimonialInterval);
  goToTestimonial((currentTestimonial + 1) % testimonialSlides.length);
  testimonialInterval = setInterval(() => goToTestimonial((currentTestimonial + 1) % testimonialSlides.length), 5000);
});

buildTestimonialDots();
testimonialInterval = setInterval(() => {
  goToTestimonial((currentTestimonial + 1) % testimonialSlides.length);
}, 5000);

/* ===========================
   11. CONTACT FORM
=========================== */
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById("submit-btn");
  const btnText = document.getElementById("btn-text");
  const btnIcon = document.getElementById("btn-icon");
  if (btn) {
    btn.disabled = true;
    if (btnText) btnText.textContent = "Sending…";
    if (btnIcon) { btnIcon.className = ""; btnIcon.classList.add("fas", "fa-spinner", "fa-spin"); }
  }
  setTimeout(() => {
    document.getElementById("contact-form")?.classList.add("hidden");
    document.getElementById("form-success")?.classList.add("show");
  }, 1500);
}
window.handleFormSubmit = handleFormSubmit;

/* ===========================
   12. NEWSLETTER
=========================== */
function handleNewsletter(e) {
  e.preventDefault();
  const success = document.getElementById("newsletter-success");
  if (success) success.classList.add("show");
  e.target.reset();
}
window.handleNewsletter = handleNewsletter;

/* ===========================
   13. THEME TOGGLE
=========================== */
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
let isDark = true;

themeToggle?.addEventListener("click", () => {
  isDark = !isDark;
  document.body.classList.toggle("dark-mode", isDark);
  document.body.classList.toggle("light-mode", !isDark);
  if (themeIcon) {
    themeIcon.className = isDark ? "fas fa-sun" : "fas fa-moon";
  }
});

/* ===========================
   14. BACK TO TOP
=========================== */
const backToTop = document.getElementById("back-to-top");
function handleBackToTop(scrollTop) {
  if (scrollTop > 400) {
    backToTop?.classList.add("visible");
  } else {
    backToTop?.classList.remove("visible");
  }
}
backToTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ===========================
   15. IMAGE TILT (Portfolio)
=========================== */
const tiltElements = document.querySelectorAll(".portfolio-item, .service-card, .blog-card");
tiltElements.forEach((el) => {
  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    el.style.transform = `perspective(800px) rotateX(${y}deg) rotateY(${x}deg) translateZ(0) translateY(-4px)`;
  });
  el.addEventListener("mouseleave", () => {
    el.style.transform = "";
    el.style.transition = "transform 0.5s ease";
  });
});

/* ===========================
   16. RIPPLE EFFECT ON BUTTONS
=========================== */
document.querySelectorAll(".btn-primary, .btn-glow, .btn-outline, .nav-cta").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    const ripple = document.createElement("span");
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = `
      position:absolute;
      width:${size}px; height:${size}px;
      left:${e.clientX - rect.left - size / 2}px;
      top:${e.clientY - rect.top - size / 2}px;
      background:rgba(255,255,255,0.25);
      border-radius:50%;
      transform:scale(0);
      animation:rippleAnim 0.6s ease-out forwards;
      pointer-events:none;
    `;
    if (!this.style.position || this.style.position === "static") {
      this.style.position = "relative";
    }
    this.style.overflow = "hidden";
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });
});

// Add ripple keyframe dynamically
if (!document.getElementById("ripple-style")) {
  const style = document.createElement("style");
  style.id = "ripple-style";
  style.textContent = `@keyframes rippleAnim { to { transform: scale(2.5); opacity: 0; } }`;
  document.head.appendChild(style);
}

/* ===========================
   17. PARALLAX HERO
=========================== */
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  const heroContent = document.querySelector(".hero-content");
  if (heroContent) {
    heroContent.style.transform = `translateY(${scrollY * 0.3}px)`;
    heroContent.style.opacity = 1 - scrollY / 600;
  }
  const floatingIcons = document.querySelector(".floating-icons");
  if (floatingIcons) {
    floatingIcons.style.transform = `translateY(${scrollY * 0.15}px)`;
  }
});

/* ===========================
   18. AOS INIT
=========================== */
if (typeof AOS !== "undefined") {
  AOS.init({
    duration: 900,
    easing: "ease-out-cubic",
    once: true,
    offset: 80,
  });
}

/* ===========================
   19. SCROLL-BASED REVEALS
=========================== */
const revealElements = document.querySelectorAll(".tl-card, .award-card, .stat-box");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = "fadeUp 0.7s ease forwards";
        entry.target.style.opacity = "0";
        setTimeout(() => { entry.target.style.opacity = ""; entry.target.style.animation = ""; }, 800);
      }
    });
  },
  { threshold: 0.15 }
);
revealElements.forEach((el) => revealObserver.observe(el));

/* ===========================
   20. LOGO ANIMATION
=========================== */
const navLogo = document.getElementById("nav-logo");
navLogo?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
  navLogo.style.animation = "none";
  void navLogo.offsetWidth;
  navLogo.style.animation = "logoSpin 0.6s ease";
});
if (!document.getElementById("logo-style")) {
  const s = document.createElement("style");
  s.id = "logo-style";
  s.textContent = `@keyframes logoSpin { 0%{transform:scale(1)} 50%{transform:scale(1.15) rotate(5deg)} 100%{transform:scale(1)} }`;
  document.head.appendChild(s);
}

/* ===========================
   21. INSTAGRAM LIKE ANIMATION
=========================== */
document.querySelectorAll(".ig-item").forEach((item) => {
  item.addEventListener("dblclick", () => {
    const heart = document.createElement("i");
    heart.className = "fas fa-heart";
    heart.style.cssText = `
      position:absolute; z-index:10;
      top:50%; left:50%; transform:translate(-50%,-50%) scale(0);
      color:var(--gold); font-size:3rem;
      animation:heartPop 0.6s ease forwards;
      pointer-events:none;
    `;
    item.appendChild(heart);
    setTimeout(() => heart.remove(), 700);
  });
});
if (!document.getElementById("heart-style")) {
  const s = document.createElement("style");
  s.id = "heart-style";
  s.textContent = `@keyframes heartPop { 0%{transform:translate(-50%,-50%) scale(0)} 50%{transform:translate(-50%,-50%) scale(1.3)} 100%{transform:translate(-50%,-50%) scale(1);opacity:0} }`;
  document.head.appendChild(s);
}

/* ===========================
   22. PREVENT DEFAULT CURSOR SHOWING
=========================== */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("*").forEach((el) => {
    if (window.matchMedia("(hover: hover)").matches) {
      el.style.cursor = "none";
    }
  });
});

/* ===========================
   23. SECTION ENTRANCE ANIMATIONS
=========================== */
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("section-visible");
      }
    });
  },
  { threshold: 0.05 }
);
document.querySelectorAll(".section").forEach((sec) => sectionObserver.observe(sec));

// Add section visible animation
if (!document.getElementById("section-style")) {
  const s = document.createElement("style");
  s.id = "section-style";
  s.textContent = `
    .section { opacity: 0; transform: translateY(30px); transition: opacity 0.8s ease, transform 0.8s ease; }
    .section.section-visible { opacity: 1; transform: translateY(0); }
  `;
  document.head.appendChild(s);
}

/* ===========================
   24. FEATURED CARD GLOW BORDER
=========================== */
document.querySelectorAll(".featured-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.background = `
      radial-gradient(circle 200px at ${x}px ${y}px, rgba(212,175,55,0.06), transparent),
      rgba(255,255,255,0.04)
    `;
  });
  card.addEventListener("mouseleave", () => {
    card.style.background = "";
  });
});

/* ===========================
   25. FLOATING BADGE ANIMATION
=========================== */
const expBadge = document.querySelector(".about-exp-badge");
if (expBadge) {
  let angle = 0;
  setInterval(() => {
    angle = (angle + 1) % 360;
    const sin = Math.sin((angle * Math.PI) / 180);
    expBadge.style.transform = `translateY(${sin * 6}px)`;
  }, 30);
}

console.log("🎞️ Lumina Photography — script loaded successfully");
