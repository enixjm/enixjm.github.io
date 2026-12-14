import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://enixjm.github.io',
  output: 'static',
  redirects: { '/resume/': '/resume.pdf' },
  devToolbar: { enabled: false },
});
