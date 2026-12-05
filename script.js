const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.main-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, revealObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}

const closeModal = (modal) => {
  if (!modal) return;
  modal.hidden = true;
  document.body.classList.remove('modal-open');
};

const openModal = (modal) => {
  if (!modal) return;
  modal.hidden = false;
  document.body.classList.add('modal-open');
  modal.querySelector('.modal-close')?.focus();
};

document.querySelectorAll('[data-modal]').forEach((trigger) => {
  trigger.addEventListener('click', (event) => {
    event.preventDefault();
    openModal(document.getElementById(trigger.dataset.modal));
  });
});

document.querySelectorAll('[data-close-modal]').forEach((trigger) => {
  trigger.addEventListener('click', () => closeModal(trigger.closest('.modal')));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') document.querySelectorAll('.modal:not([hidden])').forEach(closeModal);
});

const form = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = `Anfrage von ${data.get('name')}`;
  const body = [`Name: ${data.get('name')}`, `Kontakt: ${data.get('contact')}`, '', 'Anliegen:', data.get('message')].join('\n');
  window.location.href = `mailto:gottlieb@t-online.de?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  formStatus.textContent = 'Ihre E-Mail-Anfrage ist vorbereitet – vielen Dank!';
});

document.getElementById('year').textContent = new Date().getFullYear();
