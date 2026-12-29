const videoItems = [
  { title: 'Build a Responsive Website in 1 Hour', category: 'Web Dev', duration: '58:12', id: 'M7lc1UVf-VE', colors: '#ff8a2a,#7a2d00' },
  { title: 'JavaScript Roadmap for Beginners', category: 'JavaScript', duration: '24:40', id: 'M7lc1UVf-VE', colors: '#ff6a00,#4a1a05' },
  { title: 'Git & GitHub Explained Simply', category: 'Tools', duration: '31:05', id: 'M7lc1UVf-VE', colors: '#ffb066,#6b2a00' },
  { title: 'How I Got My First Freelance Client', category: 'Career', duration: '18:22', id: 'M7lc1UVf-VE', colors: '#cc5500,#2a0f04' },
  { title: 'Python Project for Beginners', category: 'Python', duration: '42:30', id: 'M7lc1UVf-VE', colors: '#ff7a1a,#5a2000' },
  { title: 'My Developer Desk Setup 2026', category: 'Setup', duration: '12:48', id: 'M7lc1UVf-VE', colors: '#e65c00,#3a1505' }
];

const select = (selector, context = document) => context.querySelector(selector);
const selectAll = (selector, context = document) => [...context.querySelectorAll(selector)];
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const loader = select('#loader');
const navigation = select('#nav');
const menuButton = select('#menuBtn');
const videoGrid = select('#videoGrid');
const videoModal = select('#modal');
const videoPlayer = select('#player');
const closeButton = select('#closeBtn');

function hideLoader() {
  if (loader) loader.classList.add('done');
}

window.addEventListener('load', () => window.setTimeout(hideLoader, 900), { once: true });
window.setTimeout(hideLoader, 3000);

function animateHeading() {
  const heading = select('.split');
  if (!heading || prefersReducedMotion) return;

  let delay = 0.3;

  function wrapTextNodes(element) {
    [...element.childNodes].forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const fragment = document.createDocumentFragment();

        node.textContent.split(/(\s+)/).forEach((word) => {
          if (!word.trim()) {
            fragment.append(word);
            return;
          }

          const wordElement = document.createElement('span');
          wordElement.className = 'w';
          wordElement.textContent = word;
          wordElement.style.animationDelay = `${(delay += 0.12)}s`;
          fragment.append(wordElement);
        });

        node.replaceWith(fragment);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        wrapTextNodes(node);
      }
    });
  }

  wrapTextNodes(heading);
}

function openVideo(videoId, trigger) {
  if (!videoModal || !videoPlayer || !videoId) return;

  lastVideoTrigger = trigger || document.activeElement;
  videoPlayer.src = `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1`;
  videoModal.classList.add('open');
  videoModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('lock');
  closeButton?.focus();
}

let lastVideoTrigger = null;

function closeVideo() {
  if (!videoModal || !videoPlayer || !videoModal.classList.contains('open')) return;

  videoModal.classList.remove('open');
  videoModal.setAttribute('aria-hidden', 'true');
  videoPlayer.src = '';
  document.body.classList.remove('lock');
  lastVideoTrigger?.focus();
}

function renderVideoCards() {
  if (!videoGrid) return;

  const fragment = document.createDocumentFragment();

  videoItems.forEach((video) => {
    const button = document.createElement('button');
    button.className = 'video reveal';
    button.type = 'button';
    button.setAttribute('aria-label', `Play ${video.title}`);

    const thumbnail = document.createElement('div');
    thumbnail.className = 'thumb';
    thumbnail.style.background = `linear-gradient(135deg, ${video.colors})`;

    const playIcon = document.createElement('span');
    playIcon.className = 'play';
    playIcon.setAttribute('aria-hidden', 'true');
    playIcon.textContent = '▶';

    const duration = document.createElement('span');
    duration.className = 'dur';
    duration.textContent = video.duration;

    const body = document.createElement('div');
    body.className = 'vbody';

    const category = document.createElement('small');
    category.textContent = video.category;

    const title = document.createElement('h3');
    title.textContent = video.title;

    thumbnail.append(playIcon, duration);
    body.append(category, title);
    button.append(thumbnail, body);
    button.addEventListener('click', () => openVideo(video.id, button));
    fragment.append(button);
  });

  videoGrid.append(fragment);
}

function setupVideoModal() {
  closeButton?.addEventListener('click', closeVideo);

  videoModal?.addEventListener('click', (event) => {
    if (event.target === videoModal) closeVideo();
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeVideo();
  });
}

