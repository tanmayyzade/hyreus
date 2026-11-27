// Mobile menu
const header = document.querySelector('.site-header');
const menuBtn = document.querySelector('.menu-btn');
if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    const open = header.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.textContent = open ? 'Close' : 'Menu';
  });
}

// Stagger index for the schedule animation
document.querySelectorAll('.profile .cell.on').forEach((c, i) => c.style.setProperty('--i', i));

// Footer year
document.querySelectorAll('[data-year]').forEach(el => (el.textContent = new Date().getFullYear()));

// Contact form: preselect role from ?role=, then open a pre-filled email
const form = document.getElementById('contact-form');
if (form) {
  const role = new URLSearchParams(location.search).get('role');
  if (role) {
    const r = form.querySelector(`input[name="role"][value="${role}"]`);
    if (r) r.checked = true;
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form);
    const who = d.get('role');
    const subject = `${who}: message from ${d.get('name')}`;
    const body = `Name: ${d.get('name')}\nEmail: ${d.get('email')}\nPhone: ${d.get('phone') || '-'}\nI am: ${who}\n\n${d.get('message')}`;
    location.href = `mailto:hyreus.in@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
