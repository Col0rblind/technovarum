(() => {
  'use strict';

  const STORAGE_KEY = 'technovarum-theme';
  const root = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function getEffectiveTheme() {
    const explicit = root.getAttribute('data-theme');
    if (explicit === 'dark' || explicit === 'light') return explicit;
    return mediaQuery.matches ? 'dark' : 'light';
  }

  function syncButton() {
    const current = getEffectiveTheme();
    const isDark = current === 'dark';
    toggleBtn.setAttribute('aria-pressed', String(isDark));
    toggleBtn.textContent = isDark ? 'Tema: Oscuro' : 'Tema: Claro';
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      root.setAttribute('data-theme', saved);
    }
  } catch {
    /* Ignorar si el navegador bloquea almacenamiento local */
  }

  syncButton();

  toggleBtn.addEventListener('click', () => {
    const next = getEffectiveTheme() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* Ignorar si el navegador bloquea almacenamiento local */
    }
    syncButton();
  });

  if (typeof mediaQuery.addEventListener === 'function') {
    mediaQuery.addEventListener('change', () => {
      if (!root.hasAttribute('data-theme')) {
        syncButton();
      }
    });
  }
})();
