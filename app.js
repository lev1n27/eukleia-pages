const dialog = document.querySelector('#registration');
const profileButtons = document.querySelectorAll('[data-profile]');
for (const button of profileButtons) {
  button.addEventListener('click', () => {
    if (button.closest('.menu-open')) menuToggle.focus({ preventScroll: true });
    dialog.showModal();
  });
}
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

const quoteInput = document.querySelector('#amount');
const minimum = document.querySelector('#minimum');
const from = document.querySelector('#from');
const to = document.querySelector('#to');
const directionButtons = document.querySelectorAll('[data-direction]');
let direction = 'buy';

function showQuote() {
  const buying = direction === 'buy';
  from.textContent = buying ? 'USDC' : 'SOL';
  to.textContent = buying ? 'SOL' : 'USDC';
  const rawAmount = quoteInput.value.trim().replace(',', '.');
  const amount = Number(rawAmount);
  if (!/^\d+(?:\.\d+)?$/.test(rawAmount) || !Number.isFinite(amount) || amount <= 0) {
    minimum.value = '—';
    return;
  }
  const estimate = (buying ? amount / 150 : amount * 150) * 0.9975;
  const decimals = buying ? 4 : 2;
  const factor = 10 ** decimals;
  minimum.value = (Math.floor(estimate * factor) / factor).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}
quoteInput.addEventListener('input', showQuote);
for (const button of directionButtons) {
  button.addEventListener('click', () => {
    if (direction === button.dataset.direction) return;
    direction = button.dataset.direction;
    quoteInput.value = direction === 'buy' ? '100' : '1';
    for (const option of directionButtons) {
      const active = option === button;
      option.classList.toggle('active', active);
      option.setAttribute('aria-pressed', String(active));
    }
    showQuote();
  });
}

const theses = document.querySelector('.theses');
if (theses) {
  for (const track of theses.querySelectorAll('.theses-track')) {
    const group = track.firstElementChild;
    for (let index = 0; index < 3; index += 1) {
      const copy = group.cloneNode(true);
      copy.classList.add('theses-copy');
      copy.setAttribute('aria-hidden', 'true');
      track.append(copy);
    }
  }
  theses.classList.add('theses-enhanced');
}

const siteHeader = document.querySelector('.header');
const menuToggle = siteHeader.querySelector('.menu-toggle');
const sectionLinks = [...siteHeader.querySelectorAll('nav a')];
const compactHeader = matchMedia('(max-width:840px)');

function setMenu(open) {
  siteHeader.classList.toggle('menu-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
}
menuToggle.addEventListener('click', () => setMenu(!siteHeader.classList.contains('menu-open')));
document.addEventListener('click', event => {
  if (!menuToggle.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!siteHeader.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && siteHeader.classList.contains('menu-open')) {
    setMenu(false);
    menuToggle.focus();
  }
});
compactHeader.addEventListener('change', () => setMenu(false));

// Keep the destination highlighted while smooth scrolling past other sections.
let navigationTarget;
let navigationTimer;
function releaseNavigation() {
  clearTimeout(navigationTimer);
  navigationTarget = null;
  scheduleHeader();
}
function waitForScrollStop() {
  clearTimeout(navigationTimer);
  navigationTimer = setTimeout(releaseNavigation, 180);
}
document.addEventListener('click', event => {
  const link = event.target.closest('.header a[href^="#"], .footer a[href="#top"]');
  if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (navigationTarget) {
    window.scrollTo({ top: scrollY, behavior: 'instant' });
    requestAnimationFrame(() => {
      if (navigationTarget === link) document.querySelector(link.hash)?.scrollIntoView();
    });
  }
  navigationTarget = link;
  waitForScrollStop();
  scheduleHeader();
});
window.addEventListener('scroll', () => {
  if (navigationTarget) waitForScrollStop();
});
for (const event of ['wheel', 'touchmove']) {
  window.addEventListener(event, () => {
    if (navigationTarget) releaseNavigation();
  }, { passive: true });
}

let headerFrame;
function updateHeader() {
  headerFrame = null;
  let active;
  let nearest = -Infinity;
  for (const link of sectionLinks) {
    const top = document.querySelector(link.hash)?.getBoundingClientRect().top;
    if (top <= 130 && top > nearest) {
      nearest = top;
      active = link;
    }
  }
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) {
    active = sectionLinks.find(link => link.hash === '#faq');
  }
  if (navigationTarget) active = navigationTarget;
  siteHeader.classList.toggle('is-scrolled', scrollY > 24);
  for (const link of sectionLinks) {
    if (link === active && !link.hasAttribute('aria-current')) link.setAttribute('aria-current', 'location');
    if (link !== active) link.removeAttribute('aria-current');
  }
}
function scheduleHeader() {
  headerFrame ??= requestAnimationFrame(updateHeader);
}
for (const event of ['scroll', 'resize', 'load', 'hashchange']) {
  window.addEventListener(event, scheduleHeader);
}
updateHeader();
