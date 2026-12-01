'use client';

import { useEffect } from 'react';

/**
 * Place once in the layout. It watches every `[data-reveal]` element, including ones added later,
 * and marks it as it scrolls into view. Without JavaScript everything simply stays visible.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const seen = new WeakSet<Element>();
    const viewer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          target.setAttribute('data-motion', 'in');
          viewer.unobserve(target);
        }
      },
      { rootMargin: '0px 0px -40px 0px' },
    );

    const scan = () => {
      for (const element of document.querySelectorAll('[data-reveal]')) {
        if (seen.has(element)) continue;
        seen.add(element);
        // Anything already on screen stays as it is, so nothing blinks.
        if (element.getBoundingClientRect().top < window.innerHeight) continue;
        element.setAttribute('data-motion', 'wait');
        viewer.observe(element);
      }
    };

    let frame = 0;
    const changes = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    });
    changes.observe(document.body, { childList: true, subtree: true });
    scan();

    return () => {
      cancelAnimationFrame(frame);
      changes.disconnect();
      viewer.disconnect();
      document.querySelectorAll('[data-motion]').forEach((element) => element.removeAttribute('data-motion'));
    };
  }, []);

  return null;
}
