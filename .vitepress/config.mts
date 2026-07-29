import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'Typeflow Benchmarks',
  description: 'Typeflow runtime benchmarks vs jq and JSONata, over time.',
  base: '/benchmarks/',
  cleanUrls: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/benchmarks/logo.svg' }],
  ],
  themeConfig: {
    logo: '/logo.svg',
    nav: [
      // Bare path, not a full URL: docs and this site share the same origin
      // (typeflow.github.io) at different subpaths, so VitePress treats this
      // as internal and skips its automatic target="_blank" for external links.
      { text: 'Docs', link: '/docs/' },
      { text: 'GitHub', link: 'https://github.com/typeflow/benchmarks' },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/typeflow/benchmarks' },
    ],
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2026 Typeflow',
    },
  },
});
