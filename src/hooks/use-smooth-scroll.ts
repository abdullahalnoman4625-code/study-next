"use client";

import * as React from "react";

/**
 * useSmoothScrollTo — returns a function that smoothly scrolls to a section
 * by id, accounting for the fixed navbar height so the heading isn't hidden.
 *
 * Usage:
 *   const scrollTo = useSmoothScrollTo();
 *   <button onClick={() => scrollTo("home")}>Home</button>
 *   // or pass a raw hash like "#home"
 */
export function useSmoothScrollTo() {
  return React.useCallback((target: string) => {
    // Strip leading "#"
    const id = target.replace(/^#/, "");
    const el = document.getElementById(id);
    if (!el) return;

    // Navbar height offset (matches py-3 when scrolled ≈ 72px, leave a little breathing room)
    const NAVBAR_OFFSET = 80;
    const top = el.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET;

    // Respect reduced-motion preference
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top,
      behavior: prefersReduced ? "auto" : "smooth",
    });

    // Update URL hash without jumping
    if (history.replaceState) {
      history.replaceState(null, "", `#${id}`);
    }
  }, []);
}

/**
 * useActiveSection — tracks which section is currently in view
 * so the navbar can highlight the active link.
 *
 * Returns the id of the active section.
 */
export function useActiveSection(sectionIds: string[]) {
  const [active, setActive] = React.useState<string>(sectionIds[0] ?? "");

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry closest to the top that's intersecting
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );
        if (visible[0]) {
          setActive(visible[0].target.id);
        }
      },
      {
        // Trigger when section's top crosses ~30% from top of viewport
        rootMargin: "-30% 0px -60% 0px",
        threshold: 0,
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sectionIds.join(",")]);

  return active;
}
