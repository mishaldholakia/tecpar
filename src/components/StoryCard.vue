<script setup>
import { computed } from 'vue'
import { categoryById } from '../data/categories'
import { sized } from '../utils/image'

const props = defineProps({ story: Object, index: Number })
defineEmits(['open'])
const cat = computed(() => categoryById[props.story.category])
</script>

<template>
  <article class="card">
    <button type="button" class="hit" :aria-label="`Read more: ${story.title}`" @click="$emit('open', story.id)">
      <div class="media">
        <img :src="sized(story.image, 640)" :alt="story.alt" loading="lazy" width="640" height="420" />
      </div>
      <div class="body">
        <div class="meta">
          <span class="tag" :data-cat="cat.color">{{ cat.label }}</span>
          <span class="num mono">{{ String(index + 1).padStart(2, '0') }}</span>
        </div>
        <h3 class="heading-03">{{ story.title }}</h3>
        <p class="summary">{{ story.summary }}</p>
        <span class="more" aria-hidden="true">
          Read more
          <svg width="16" height="16" viewBox="0 0 32 32" fill="currentColor"><path d="M18 6 16.6 7.4 24.2 15H4v2h20.2l-7.6 7.6L18 26l10-10z" /></svg>
        </span>
      </div>
    </button>
  </article>
</template>

<style scoped>
.card {
  background: var(--background);
  border: 1px solid var(--border-subtle);
  transition: background var(--motion);
}
.card:hover {
  background: var(--layer-01);
}
.hit {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  text-align: left;
  cursor: pointer;
}
.media {
  aspect-ratio: 16 / 10;
  background: var(--layer-hover);
  overflow: hidden;
}
.media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--spacing-04);
  padding: var(--spacing-05);
}
.meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-03);
}
.num {
  font-size: 0.75rem;
  color: var(--text-helper);
}
.summary {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  margin: 0;
  overflow: hidden;
  color: var(--text-secondary);
}
.more {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-03);
  margin-top: auto;
  padding-top: var(--spacing-04);
  color: var(--link);
}
.card:hover .more svg {
  transform: translateX(4px);
}
.more svg {
  transition: transform var(--motion);
}
</style>
