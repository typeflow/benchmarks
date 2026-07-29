import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'Typeflow Benchmarks',
  description: 'Typeflow runtime benchmarks vs jq and JSONata, over time.',
  base: '/benchmarks/',
  cleanUrls: true,
  head: [
    [
      'link',
      { rel: 'icon', type: 'image/svg+xml', href: '/benchmarks/logo.svg' },
    ],
  ],
  themeConfig: {
    logo: '/logo.svg',
    nav: [
      // Full URL: VitePress applies withBase() to any link that isn't
      // externally-qualified, which would turn a bare '/docs/' into
      // '/benchmarks/docs/'. Being a full URL also makes VitePress treat it
      // as external (target="_blank") — theme/index.ts strips that back off
      // for same-origin (typeflow.github.io) links once the page mounts.
      { text: 'Docs', link: 'https://typeflow.github.io/docs/' },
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
