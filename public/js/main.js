/* ============================================
   Aarav Sharma - Portfolio JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initScrollAnimations();
  initAnimatedCounters();
  initProgressBars();
  initLightbox();
  initBlogModal();
  initContactForm();
  initBackToTop();
  initCircleProgress();
});

/* ---- Dark Mode ---- */
function initTheme() {
  const toggle = document.getElementById('themeToggle');
  const saved = localStorage.getItem('theme') || 'light';

  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon(saved);

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon(next);
  });
}

function updateThemeIcon(theme) {
  const icon = document.querySelector('#themeToggle i');
  icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

/* ---- Navigation ---- */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveNav(sections, navLinks);
  });

  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      navToggle.classList.remove('active');
    });
  });
}

function updateActiveNav(sections, navLinks) {
  const scrollPos = window.scrollY + 100;

  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}

/* ---- Scroll Animations ---- */
function initScrollAnimations() {
  const elements = document.querySelectorAll(
    '.stat-card, .about-card, .club-card, .timeline-item, .project-card, .certificate-item, .skill-category, .blog-card, .testimonial-card, .grades-table tbody tr'
  );

  elements.forEach(el => el.classList.add('fade-in'));

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
  );

  elements.forEach(el => observer.observe(el));
}

/* ---- Animated Counters ---- */
function initAnimatedCounters() {
  const counters = document.querySelectorAll('.stat-number');
  let animated = false;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          counters.forEach(counter => animateCounter(counter));
        }
      });
    },
    { threshold: 0.5 }
  );

  const statsGrid = document.querySelector('.stats-grid');
  if (statsGrid) observer.observe(statsGrid);
}

function animateCounter(element) {
  const target = parseInt(element.getAttribute('data-target'), 10);
  const isPercentage = element.closest('.stat-card')?.querySelector('.stat-label')?.textContent.includes('%');
  const duration = 2000;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);

    element.textContent = current;
    if (isPercentage) element.textContent += '%';

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target + (isPercentage ? '%' : '');
    }
  }

  requestAnimationFrame(update);
}

/* ---- Progress Bars ---- */
function initProgressBars() {
  const bars = document.querySelectorAll('.progress-fill, .skill-fill');

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const width = entry.target.getAttribute('data-width');
          entry.target.style.width = `${width}%`;
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  bars.forEach(bar => observer.observe(bar));
}

/* ---- Circle Progress (Overall Grade) ---- */
function initCircleProgress() {
  const circle = document.querySelector('.circle-progress');
  if (!circle) return;

  const percent = parseInt(circle.getAttribute('data-percent'), 10);
  const circumference = 2 * Math.PI * 54;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const offset = circumference - (percent / 100) * circumference;
          circle.style.strokeDashoffset = offset;
          circle.style.stroke = 'url(#gradeGradient)';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  const svg = circle.closest('svg');
  if (svg && !svg.querySelector('#gradeGradient')) {
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    defs.innerHTML = `
      <linearGradient id="gradeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" style="stop-color:#4f46e5"/>
        <stop offset="100%" style="stop-color:#06b6d4"/>
      </linearGradient>
    `;
    svg.prepend(defs);
  }

  observer.observe(circle.closest('.overall-circle'));
}

/* ---- Certificates Lightbox ---- */
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const items = document.querySelectorAll('.certificate-item');
  let currentIndex = 0;

  items.forEach((item, index) => {
    item.addEventListener('click', () => {
      currentIndex = index;
      openLightbox(item);
    });
  });

  function openLightbox(item) {
    const img = item.querySelector('img');
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    lightboxTitle.textContent = item.getAttribute('data-title');
    lightboxDesc.textContent = item.getAttribute('data-desc');
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function navigate(direction) {
    currentIndex = (currentIndex + direction + items.length) % items.length;
    openLightbox(items[currentIndex]);
  }

  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev').addEventListener('click', () => navigate(-1));
  document.getElementById('lightboxNext').addEventListener('click', () => navigate(1));

  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigate(-1);
    if (e.key === 'ArrowRight') navigate(1);
  });
}

