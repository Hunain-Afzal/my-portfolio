/* ==========================================================
   Portfolio scripts
   1. Mobile menu (hamburger)
   2. Highlight the current section in the navigation
   3. Contact form: validates, then opens Gmail with the message ready
   4. Placeholder links helper
   5. Footer year
   ========================================================== */

/* ---------- 1. Mobile menu ---------- */
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

function setMenu(open) {
  navMenu.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

navToggle.addEventListener('click', () => {
  setMenu(!navMenu.classList.contains('is-open'));
});

// Close the menu after tapping a link
navMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

// Close the menu with the Escape key
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

// If the window becomes wide again, reset the menu
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) setMenu(false);
});


/* ---------- 2. Highlight the current section ---------- */
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
        });
      }
    });
  },
  // Counts a section as "current" when it crosses the middle of the screen
  { rootMargin: '-45% 0px -50% 0px' }
);

sections.forEach((section) => sectionObserver.observe(section));


/* ---------- 3. Contact form ----------
   There is no server, so the form opens a Gmail compose window
   with To, Subject and Message already filled in. The visitor just clicks Send. */

// EDIT ME: the Gmail address that should receive the messages
const CONTACT_EMAIL = 'your.email@gmail.com';

const form = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const fieldIds = ['name', 'email', 'subject', 'message'];

// Shows or clears an error message under one field
function setError(fieldId, message) {
  const input = document.getElementById(fieldId);
  const error = document.getElementById(fieldId + '-error');
  error.textContent = message;
  input.closest('.field').classList.toggle('has-error', message !== '');
  input.setAttribute('aria-invalid', message !== '' ? 'true' : 'false');
}

// Returns true if everything is filled in correctly
function validateForm() {
  const email = document.getElementById('email').value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let firstInvalid = null;

  const checks = [
    ['name', document.getElementById('name').value.trim() === '' ? 'Enter your name.' : ''],
    ['email', email === '' ? 'Enter your email address.'
      : !emailPattern.test(email) ? 'Enter a valid email address, like name@example.com.' : ''],
    ['subject', document.getElementById('subject').value.trim() === '' ? 'Enter a subject.' : ''],
    ['message', document.getElementById('message').value.trim() === '' ? 'Write a message.' : ''],
  ];

  checks.forEach(([fieldId, errorText]) => {
    setError(fieldId, errorText);
    if (errorText && !firstInvalid) firstInvalid = fieldId;
  });

  if (firstInvalid) document.getElementById(firstInvalid).focus();
  return firstInvalid === null;
}

form.addEventListener('submit', (event) => {
  event.preventDefault(); // stop the page from reloading
  formStatus.textContent = '';

  if (!validateForm()) return;

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();

  // Gmail sends from the visitor's own account, so their name and
  // email go into the message body so you know how to reply.
  const body = message + '\n\n--\nFrom: ' + name + ' (' + email + ')';

  const gmailUrl = 'https://mail.google.com/mail/?view=cm&fs=1'
    + '&to=' + encodeURIComponent(CONTACT_EMAIL)
    + '&su=' + encodeURIComponent(subject)
    + '&body=' + encodeURIComponent(body);

  const gmailWindow = window.open(gmailUrl, '_blank', 'noopener');

  if (gmailWindow) {
    formStatus.textContent = 'Gmail opened in a new tab. Press Send there to deliver your message.';
    form.reset();
  } else {
    // Pop-up was blocked, so give a link the visitor can click instead
    formStatus.innerHTML = 'Your browser blocked the pop-up. <a href="' + gmailUrl + '" target="_blank" rel="noopener noreferrer">Open Gmail</a> to send your message.';
  }
});

// Clear a field's error as soon as the person starts fixing it
fieldIds.forEach((fieldId) => {
  document.getElementById(fieldId).addEventListener('input', () => setError(fieldId, ''));
});


/* ---------- 4. Placeholder links helper ----------
   Links marked data-placeholder have no real address yet.
   Instead of jumping to the top of the page, they show a short reminder.
   Once you replace "#" with a real URL and delete data-placeholder,
   the link works normally. */
const toast = document.getElementById('toast');
let toastTimer;

document.querySelectorAll('a[data-placeholder]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const href = link.getAttribute('href');
    if (href === '#' || href === '') {
      event.preventDefault();
      toast.textContent = 'Add your real link for "' + link.dataset.placeholder + '" in index.html.';
      toast.classList.add('is-visible');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3500);
    }
  });
});


/* ---------- 5. Footer year ---------- */
document.getElementById('year').textContent = new Date().getFullYear();
