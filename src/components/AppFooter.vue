<script setup>
defineProps({ source: String, published: String })
const fmt = (iso) =>
  new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
</script>

<template>
  <footer id="sources" class="footer">
    <div class="page-width grid">
      <div>
        <h2 class="heading-03">Sources</h2>
        <p class="note">
          This is an independent demo project. It is not affiliated with or endorsed by NASA. Story
          text and imagery belong to NASA; image credits are shown with each item.
        </p>
      </div>
      <ul class="links">
        <li>
          <a :href="source" target="_blank" rel="noopener noreferrer">
            2025 in Review: Highlights from NASA in Silicon Valley
          </a>
          <span>NASA Ames Research Center, published {{ fmt(published) }}</span>
        </li>
        <li>
          <a href="https://images.nasa.gov" target="_blank" rel="noopener noreferrer">
            NASA Image and Video Library
          </a>
          <span>Public API, queried live for “Beyond Ames”</span>
        </li>
      </ul>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: var(--spacing-09) 0;
  background: #161616;
  color: #f4f4f4;
}
.grid {
  display: grid;
  gap: var(--spacing-07);
}
.heading-03 {
  margin-bottom: var(--spacing-04);
}
.note {
  max-width: 32rem;
  margin: 0;
  color: #c6c6c6;
}
.links {
  display: grid;
  gap: var(--spacing-05);
  margin: 0;
  padding: 0;
  list-style: none;
}
.links a {
  display: block;
  color: #78a9ff;
}
.links a:hover {
  color: #a6c8ff;
}
.links span {
  color: #a8a8a8;
  font-size: 0.75rem;
  letter-spacing: 0.32px;
}
@media (min-width: 66rem) {
  .grid {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
