/**
 * Text that pops in when it gets on screen and back out when it leaves, whichever
 * way the page is scrolled. This only marks where each element is, in `data-pop`.
 * The moves are in styles/pop.scss. Without either, everything is simply there.
 */

/** Between things that get on screen together, such as a row of cards. */
const STEP_MS = 40;

function settle(entries: IntersectionObserverEntry[]) {
  const elements = entries.map((entry) => ({ ...read(entry), entry }));
  const entering = elements
    .filter(({ entry }) => entry.isIntersecting)
    // From the top when scrolling down, and from the bottom when scrolling up.
    .sort((a, b) => (a.was === "above" ? b.top - a.top : a.top - b.top) || a.left - b.left);

  entering.forEach(({ element }, i) => {
    element.style.setProperty("--pop-wait", `${Math.min(i, 6) * STEP_MS}ms`);
    element.dataset.pop = "in";
  });
  for (const { element, entry, top } of elements) {
    if (!entry.isIntersecting)
      element.dataset.pop = top < window.innerHeight / 2 ? "above" : "below";
  }
}

function read({ target, boundingClientRect: { top, left } }: IntersectionObserverEntry) {
  const element = target as HTMLElement;
  return { element, top, left, was: element.dataset.pop };
}

function watch(rootMargin: string) {
  let observer: IntersectionObserver | undefined;
  return (element: HTMLElement | null) => {
    if (!element) return;
    observer ??= new IntersectionObserver(settle, { rootMargin });
    observer.observe(element);
    return () => observer?.unobserve(element);
  };
}

/** A ref for an element that pops. The top margin clears the navigation. */
export const pop = watch("-120px 0px -72px 0px");

/** The same for the landing screen, where everything is there from the start. */
export const popAway = watch("-120px 0px 200% 0px");
