import DefaultTheme from 'vitepress/theme';
import { type Theme } from 'vitepress';

// The "Docs" nav link is a full URL (see config.mts — a bare path would get
// base-prefixed to '/benchmarks/docs/' by VitePress's own link normalizer).
// Being a full URL makes VitePress treat it as external and add
// target="_blank"; since it's actually the same origin (typeflow.github.io)
// at runtime, strip that back off.
function openCrossSiteLinksInSameTab(): void {
  for (const a of document.querySelectorAll<HTMLAnchorElement>(
    'a[target="_blank"]',
  )) {
    if (a.hostname === location.hostname) {
      a.removeAttribute('target');
      a.removeAttribute('rel');
    }
  }
}

export default {
  extends: DefaultTheme,
  enhanceApp({ router }) {
    if (typeof window !== 'undefined') {
      const previous = router.onAfterRouteChanged;
      router.onAfterRouteChanged = async (to) => {
        await previous?.(to);
        requestAnimationFrame(() =>
          requestAnimationFrame(openCrossSiteLinksInSameTab),
        );
      };
      requestAnimationFrame(openCrossSiteLinksInSameTab);
    }
  },
} satisfies Theme;
