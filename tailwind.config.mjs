/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,md,js,ts}'],
  theme: {
    extend: {
      colors: {
        ink: 'var(--ink)',
        paper: 'var(--paper)',
        secondary: 'var(--secondary)',
        blueprint: 'var(--blueprint)',
        'blueprint-deep': 'var(--blueprint-deep)',
        amber: 'var(--amber)',
        line: 'var(--line)',
      },
      maxWidth: { content: '72rem', prose: '44rem' },
    },
  },
};
