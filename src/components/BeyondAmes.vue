<script setup>
import { onMounted, ref, watch } from 'vue'
import { formatDate } from '../utils/image'

// Live data from the NASA Image and Video Library (https://images.nasa.gov).
const API = 'https://images-api.nasa.gov/search'
const topics = [
  { id: 'Artemis II', label: 'Artemis II' },
  { id: 'Mars rover', label: 'Mars rovers' },
  { id: 'NISAR', label: 'NISAR' },
  { id: 'Space station', label: 'Space station' },
]

const active = ref(topics[0].id)
const items = ref([])
const state = ref('loading') // loading | ready | error
const cache = new Map()
let request = 0

const clean = (s = '') => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()

async function load(topic) {
  const id = ++request
  state.value = 'loading'
  try {
    if (!cache.has(topic)) {
      const url = `${API}?${new URLSearchParams({
        q: topic,
        media_type: 'image',
        year_start: '2025',
        year_end: '2025',
        page_size: '40',
      })}`
      const res = await fetch(url)
      if (!res.ok) throw new Error(res.status)
      const json = await res.json()
      const seen = new Set()
      const list = json.collection.items
        .map((it) => ({ d: it.data[0], img: it.links?.[0]?.href }))
        .filter(({ d, img }) => img && d.description && !seen.has(d.title) && seen.add(d.title))
        .slice(0, 6)
        .map(({ d, img }) => ({
          id: d.nasa_id,
          title: d.title,
          date: d.date_created,
          description: clean(d.description),
          photographer: d.photographer || d.secondary_creator || '',
          center: d.center || '',
          image: encodeURI(img),
        }))
      cache.set(topic, list)
    }
    if (id !== request) return
    items.value = cache.get(topic)
    state.value = 'ready'
  } catch {
    if (id === request) state.value = 'error'
  }
}

onMounted(() => load(active.value))
watch(active, load)
</script>

<template>
  <section id="beyond" class="section" aria-labelledby="beyond-title">
    <div class="page-width">
      <div class="section-head">
        <h2 id="beyond-title" class="heading-05">Beyond Ames: across NASA in 2025</h2>
        <p>
          Imagery and descriptions from other NASA missions and centers, loaded live from the NASA
          Image and Video Library.
        </p>
      </div>

      <div class="tabs" role="group" aria-label="Choose a topic">
        <button
          v-for="t in topics"
          :key="t.id"
          type="button"
          class="tab"
          :aria-pressed="active === t.id"
          @click="active = t.id"
        >
          {{ t.label }}
        </button>
      </div>

      <div class="region" aria-live="polite" :aria-busy="state === 'loading'">
        <ul v-if="state === 'loading'" class="grid" aria-label="Loading">
          <li v-for="n in 6" :key="n" class="skeleton" />
        </ul>

        <div v-else-if="state === 'error'" class="notice" role="alert">
          <p class="heading-03">Couldn’t load NASA imagery</p>
          <p>The NASA Image Library didn’t respond. Check your connection and try again.</p>
          <button type="button" class="btn" @click="load(active)">Retry</button>
        </div>

        <ul v-else class="grid">
          <li v-for="it in items" :key="it.id">
            <article class="item">
              <a
                class="thumb"
                :href="`https://images.nasa.gov/details/${encodeURIComponent(it.id)}`"
                target="_blank"
                rel="noopener noreferrer"
                tabindex="-1"
                aria-hidden="true"
              >
                <img :src="it.image" alt="" loading="lazy" />
              </a>
              <div class="body">
                <p class="date mono">{{ formatDate(it.date) }}<template v-if="it.center"> · {{ it.center }}</template></p>
                <h3 class="heading-03">
                  <a
                    :href="`https://images.nasa.gov/details/${encodeURIComponent(it.id)}`"
                    target="_blank"
                    rel="noopener noreferrer"
                  >{{ it.title }}</a>
                </h3>
                <p class="desc">{{ it.description }}</p>
                <p v-if="it.photographer" class="credit">Credit: {{ it.photographer }}</p>
              </div>
            </article>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tabs {
  display: flex;
  flex-wrap: wrap;
  margin-bottom: var(--spacing-07);
  border-bottom: 1px solid var(--border-subtle);
}
.tab {
  min-height: 3rem;
  padding: 0 var(--spacing-05);
  border: 0;
  border-bottom: 2px solid transparent;
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
  transition: background var(--motion), color var(--motion);
}
.tab:hover {
  background: var(--layer-hover);
  color: var(--text-primary);
}
.tab[aria-pressed='true'] {
  border-bottom-color: var(--interactive);
  color: var(--text-primary);
}
.grid {
  display: grid;
  gap: var(--spacing-05);
  margin: 0;
  padding: 0;
  list-style: none;
}
.item {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--layer-01);
}
.thumb {
  aspect-ratio: 16 / 10;
  background: var(--layer-hover);
  overflow: hidden;
}
.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.body {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-03);
  padding: var(--spacing-05);
}
.body h3 a {
  color: var(--text-primary);
}
.body h3 a:hover {
  color: var(--link);
}
.date {
  margin: 0;
  font-size: 0.75rem;
  color: var(--text-helper);
}
.desc {
  display: -webkit-box;
  -webkit-line-clamp: 4;
  line-clamp: 4;
  -webkit-box-orient: vertical;
  margin: 0;
  overflow: hidden;
  color: var(--text-secondary);
}
.credit {
  margin: 0;
  font-size: 0.75rem;
  color: var(--text-helper);
}
.skeleton {
  min-height: 24rem;
  background: var(--layer-01);
  animation: pulse 1.6s ease-in-out infinite;
}
@keyframes pulse {
  50% {
    background: var(--layer-hover);
  }
}
.notice {
  padding: var(--spacing-07) var(--spacing-05);
  background: var(--layer-01);
  border-left: 3px solid #da1e28;
}
.notice p {
  margin: 0 0 var(--spacing-04);
  color: var(--text-secondary);
}
@media (min-width: 42rem) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (min-width: 66rem) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
