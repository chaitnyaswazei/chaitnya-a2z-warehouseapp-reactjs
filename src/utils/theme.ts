/* ========================================
   THEME UTILITIES - Phase 3 UI/UX Enhancement

   Theme management and dark mode utilities
   ======================================== */

export type Theme = "light" | "dark" | "system";

/**
 * Get the current theme from localStorage
 */
export function getTheme(): Theme {
  if (typeof window === "undefined") return "system";

  const stored = localStorage.getItem("theme") as Theme | null;
  return stored || "system";
}

/**
 * Set the theme and update localStorage
 */
export function setTheme(theme: Theme): void {
  if (typeof window === "undefined") return;

  localStorage.setItem("theme", theme);
  applyTheme(theme);
}

/**
 * Apply the theme to the document
 */
export function applyTheme(theme: Theme): void {
  if (typeof window === "undefined") return;

  const root = window.document.documentElement;

  // Remove existing theme classes
  root.classList.remove("light", "dark");

  // Determine effective theme
  let effectiveTheme: "light" | "dark" = "light";

  if (theme === "system") {
    // Use system preference
    effectiveTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  } else {
    effectiveTheme = theme;
  }

  // Apply theme class
  root.classList.add(effectiveTheme);

  // Update color-scheme for native elements
  root.style.colorScheme = effectiveTheme;
}

/**
 * Initialize theme on app load
 */
export function initializeTheme(): void {
  const theme = getTheme();
  applyTheme(theme);

  // Listen for system theme changes
  if (typeof window !== "undefined") {
    window
      .matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", () => {
        const currentTheme = getTheme();
        if (currentTheme === "system") {
          applyTheme("system");
        }
      });
  }
}

/**
 * Toggle between light and dark themes
 */
export function toggleTheme(): void {
  const current = getTheme();
  const next: Theme = current === "dark" ? "light" : "dark";
  setTheme(next);
}

/**
 * Check if dark mode is currently active
 */
export function isDarkMode(): boolean {
  if (typeof window === "undefined") return false;
  return window.document.documentElement.classList.contains("dark");
}
