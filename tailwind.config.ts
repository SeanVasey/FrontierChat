import type { Config } from 'tailwindcss';
const config: Config = { darkMode: 'class', content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'], theme: { extend: { colors: { surface: 'rgb(var(--surface) / <alpha-value>)', panel: 'rgb(var(--panel) / <alpha-value>)', accent: 'rgb(var(--accent) / <alpha-value>)' }, borderRadius: { ios: 'var(--radius-lg)' }, boxShadow: { glass: 'var(--shadow-glass)' } } }, plugins: [] };
export default config;