function setupMobileNavigation() {
  if (!navigation || !menuButton) return;

  menuButton.addEventListener('click', () => {
    const isExpanded = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isExpanded));
    menuButton.setAttribute('aria-label', isExpanded ? 'Close menu' : 'Open menu');
  });

  selectAll('#nav a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open menu');
    });
  });
}

function setupScrollEffects() {
  const revealElements = selectAll('.reveal');

  if (!('IntersectionObserver' in window) || prefersReducedMotion) {
    revealElements.forEach((element) => element.classList.add('show'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.15 });

    revealElements.forEach((element) => revealObserver.observe(element));
  }

  if (!('IntersectionObserver' in window) || !navigation) return;

  const navigationLinks = selectAll('#nav a');
  const sections = navigationLinks
    .map((link) => select(link.getAttribute('href')))
    .filter(Boolean);

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navigationLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  sections.forEach((section) => sectionObserver.observe(section));
}

function setupPointerEffects() {
  if (!supportsFinePointer || prefersReducedMotion) return;

  selectAll('.magnetic').forEach((button) => {
    button.addEventListener('mousemove', (event) => {
      const bounds = button.getBoundingClientRect();
      const offsetX = (event.clientX - bounds.left - bounds.width / 2) * 0.25;
      const offsetY = (event.clientY - bounds.top - bounds.height / 2) * 0.35;
      button.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
    });

    button.addEventListener('mouseleave', () => {
      button.style.transform = '';
    });
  });

  selectAll('.tilt').forEach((card) => {
    card.addEventListener('mousemove', (event) => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;

      card.style.transform = `perspective(800px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  const cursor = select('#cursor');
  if (!cursor) return;

  let currentX = 0;
  let currentY = 0;
  let targetX = 0;
  let targetY = 0;
  let cursorFrame = 0;

  window.addEventListener('mousemove', (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    cursor.style.opacity = '1';
  });

  function moveCursor() {
    currentX += (targetX - currentX) * 0.18;
    currentY += (targetY - currentY) * 0.18;
    cursor.style.transform = `translate(${currentX}px, ${currentY}px)`;
    cursorFrame = window.requestAnimationFrame(moveCursor);
  }

  moveCursor();

  document.addEventListener('mouseover', (event) => {
    cursor.classList.toggle('hover', Boolean(event.target.closest('a, button, input, textarea')));
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      window.cancelAnimationFrame(cursorFrame);
    } else {
      moveCursor();
    }
  });
}

function setupParticles() {
  const canvas = select('#particles');
  const context = canvas?.getContext('2d');
  if (!canvas || !context || prefersReducedMotion) return;

  let width = 0;
  let height = 0;
  let animationFrame = 0;
  let isRunning = false;

  const particleCount = window.innerWidth < 700 ? 22 : 42;
  const particles = Array.from({ length: particleCount }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    radius: Math.random() * 1.8 + 0.4,
    speed: Math.random() * 0.35 + 0.1,
    opacity: Math.random() * 0.5 + 0.2
  }));

  function resizeCanvas() {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  }

  function drawParticles() {
    if (!isRunning) return;

    context.clearRect(0, 0, width, height);

    particles.forEach((particle) => {
      particle.y -= particle.speed;

      if (particle.y < -5) {
        particle.y = height + 5;
        particle.x = Math.random() * width;
      }

      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fillStyle = `rgba(255, 120, 30, ${particle.opacity})`;
      context.shadowColor = '#ff6a00';
      context.shadowBlur = 8;
      context.fill();
    });

    animationFrame = window.requestAnimationFrame(drawParticles);
  }

  function startParticles() {
    if (isRunning || document.hidden) return;
    isRunning = true;
    drawParticles();
  }

  function stopParticles() {
    isRunning = false;
    window.cancelAnimationFrame(animationFrame);
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopParticles();
    else startParticles();
  });

  startParticles();
}

function setupContactForm() {
  const form = select('#form');
  const status = select('#formNote');
  if (!form || !status) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const submitButton = form.querySelector('[type="submit"]');
    if (submitButton) submitButton.disabled = true;
    status.textContent = 'Sending...';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });

      if (!response.ok) {
        status.textContent = 'Could not send. Please email me directly.';
        return;
      }

      status.textContent = 'Message sent. I will reply soon.';
      form.reset();
    } catch {
      status.textContent = 'Network error. Please try again.';
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });
}

function setupProfileImage() {
  const profileImage = select('.avatar');
  if (!profileImage) return;

  profileImage.addEventListener('error', () => {
    profileImage.hidden = true;
  }, { once: true });
}

animateHeading();
renderVideoCards();
setupVideoModal();
setupMobileNavigation();
setupScrollEffects();
setupPointerEffects();
setupParticles();
setupContactForm();
setupProfileImage();
