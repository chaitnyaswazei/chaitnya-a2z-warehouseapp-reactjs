/* ========================================
   ACCESSIBILITY UTILITIES - Phase 3 UI/UX Enhancement

   Accessibility helpers and ARIA utilities
   ======================================== */

/**
 * Check if user prefers reduced motion
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Check if user prefers high contrast
 */
export function prefersHighContrast(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-contrast: high)").matches;
}

/**
 * Announce a message to screen readers
 * @param message - The message to announce
 * @param priority - ARIA live region priority
 */
export function announce(
  message: string,
  priority: "polite" | "assertive" = "polite"
): void {
  if (typeof window === "undefined") return;

  // Find or create the live region
  let liveRegion = document.getElementById("aria-live-region");

  if (!liveRegion) {
    liveRegion = document.createElement("div");
    liveRegion.id = "aria-live-region";
    liveRegion.setAttribute("role", "status");
    liveRegion.setAttribute("aria-live", priority);
    liveRegion.setAttribute("aria-atomic", "true");
    liveRegion.className = "sr-only";
    document.body.appendChild(liveRegion);
  }

  // Update the message
  liveRegion.textContent = message;

  // Clear after announcement
  setTimeout(() => {
    if (liveRegion) liveRegion.textContent = "";
  }, 1000);
}

/**
 * Trap focus within an element
 * @param element - The element to trap focus within
 * @returns Cleanup function to remove the trap
 */
export function trapFocus(element: HTMLElement): () => void {
  const focusableElements = element.querySelectorAll<HTMLElement>(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );

  const firstFocusable = focusableElements[0];
  const lastFocusable = focusableElements[focusableElements.length - 1];

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "Tab") return;

    if (e.shiftKey) {
      // Shift + Tab
      if (document.activeElement === firstFocusable) {
        e.preventDefault();
        lastFocusable?.focus();
      }
    } else {
      // Tab
      if (document.activeElement === lastFocusable) {
        e.preventDefault();
        firstFocusable?.focus();
      }
    }
  };

  element.addEventListener("keydown", handleKeyDown);

  // Focus the first element
  firstFocusable?.focus();

  // Return cleanup function
  return () => {
    element.removeEventListener("keydown", handleKeyDown);
  };
}

/**
 * Generate a unique ID for accessibility labels
 * @param prefix - Optional prefix for the ID
 */
let idCounter = 0;
export function generateId(prefix: string = "a11y"): string {
  idCounter++;
  return `${prefix}-${idCounter}`;
}

/**
 * Check if an element is visible to screen readers
 * @param element - The element to check
 */
export function isAccessible(element: HTMLElement): boolean {
  // Check if hidden via aria-hidden
  if (element.getAttribute("aria-hidden") === "true") return false;

  // Check if visually hidden but accessible
  const styles = window.getComputedStyle(element);
  const isVisuallyHidden =
    styles.clip === "rect(0px, 0px, 0px, 0px)" ||
    styles.clipPath === "inset(50%)" ||
    styles.opacity === "0";

  // Element can be visually hidden but still accessible
  return true;
}

/**
 * Get the accessible name of an element
 * @param element - The element to get the name from
 */
export function getAccessibleName(element: HTMLElement): string {
  // Check aria-label
  const ariaLabel = element.getAttribute("aria-label");
  if (ariaLabel) return ariaLabel;

  // Check aria-labelledby
  const labelledBy = element.getAttribute("aria-labelledby");
  if (labelledBy) {
    const labelElement = document.getElementById(labelledBy);
    if (labelElement) return labelElement.textContent || "";
  }

  // Check associated label
  if (element instanceof HTMLInputElement) {
    const label = document.querySelector(`label[for="${element.id}"]`);
    if (label) return label.textContent || "";
  }

  // Fallback to text content
  return element.textContent || "";
}

/**
 * Set up keyboard navigation for a list
 * @param container - The container element
 * @param itemSelector - CSS selector for list items
 * @param options - Navigation options
 */
export function setupKeyboardNavigation(
  container: HTMLElement,
  itemSelector: string,
  options: {
    orientation?: "vertical" | "horizontal";
    loop?: boolean;
    onSelect?: (item: HTMLElement) => void;
  } = {}
): () => void {
  const { orientation = "vertical", loop = true, onSelect } = options;

  const handleKeyDown = (e: KeyboardEvent) => {
    const items = Array.from(container.querySelectorAll<HTMLElement>(itemSelector));
    const currentIndex = items.findIndex((item) => item === document.activeElement);

    if (currentIndex === -1) return;

    let nextIndex = currentIndex;

    switch (e.key) {
      case orientation === "vertical" ? "ArrowDown" : "ArrowRight":
        e.preventDefault();
        nextIndex = currentIndex + 1;
        if (nextIndex >= items.length) {
          nextIndex = loop ? 0 : currentIndex;
        }
        break;

      case orientation === "vertical" ? "ArrowUp" : "ArrowLeft":
        e.preventDefault();
        nextIndex = currentIndex - 1;
        if (nextIndex < 0) {
          nextIndex = loop ? items.length - 1 : currentIndex;
        }
        break;

      case "Home":
        e.preventDefault();
        nextIndex = 0;
        break;

      case "End":
        e.preventDefault();
        nextIndex = items.length - 1;
        break;

      case "Enter":
      case " ":
        e.preventDefault();
        if (onSelect) {
          onSelect(items[currentIndex]);
        }
        return;

      default:
        return;
    }

    items[nextIndex]?.focus();
  };

  container.addEventListener("keydown", handleKeyDown);

  return () => {
    container.removeEventListener("keydown", handleKeyDown);
  };
}

/**
 * Create a skip link for keyboard navigation
 * @param targetId - The ID of the main content element
 */
export function createSkipLink(targetId: string = "main-content"): HTMLAnchorElement {
  const skipLink = document.createElement("a");
  skipLink.href = `#${targetId}`;
  skipLink.textContent = "Skip to main content";
  skipLink.className = "skip-to-main";
  skipLink.onclick = (e) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      target.focus();
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Insert at the beginning of body
  if (document.body.firstChild) {
    document.body.insertBefore(skipLink, document.body.firstChild);
  } else {
    document.body.appendChild(skipLink);
  }

  return skipLink;
}

/**
 * Ensure an element has a unique ID (create one if missing)
 * @param element - The element to ensure has an ID
 * @param prefix - Prefix for generated ID
 */
export function ensureId(element: HTMLElement, prefix: string = "element"): string {
  if (!element.id) {
    element.id = generateId(prefix);
  }
  return element.id;
}
