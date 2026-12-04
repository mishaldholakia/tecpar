<script setup>
import { computed, ref } from 'vue'
import { categories } from '../data/categories'
import StoryCard from './StoryCard.vue'

const props = defineProps({ stories: Array })
defineEmits(['open'])

const active = ref('all')
const query = ref('')

const counts = computed(() => {
  const c = { all: props.stories.length }
  for (const s of props.stories) c[s.category] = (c[s.category] ?? 0) + 1
  return c
})

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return props.stories.filter(
    (s) =>
      (active.value === 'all' || s.category === active.value) &&
      (!q || `${s.title} ${s.summary}`.toLowerCase().includes(q)),
  )
})

// Keep the original article numbering even when filtered.
const indexOf = (s) => props.stories.indexOf(s)
</script>

<template>
  <section id="stories" class="section section--layer" aria-labelledby="stories-title">
    <div class="page-width">
      <div class="section-head">
        <h2 id="stories-title" class="heading-05">Discoveries from NASA Ames</h2>
        <p>
          Research, technology and engineering highlights from NASA’s Ames Research Center in
          California’s Silicon Valley.
        </p>
      </div>

      <div class="toolbar">
        <div class="filters" role="group" aria-label="Filter by research area">
          <button
            type="button"
            class="chip"
            :aria-pressed="active === 'all'"
            @click="active = 'all'"
          >
            All <span class="count">{{ counts.all }}</span>
          </button>
          <button
            v-for="c in categories"
            :key="c.id"
            type="button"
            class="chip"
            :aria-pressed="active === c.id"
            @click="active = c.id"
          >
            {{ c.label }} <span class="count">{{ counts[c.id] ?? 0 }}</span>
          </button>
        </div>
        <div class="search">
          <label for="search" class="visually-hidden">Search discoveries</label>
          <input id="search" v-model="query" type="search" placeholder="Search discoveries" autocomplete="off" />
        </div>
      </div>

      <p class="status" role="status" aria-live="polite">
        Showing {{ filtered.length }} of {{ stories.length }} stories
      </p>

      <ul v-if="filtered.length" class="grid">
        <li v-for="s in filtered" :key="s.id">
          <StoryCard :story="s" :index="indexOf(s)" @open="$emit('open', $event)" />
        </li>
      </ul>
      <div v-else class="empty">
        <p class="heading-03">No stories match</p>
        <p>Try a different research area or search term.</p>
        <button type="button" class="btn btn--ghost" @click="((active = 'all'), (query = ''))">Clear filters</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.toolbar {
  display: grid;
  gap: var(--spacing-05);
  margin-bottom: var(--spacing-05);
}
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-03);
}
.chip {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-03);
  min-height: 2rem;
  padding: 0 var(--spacing-04);
  border: 1px solid var(--border-strong);
  border-radius: 1rem;
  background: transparent;
  color: var(--text-primary);
  cursor: pointer;
  transition: background var(--motion);
}
.chip:hover {
  background: var(--layer-hover);
}
.chip[aria-pressed='true'] {
  border-color: #161616;
  background: #161616;
  color: #fff;
}
:global([data-theme='g100']) .chip[aria-pressed='true'] {
  border-color: #f4f4f4;
  background: #f4f4f4;
  color: #161616;
}
.count {
  font-size: 0.75rem;
  opacity: 0.75;
}
.search input {
  width: 100%;
  height: 2.5rem;
  padding: 0 var(--spacing-05);
  border: 0;
  border-bottom: 1px solid var(--border-strong);
  border-radius: 0;
  background: var(--background);
  color: var(--text-primary);
  font: inherit;
  letter-spacing: 0.16px;
}
.search input::placeholder {
  color: var(--text-helper);
}
.search input:focus {
  outline: 2px solid var(--focus);
  outline-offset: -2px;
}
.status {
  margin: 0 0 var(--spacing-05);
  font-size: 0.75rem;
  letter-spacing: 0.32px;
  color: var(--text-helper);
}
.grid {
  display: grid;
  gap: var(--spacing-05);
  margin: 0;
  padding: 0;
  list-style: none;
}
.empty {
  padding: var(--spacing-09) var(--spacing-05);
  background: var(--background);
  border: 1px solid var(--border-subtle);
}
.empty p {
  margin: 0 0 var(--spacing-04);
  color: var(--text-secondary);
}
@media (min-width: 42rem) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (min-width: 66rem) {
  .toolbar {
    grid-template-columns: 1fr 20rem;
    align-items: start;
  }
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
