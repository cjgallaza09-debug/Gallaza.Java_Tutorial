const moduleOrder = Array.from(document.querySelectorAll('.nav-link')).map(link => ({
  target: link.getAttribute('data-target'),
  title: link.querySelector('span') ? link.querySelector('span').textContent : link.textContent
}));

function switchModule(target) {
  const link = document.querySelector(`.nav-link[data-target="${target}"]`);
  const section = document.getElementById(target);
  if (!link || !section) return;

  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  document.querySelectorAll('.module').forEach(m => m.classList.remove('active'));

  link.classList.add('active');
  section.classList.add('active');
  window.scrollTo(0, 0);
}

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    switchModule(link.getAttribute('data-target'));
  });
});

document.getElementById('searchBox').addEventListener('input', (e) => {
  const q = e.target.value.toLowerCase();
  document.querySelectorAll('.nav-link').forEach(link => {
    const text = link.textContent.toLowerCase();
    link.style.display = text.includes(q) ? 'block' : 'none';
  });
});

// Inject Previous / Next buttons at the bottom of every module
moduleOrder.forEach((mod, i) => {
  const section = document.getElementById(mod.target);
  if (!section) return;

  const nav = document.createElement('div');
  nav.className = 'module-nav';

  if (i > 0) {
    const prev = moduleOrder[i - 1];
    const btn = document.createElement('a');
    btn.className = 'module-nav-btn prev';
    btn.href = `#${prev.target}`;
    btn.textContent = 'Prev';
    btn.addEventListener('click', (e) => { e.preventDefault(); switchModule(prev.target); });
    nav.appendChild(btn);
  } else {
    nav.appendChild(Object.assign(document.createElement('div'), { className: 'module-nav-spacer' }));
  }

  if (i < moduleOrder.length - 1) {
    const next = moduleOrder[i + 1];
    const btn = document.createElement('a');
    btn.className = 'module-nav-btn next';
    btn.href = `#${next.target}`;
    btn.textContent = 'Next';
    btn.addEventListener('click', (e) => { e.preventDefault(); switchModule(next.target); });
    nav.appendChild(btn);
  } else {
    nav.appendChild(Object.assign(document.createElement('div'), { className: 'module-nav-spacer' }));
  }

  section.appendChild(nav);
});