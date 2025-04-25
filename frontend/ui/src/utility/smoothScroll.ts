/**
 * Smoothly scrolls to an element with the specified ID.
 * @param elementId - The ID of the element to scroll to.
 * @param options - Optional configuration for the scroll behavior.
 */
export const smoothScrollToElement = (
  elementId: string,
  options: {
    behavior?: ScrollBehavior;
    block?: ScrollLogicalPosition;
    inline?: ScrollLogicalPosition;
    offset?: number;
    duration?: number;
  } = {}
): void => {
  const {
    behavior = "smooth",
    block = "start",
    inline = "nearest",
    offset = 0,
    duration = 1000,
  } = options;

  const element = document.getElementById(elementId);

  if (!element) {
    console.warn(`Element with id "${elementId}" not found.`);
    return;
  }

  // If browser supports ScrollBehavior, use the native scrollIntoView
  if ("scrollBehavior" in document.documentElement.style) {
    element.scrollIntoView({
      behavior,
      block,
      inline,
    });

    // Apply offset if needed
    if (offset !== 0) {
      const offsetPosition =
        element.getBoundingClientRect().top + window.pageYOffset + offset;
      window.scrollTo({
        top: offsetPosition,
        behavior,
      });
    }
  } else {
    // Fallback for browsers that don't support smooth scrolling
    const startPosition = window.pageYOffset;
    const targetPosition =
      element.getBoundingClientRect().top + window.pageYOffset + offset;
    const distance = targetPosition - startPosition;
    let startTime: number | null = null;

    function animation(currentTime: number) {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);
      const easeInOutQuint =
        progress < 0.5
          ? 16 * progress * progress * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 5) / 2;

      window.scrollTo(0, startPosition + distance * easeInOutQuint);

      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    }

    requestAnimationFrame(animation);
  }
};

/**
 * Smoothly scrolls to the top of the page.
 * @param options - Optional configuration for the scroll behavior.
 */
export const scrollToTop = (
  options: {
    behavior?: ScrollBehavior;
    duration?: number;
  } = {}
): void => {
  const { behavior = "smooth", duration = 1000 } = options;

  if ("scrollBehavior" in document.documentElement.style) {
    window.scrollTo({
      top: 0,
      behavior,
    });
  } else {
    // Fallback animation
    const startPosition = window.pageYOffset;
    let startTime: number | null = null;

    function animation(currentTime: number) {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);
      const easeInOutQuint =
        progress < 0.5
          ? 16 * progress * progress * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 5) / 2;

      window.scrollTo(0, startPosition * (1 - easeInOutQuint));

      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    }

    requestAnimationFrame(animation);
  }
};

/**
 * Smoothly scrolls to the bottom of the page.
 * @param options - Optional configuration for the scroll behavior.
 */
