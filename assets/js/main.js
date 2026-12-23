// Remember the preferred color scheme when storage is available.
const theme = document.querySelector('#theme');
function setTheme(dark) {
  document.documentElement.classList.toggle('dark', dark);
  theme.setAttribute('aria-pressed', String(dark));
}
try { setTheme(localStorage.getItem('theme') === 'dark'); } catch {}
theme.addEventListener('click', () => {
  const dark = !document.documentElement.classList.contains('dark');
  setTheme(dark);
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
});

// Share one zoom dialog across all publication figures.
const viewer = document.querySelector('#viewer');
for (const figure of document.querySelectorAll('.figure')) {
  figure.addEventListener('click', () => {
    const image = figure.querySelector('img').cloneNode();
    viewer.querySelector('.enlargement').replaceChildren(image);
    viewer.showModal();
  });
}
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});

// Copy exactly the displayed address. Do not open a mail client.
const copyEmail = document.querySelector('#copy-email');
const address = document.querySelector('.address').textContent.trim();
const feedback = document.querySelector('#email-status');
const manual = document.querySelector('#email-fallback');
let feedbackTimer;
copyEmail.setAttribute('aria-label', 'Copy email address ' + address);

copyEmail.addEventListener('click', async () => {
  clearTimeout(feedbackTimer);
  feedback.textContent = '';
  manual.hidden = true;
  let copied = false;
  try {
    await navigator.clipboard.writeText(address);
    copied = true;
  } catch {
    // Some local files and embedded browsers have no Clipboard API.
    manual.value = address;
    manual.hidden = false;
    manual.focus();
    manual.select();
    try { copied = document.execCommand('copy'); } catch {}
    if (copied) {
      manual.hidden = true;
      copyEmail.focus();
    }
  }
  feedback.textContent = copied ? 'Copied!' : 'Select and copy manually';
  feedbackTimer = setTimeout(() => {
    feedback.textContent = '';
  }, copied ? 1800 : 4500);
});
manual.addEventListener('click', () => manual.select());
manual.addEventListener('blur', () => {
  manual.hidden = true;
  feedback.textContent = '';
});
