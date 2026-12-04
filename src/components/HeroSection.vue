<script setup>
defineProps({ count: Number, image: String })
</script>

<template>
  <section id="top" class="hero">
    <div class="page-width hero-grid">
      <div class="copy">
        <p class="eyebrow">Year in review · 2025</p>
        <h1 class="heading-07">Discoveries from NASA, 2025</h1>
        <p class="lead body-long">
          From asteroid samples and Martian minerals to autonomous satellite swarms and the road to
          Artemis II. {{ count }} stories from NASA’s Ames Research Center in Silicon Valley, plus a
          live look at the wider agency.
        </p>
        <div class="actions">
          <a class="btn" href="#stories">
            Explore discoveries
            <svg width="16" height="16" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
              <path d="M24.6 16 16 24.6V4h-2v20.6L5.4 16 4 17.4l10.7 10.7a1.4 1.4 0 0 0 2 0L28 17.4Z" transform="translate(0 0)" />
            </svg>
          </a>
        </div>
      </div>
      <figure class="visual" v-if="image">
        <img :src="image" alt="" width="800" height="600" fetchpriority="high" />
      </figure>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding: var(--spacing-10) 0 var(--spacing-09);
  background: var(--layer-01);
  border-bottom: 1px solid var(--border-subtle);
}
.hero-grid {
  display: grid;
  gap: var(--spacing-08);
  align-items: end;
}
.lead {
  max-width: 36rem;
  margin: var(--spacing-06) 0 var(--spacing-07);
  color: var(--text-secondary);
}
.visual {
  margin: 0;
  aspect-ratio: 4 / 3;
  background: var(--layer-hover);
  overflow: hidden;
}
.visual img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
@media (min-width: 66rem) {
  .hero {
    padding: var(--spacing-12) 0 var(--spacing-10);
  }
  .hero-grid {
    grid-template-columns: 7fr 5fr;
  }
}
</style>
