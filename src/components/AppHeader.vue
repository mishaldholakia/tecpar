<script setup>
import { useTheme } from '../composables/useTheme'

const { theme, toggle } = useTheme()
const links = [
  { href: '#highlights', label: 'Highlights' },
  { href: '#stories', label: 'Discoveries' },
  { href: '#beyond', label: 'Beyond Ames' },
  { href: '#sources', label: 'Sources' },
]
</script>

<template>
  <header class="header">
    <a class="skip" href="#main">Skip to main content</a>
    <div class="bar">
      <a class="brand" href="#top">
        <span class="brand-prefix">NASA</span>&nbsp;<span>Discoveries 2025</span>
      </a>
      <nav class="nav" aria-label="Page sections">
        <a v-for="l in links" :key="l.href" :href="l.href">{{ l.label }}</a>
      </nav>
      <button
        class="theme"
        type="button"
        :aria-pressed="theme === 'g100'"
        @click="toggle"
      >
        {{ theme === 'g100' ? 'Dark theme' : 'Light theme' }}
        <svg width="16" height="16" viewBox="0 0 32 32" aria-hidden="true" fill="currentColor">
          <path v-if="theme === 'g100'" d="M13.5 24.9A10.9 10.9 0 0 1 5 14 11 11 0 0 1 13.5 3.2a1 1 0 0 0-.3-1.9A13 13 0 0 0 3 14a13 13 0 0 0 10.2 12.8h.3a1 1 0 0 0 0-1.9ZM21 4a1 1 0 0 1 1 1v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0V9h-2a1 1 0 0 1 0-2h2V5a1 1 0 0 1 1-1Zm6 10a1 1 0 0 1 1 1v1h1a1 1 0 0 1 0 2h-1v1a1 1 0 0 1-2 0v-1h-1a1 1 0 0 1 0-2h1v-1a1 1 0 0 1 1-1Z" />
          <path v-else d="M16 12a4 4 0 1 1-4 4 4 4 0 0 1 4-4m0-2a6 6 0 1 0 6 6 6 6 0 0 0-6-6ZM6.4 7.8 7.8 6.4 5.4 4 4 5.4ZM2 15h4v2H2Zm2 11.6L5.4 28l2.4-2.4-1.4-1.4ZM15 26h2v4h-2Zm9.2-1.8-1.4 1.4 2.4 2.4 1.4-1.4ZM26 15h4v2h-4Zm-2.2-8.6L26.6 4 28 5.4l-2.4 2.4ZM15 2h2v4h-2Z" />
        </svg>
      </button>
    </div>
  </header>
</template>

<style scoped>
/* Carbon UI shell header: always gray 100 */
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: #161616;
  border-bottom: 1px solid #393939;
  color: #f4f4f4;
}
.bar {
  display: flex;
  align-items: center;
  height: var(--header-height);
  max-width: var(--max-width);
  margin: 0 auto;
}
.brand {
  display: flex;
  align-items: center;
  height: 100%;
  padding: 0 var(--spacing-05);
  color: #f4f4f4;
  font-size: 0.875rem;
  font-weight: 400;
  letter-spacing: 0.1px;
  white-space: nowrap;
}
.brand-prefix {
  font-weight: 600;
}
.brand:hover {
  color: #fff;
  text-decoration: none;
}
.nav {
  display: none;
  height: 100%;
  margin-right: auto;
}
.nav a,
.theme {
  display: flex;
  align-items: center;
  gap: var(--spacing-03);
  height: 100%;
  padding: 0 var(--spacing-05);
  border: 0;
  background: transparent;
  color: #c6c6c6;
  font-size: 0.875rem;
  letter-spacing: 0.16px;
  cursor: pointer;
  transition: background var(--motion), color var(--motion);
}
.nav a:hover,
.theme:hover {
  background: #2c2c2c;
  color: #f4f4f4;
  text-decoration: none;
}
.theme {
  margin-left: auto;
}
.nav a:focus-visible,
.theme:focus-visible,
.brand:focus-visible {
  outline: 2px solid #fff;
  outline-offset: -2px;
}
.skip {
  position: absolute;
  left: -999rem;
  top: 0;
  z-index: 200;
  padding: var(--spacing-04) var(--spacing-05);
  background: #0f62fe;
  color: #fff;
}
.skip:focus {
  left: 0;
}
@media (min-width: 66rem) {
  .nav {
    display: flex;
  }
  .theme {
    margin-left: 0;
  }
}
</style>
