/**
 * Theme utility functions
 * Provides system theme detection and management utilities
 */

export type ThemeMode = 'light' | 'dark';

/**
 * Detects the user's preferred color scheme from system settings
 * @returns {ThemeMode} 'dark' if user prefers dark mode, 'light' otherwise
 */
export const detectSystemTheme = (): ThemeMode => {
  // Check if the browser supports prefers-color-scheme
  if (typeof window !== 'undefined' && window.matchMedia) {
    // Check if user prefers dark mode
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    // Check if user prefers light mode (explicit)
    if (window.matchMedia('(prefers-color-scheme: light)').matches) {
      return 'light';
    }
  }
  
  // Default to light mode if unable to detect
  return 'light';
};

/**
 * Gets the initial theme preference
 * Priority: localStorage > system preference > default (light)
 * @returns {ThemeMode} The theme to use on app initialization
 */
export const getInitialTheme = (): ThemeMode => {
  // First check if user has manually set a preference
  const saved = localStorage.getItem('theme-mode');
  if (saved && (saved === 'light' || saved === 'dark')) {
    return saved as ThemeMode;
  }
  
  // If no saved preference, detect system theme
  const systemTheme = detectSystemTheme();
  
  // Save the detected system theme as the initial preference
  localStorage.setItem('theme-mode', systemTheme);
  
  return systemTheme;
};

/**
 * Listens for system theme changes and updates the app accordingly
 * @param callback Function to call when system theme changes
 * @returns Function to cleanup the listener
 */
export const listenToSystemThemeChanges = (
  callback: (theme: ThemeMode) => void
): (() => void) => {
  if (typeof window === 'undefined' || !window.matchMedia) {
    // Return empty cleanup function if not supported
    return () => {};
  }

  const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  
  const handleChange = (event: MediaQueryListEvent) => {
    // Only auto-update if user hasn't manually set a preference
    const hasManualPreference = localStorage.getItem('theme-mode-manual') === 'true';
    if (!hasManualPreference) {
      const newTheme = event.matches ? 'dark' : 'light';
      callback(newTheme);
      localStorage.setItem('theme-mode', newTheme);
    }
  };

  // Add listener for changes
  if (darkModeMediaQuery.addEventListener) {
    darkModeMediaQuery.addEventListener('change', handleChange);
  } else {
    // Fallback for older browsers
    darkModeMediaQuery.addListener(handleChange);
  }

  // Return cleanup function
  return () => {
    if (darkModeMediaQuery.removeEventListener) {
      darkModeMediaQuery.removeEventListener('change', handleChange);
    } else {
      // Fallback for older browsers
      darkModeMediaQuery.removeListener(handleChange);
    }
  };
};

/**
 * Marks that the user has manually changed the theme
 * This prevents automatic system theme updates
 */
export const markManualThemeChange = (): void => {
  localStorage.setItem('theme-mode-manual', 'true');
};

/**
 * Enables automatic system theme following
 * Removes the manual preference flag
 */
export const enableSystemThemeSync = (): void => {
  localStorage.removeItem('theme-mode-manual');
  // Set current theme based on system preference
  const systemTheme = detectSystemTheme();
  localStorage.setItem('theme-mode', systemTheme);
};

/**
 * Checks if the user has manually set a theme preference
 * @returns {boolean} true if user has manually changed theme
 */
export const hasManualThemePreference = (): boolean => {
  return localStorage.getItem('theme-mode-manual') === 'true';
};
