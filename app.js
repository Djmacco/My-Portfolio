const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#site-nav');
const sidebar = document.querySelector('.sidebar');
const navLinks = [...document.querySelectorAll('.nav-link')];

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  siteNav?.classList.toggle('is-open', !isOpen);
  sidebar?.classList.toggle('is-menu-open', !isOpen);
});

navLinks.forEach((link) => link.addEventListener('click', () => {
  menuToggle?.setAttribute('aria-expanded', 'false');
  menuToggle?.setAttribute('aria-label', 'Open navigation');
  siteNav?.classList.remove('is-open');
  sidebar?.classList.remove('is-menu-open');
}));

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  menuToggle?.setAttribute('aria-expanded', 'false');
  menuToggle?.setAttribute('aria-label', 'Open navigation');
  siteNav?.classList.remove('is-open');
  sidebar?.classList.remove('is-menu-open');
});

if ('IntersectionObserver' in window) {
  const sections = navLinks.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => link.classList.toggle('is-active', link.hash === `#${entry.target.id}`));
    });
  }, { rootMargin: '-25% 0px -65% 0px' });
  sections.forEach((section) => observer.observe(section));
}

document.querySelector('#copyright-year').textContent = new Date().getFullYear();

const contactForm = document.querySelector('#contact-form');
contactForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const status = document.querySelector('#form-status');
  const values = Object.fromEntries(new FormData(form).entries());
  button.disabled = true;
  button.textContent = 'Sending...';
  status.textContent = 'Sending your message...';
  status.style.color = '';
  try {
    if (!window.emailjs) throw new Error('The message service is unavailable.');
    await window.emailjs.send('service_7h3xpxs', 'template_hr0r00k', values);
    form.reset();
    status.textContent = 'Message sent. Thanks for reaching out.';
    status.style.color = '#c6f277';
  } catch {
    status.textContent = 'Could not send right now. Please email bindemacvette@gmail.com directly.';
    status.style.color = '#f3a89a';
  } finally {
    button.disabled = false;
    button.innerHTML = 'Send a message <span aria-hidden="true">↗</span>';
  }
});

try {
  window.emailjs?.init({ publicKey: 'MggbZOxEzWbRvrSyH' });
} catch {
  // The form shows an inline fallback if the email service cannot initialize.
}
