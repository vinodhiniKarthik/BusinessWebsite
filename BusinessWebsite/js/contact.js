// Paste a form service URL (e.g. Formspree) here to receive messages.
const ENDPOINT = '';
const form = document.getElementById('form');
const statusEl = document.getElementById('status');
const rules = {
  name: v => v.length >= 2 ? '' : 'Enter at least 2 characters.',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Enter a valid email address.',
  phone: v => !v || /^\+?[\d\s-]{10,15}$/.test(v) ? '' : 'Enter a valid phone number.',
  message: v => v.length >= 10 ? '' : 'Write at least 10 characters.'
};
form.addEventListener('submit', async e => {
  e.preventDefault();
  let valid = true;
  for (const [id, check] of Object.entries(rules)) {
    const field = document.getElementById(id);
    const error = check(field.value.trim());
    document.getElementById(id + '-err').textContent = error;
    field.setAttribute('aria-invalid', !!error);
    if (error) valid = false;
  }
  if (!valid) return statusEl.textContent = 'Fix the highlighted fields.';
  if (!ENDPOINT) return statusEl.textContent = 'Demo mode: your details are valid, but nothing was sent.';
  statusEl.textContent = 'Sending...';
  try {
    const res = await fetch(ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error();
    form.reset();
    statusEl.textContent = 'Message sent.';
  } catch {
    statusEl.textContent = 'Message not sent. Please try again.';
  }
});
