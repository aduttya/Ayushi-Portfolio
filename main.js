// --- Scroll Reveal ---
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('is-visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObserver.observe(el));

// --- Mobile menu ---
const burger = document.querySelector('.burger');
const menu = document.getElementById('site-nav');
if (burger && menu) {
  const setMenu = open => {
    menu.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
}

// --- Pause / play hero motion ---
const motion = document.querySelector('[data-motion]');
if (motion) {
  motion.addEventListener('click', () => {
    const paused = motion.closest('.hero').classList.toggle('is-paused');
    motion.textContent = paused ? 'Play motion' : 'Pause motion';
  });
}

// --- Describe the chosen piece in a sentence ---
const joinList = t => t.length > 1 ? t.slice(0, -1).join(', ') + ' and ' + t[t.length - 1] : t[0];
const describe = ({ create, shape, shade, trim }) => {
  const top = create === 'Corset top';
  const form = top || !shape ? '' : shape === 'Custom' ? 'a custom silhouette'
    : (shape === 'A-line' ? 'an A-line' : 'a ' + shape.toLowerCase()) + ' silhouette';
  const look = trim.filter(x => x !== 'Minimal' && x !== 'Heavy couture').map(x => x === '3D flowers' ? x : x.toLowerCase());
  let out = 'A ' + create.toLowerCase();
  if (form) out += ' with ' + form;
  if (shade) out += (form ? ',' : '') + ' in ' + shade;
  if (look.length) out += ', finished with ' + joinList(look);
  if (trim.includes('Minimal') && !trim.includes('Heavy couture')) out += ', kept minimal';
  if (trim.includes('Heavy couture') && !trim.includes('Minimal')) out += ', in full heavy couture';
  return out + '.';
};

// --- Home page bespoke chooser ---
const bespoke = document.querySelector('[data-bespoke]');
if (bespoke) {
  const one = name => (bespoke.querySelector(`input[name="${name}"]:checked`) || {}).value;
  bespoke.addEventListener('change', () => {
    bespoke.querySelector('[data-brief]').textContent = describe({
      create: one('create'), shape: one('shape'),
      trim: [...bespoke.querySelectorAll('input[name="trim"]:checked')].map(i => i.value)
    });
  });
}

// --- FAQ Accordion ---
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item    = btn.closest('.faq-item');
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// --- Product Accordion (multiple open allowed) ---
document.querySelectorAll('.prod-acc-q').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.prod-acc-item').classList.toggle('open');
  });
});

// --- Size Box Toggle ---
document.querySelectorAll('.product-sizes__grid').forEach(grid => {
  grid.querySelectorAll('.size-box').forEach(box => {
    box.addEventListener('click', () => {
      grid.querySelectorAll('.size-box').forEach(b => b.classList.remove('active'));
      box.classList.add('active');
    });
  });
});

// --- Collection Card Modal ---
document.querySelectorAll('.coll-card[data-modal]').forEach(card => {
  card.addEventListener('click', () => {
    const modal = document.getElementById(card.dataset.modal);
    if (!modal) return;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  });
});

// --- Product Modal ---
const closeModal = modal => {
  modal.classList.remove('is-open');
  document.body.style.overflow = '';
};

document.querySelectorAll('.shop-card-item').forEach(card => {
  card.addEventListener('click', () => {
    const modal = document.getElementById(card.dataset.modal);
    if (!modal) return;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  });
});

document.querySelectorAll('.product-modal').forEach(modal => {
  modal.querySelector('.product-modal__close').addEventListener('click', () => closeModal(modal));
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(modal); });
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.product-modal.is-open').forEach(closeModal);
  }
});
