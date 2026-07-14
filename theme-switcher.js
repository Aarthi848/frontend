/**
 * Theme Switcher Module
 * Toggles between light and dark themes and persists the user's preference.
 */

const ThemeSwitcher = (() => {
  const THEME_KEY = 'preferred-theme';
  const DARK = 'dark';
  const LIGHT = 'light';

  /**
   * Apply the given theme to the document root.
   * @param {'dark'|'light'} theme
   */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
  }

  /**
   * Detect the user's preferred theme.
   * Checks localStorage first, then falls back to system preference.
   * @returns {'dark'|'light'}
   */
  function getPreferredTheme() {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === DARK || stored === LIGHT) {
      return stored;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? DARK
      : LIGHT;
  }

  /**
   * Toggle between light and dark themes.
   */
  function toggle() {
    const current = document.documentElement.getAttribute('data-theme') || getPreferredTheme();
    const next = current === DARK ? LIGHT : DARK;
    applyTheme(next);
  }

  /**
   * Initialize the theme switcher.
   * Applies the stored or system-preferred theme on load.
   */
  function init() {
    applyTheme(getPreferredTheme());

    // Listen for system preference changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem(THEME_KEY)) {
        applyTheme(e.matches ? DARK : LIGHT);
      }
    });
  }

  return { init, toggle, applyTheme, getPreferredTheme };
})();

// Auto-initialize when the script loads
document.addEventListener('DOMContentLoaded', () => ThemeSwitcher.init());
