// Select all elements you want to animate
const revealElements = document.querySelectorAll('.skill-card, .project-card, .section-title');

// Create an observer that watches when elements enter the screen
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {       // if element is visible on screen
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });  // trigger when 10% of element is visible

// Watch each element
revealElements.forEach(el => {
  el.style.opacity = '0';             // start invisible
  el.style.transform = 'translateY(30px)';  // start shifted down
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (window.scrollY > 50) {           // if scrolled more than 50px
    nav.style.background = 'rgba(10, 10, 15, 0.98)';
  } else {
    nav.style.background = 'rgba(10, 10, 15, 0.85)';
  }
});
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section[id]');
  
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    const bottom = top + section.offsetHeight;
    const currentScroll = window.scrollY;
    
    if (currentScroll >= top && currentScroll < bottom) {
      // Remove active from all links first
      document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
      // Add active to the matching link
      const activeLink = document.querySelector(`.nav-links a[href="#${section.id}"]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });
});
const backBtn = document.getElementById('backToTop');

// Show button only after scrolling down 400px
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backBtn.classList.add('visible');
  } else {
    backBtn.classList.remove('visible');
  }
});

// Clicking it scrolls back to top smoothly
backBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'   /* smooth scroll instead of instant jump */
  });
});