/* ---- Blog Modal ---- */
const blogPosts = {
  1: {
    title: 'How Abacus Improved My Mental Math Skills',
    date: 'January 15, 2025',
    content: `
      <p>When I first joined the Abacus Club at Sunrise International School, I could barely do two-digit additions in my head. Today, I can solve complex multi-digit calculations faster than most people can type them into a calculator. Here's my journey.</p>
      <h4>The Beginning</h4>
      <p>My first abacus class was intimidating. Watching seniors flick beads with incredible speed made me wonder if I'd ever reach that level. But our club mentor, Mrs. Kapoor, assured us that with consistent practice, anyone could master mental math.</p>
      <h4>The Technique</h4>
      <p>The key to abacus mental math is visualization. After months of physical practice, I learned to picture the abacus in my mind. Each calculation became a dance of imaginary beads — addition flowing right, subtraction flowing left.</p>
      <h4>The Results</h4>
      <p>Within six months, my calculation speed doubled. By the end of my first year, I qualified for the state-level abacus competition. In my second year, I won the Gold Medal at the International Abacus Olympiad.</p>
      <h4>Beyond Numbers</h4>
      <p>Abacus training didn't just improve my math — it enhanced my concentration, memory, and problem-solving abilities across all subjects. I truly believe every student should give it a try.</p>
    `,
  },
  2: {
    title: 'My Experience at the International Student Speaker Competition',
    date: 'November 8, 2024',
    content: `
      <p>Standing on a stage in front of hundreds of people from different countries was both the most terrifying and most exhilarating experience of my life. Here's how I prepared and what I learned.</p>
      <h4>Choosing the Topic</h4>
      <p>I chose "Small Actions, Big Impact: Youth and Climate Change" because it's a cause I'm deeply passionate about. Through my Science Club projects, I'd seen firsthand how young people can drive meaningful change.</p>
      <h4>Preparation</h4>
      <p>I spent three months preparing — writing, rewriting, and practicing my speech daily. My Public Speaking Club peers gave invaluable feedback, and I recorded myself dozens of times to refine my delivery.</p>
      <h4>The Competition Day</h4>
      <p>Walking onto that international stage, my heart was pounding. But as I began speaking, something magical happened — the nerves transformed into energy. I connected with the audience, made eye contact, and felt my message resonate.</p>
      <h4>The Outcome</h4>
      <p>I was awarded the Bronze Medal, but the real prize was the confidence I gained and the friendships I made with fellow speakers from around the world. Public speaking is a skill that will serve me throughout my life.</p>
    `,
  },
  3: {
    title: 'Why Coding is Important for Future Careers',
    date: 'September 22, 2024',
    content: `
      <p>In a world increasingly driven by technology, coding isn't just for software engineers anymore. From doctors using AI diagnostics to artists creating digital masterpieces, coding literacy is becoming essential for everyone.</p>
      <h4>My Coding Journey</h4>
      <p>I started coding in Scratch at the Coding Club, building simple animations and games. My Temple Adventure game taught me about loops, conditionals, and user interaction — core concepts that apply to all programming languages.</p>
      <h4>Coding Everywhere</h4>
      <p>Consider my dream career as an Aerospace Engineer. Modern spacecraft are controlled by millions of lines of code. Understanding programming helps engineers design better systems, debug issues, and innovate faster.</p>
      <h4>Building Problem-Solving Skills</h4>
      <p>Coding teaches you to break complex problems into smaller, manageable pieces. This computational thinking applies whether you're writing an essay, conducting a science experiment, or planning a community project.</p>
      <h4>My Advice</h4>
      <p>Start small — try Scratch, build a simple website with HTML and CSS, or join a coding club. The skills you develop will open doors you never knew existed. The future belongs to those who can create, not just consume technology.</p>
    `,
  },
};

function initBlogModal() {
  const modal = document.getElementById('blogModal');
  const modalBody = document.getElementById('blogModalBody');
  const closeBtn = document.getElementById('blogModalClose');

  document.querySelectorAll('.blog-read-more').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-blog');
      const post = blogPosts[id];
      if (!post) return;

      modalBody.innerHTML = `
        <span style="color: var(--primary); font-size: 0.85rem; font-weight: 600;">${post.date}</span>
        <h2 style="font-family: 'Playfair Display', serif; margin: 8px 0 20px; font-size: 1.5rem;">${post.title}</h2>
        <div style="color: var(--text-secondary); line-height: 1.8;">${post.content}</div>
      `;

      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', e => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
  });
}

/* ---- Contact Form ---- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');

  form.addEventListener('submit', async e => {
    e.preventDefault();

    const formData = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      message: form.message.value.trim(),
    };

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      formMessage.className = `form-message ${data.success ? 'success' : 'error'}`;
      formMessage.textContent = data.message;

      if (data.success) form.reset();
    } catch {
      formMessage.className = 'form-message error';
      formMessage.textContent = 'Something went wrong. Please try again later.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    }
  });
}

/* ---- Back to Top ---- */
function initBackToTop() {
  const btn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
