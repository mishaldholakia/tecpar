<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { categoryById } from '../data/categories'
import { sized } from '../utils/image'

const props = defineProps({ story: Object })
const emit = defineEmits(['close'])

const dialog = ref(null)
const cat = computed(() => (props.story ? categoryById[props.story.category] : null))

watch(
  () => props.story,
  async (s) => {
    await nextTick()
    const el = dialog.value
    if (!el) return
    if (s && !el.open) el.showModal()
    if (!s && el.open) el.close()
  },
)

// Close when the backdrop (the dialog element itself) is clicked.
const onBackdrop = (e) => {
  if (e.target === dialog.value) emit('close')
}
</script>

<template>
  <dialog
    ref="dialog"
    class="dialog"
    :aria-labelledby="story ? 'dialog-title' : undefined"
    @close="emit('close')"
    @click="onBackdrop"
  >
    <article v-if="story" class="panel">
      <button type="button" class="close" aria-label="Close" @click="emit('close')">
        <svg width="20" height="20" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
          <path d="M24 9.4 22.6 8 16 14.6 9.4 8 8 9.4l6.6 6.6L8 22.6 9.4 24l6.6-6.6 6.6 6.6 1.4-1.4-6.6-6.6z" />
        </svg>
      </button>
      <figure class="media">
        <img :src="sized(story.image, 1280)" :alt="story.alt" />
        <figcaption v-if="story.caption">
          {{ story.caption }}
          <span v-if="story.credit" class="credit">Credit: {{ story.credit.replace(/^Credit:\s*/i, '') }}</span>
        </figcaption>
      </figure>
      <div class="content">
        <span class="tag" :data-cat="cat.color">{{ cat.label }}</span>
        <h2 id="dialog-title" class="heading-05">{{ story.title }}</h2>
        <p class="body-long">{{ story.summary }}</p>
        <a v-if="story.link" class="btn" :href="story.link" target="_blank" rel="noopener noreferrer">
          Read on nasa.gov
          <svg width="16" height="16" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M26 28H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h10v2H6v20h20V16h2v10a2 2 0 0 1-2 2Z" /><path d="M20 2v2h6.6L12 18.6 13.4 20 28 5.4V12h2V2z" /></svg>
        </a>
      </div>
    </article>
  </dialog>
</template>

<style scoped>
.dialog {
  width: min(56rem, 100vw);
  max-width: 100vw;
  max-height: 100vh;
  margin: auto;
  padding: 0;
  border: 0;
  background: var(--background);
  color: var(--text-primary);
  overflow: auto;
}
.dialog::backdrop {
  background: var(--overlay);
}
.panel {
  position: relative;
}
.close {
  position: absolute;
  top: 0;
  right: 0;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  border: 0;
  background: var(--background);
  cursor: pointer;
  transition: background var(--motion);
}
.close:hover {
  background: var(--layer-hover);
}
.media {
  margin: 0;
  background: var(--layer-01);
}
.media img {
  width: 100%;
  max-height: 28rem;
  object-fit: cover;
}
figcaption {
  padding: var(--spacing-04) var(--spacing-05);
  font-size: 0.75rem;
  line-height: 1.33;
  letter-spacing: 0.32px;
  color: var(--text-secondary);
}
.credit {
  display: block;
  margin-top: var(--spacing-02);
  color: var(--text-helper);
}
.content {
  display: grid;
  justify-items: start;
  gap: var(--spacing-05);
  padding: var(--spacing-06) var(--spacing-05) var(--spacing-07);
}
.content p {
  margin: 0;
  color: var(--text-secondary);
}
@media (min-width: 42rem) {
  .content {
    padding: var(--spacing-07);
  }
}
</style>
