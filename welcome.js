(() => {
  const root = document.documentElement;

  // Elements
  const overlay = document.getElementById('welcome-overlay');
  const card = document.getElementById('welcome-card');
  const nameEl = document.getElementById('welcome-name');
  const roleEl = document.getElementById('welcome-role');
  const avatarImg = document.getElementById('welcome-avatar');
  const enterBtn = document.getElementById('welcome-enter');

  if (!overlay || !card) return;

  // Personalize (edit these strings)
  const CONFIG = {
    name: '@YourName Here',
    role: 'Cyber Blue Mode // Welcome',
    avatarSrc: 'FaceLogo.png'
  };

  // Apply
  if (nameEl) nameEl.textContent = CONFIG.name;
  if (roleEl) roleEl.textContent = CONFIG.role;
  if (avatarImg) avatarImg.src = CONFIG.avatarSrc;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const profileCard = document.getElementById('profileCard');


  function closeOverlay() {
    overlay.classList.add('is-closing');
    root.classList.remove('no-scroll');

    // Reveal main content right after overlay starts closing
    if (profileCard) {
      profileCard.classList.add('is-revealed');
    }

    window.setTimeout(() => {
      overlay.remove();
    }, 550);
  }


  function openOverlay() {
    if (!overlay) return;
    root.classList.add('no-scroll');

    // If reduced motion, skip animations
    if (prefersReduced) {
      overlay.classList.add('is-ready');
      return;
    }

    overlay.classList.add('is-ready');

    // Subtle entry animation re-trigger
    card.animate(
      [
        { transform: 'translateY(12px) scale(0.98)', opacity: 0 },
        { transform: 'translateY(0) scale(1)', opacity: 1 }
      ],
      { duration: 600, easing: 'cubic-bezier(0.2, 0.9, 0.2, 1)', fill: 'both' }
    );
  }

  // Open on load
  openOverlay();

  // Auto-close after a short moment (only if user hasn't clicked)
  const AUTO_MS = 4200;
  let didClose = false;

  const t = window.setTimeout(() => {
    if (didClose) return;
    didClose = true;
    closeOverlay();
  }, AUTO_MS);



  if (enterBtn) {
    enterBtn.addEventListener('click', () => {
      window.clearTimeout(t);
      if (didClose) return;
      didClose = true;
      closeOverlay();
    });
  }

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    window.clearTimeout(t);
    if (didClose) return;
    didClose = true;
    closeOverlay();
  });
})();

