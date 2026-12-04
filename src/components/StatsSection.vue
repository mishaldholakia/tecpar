<script setup>
defineProps({ figures: Array })
const emit = defineEmits(['open'])
</script>

<template>
  <section id="highlights" class="section" aria-labelledby="highlights-title">
    <div class="page-width">
      <div class="section-head">
        <h2 id="highlights-title" class="heading-05">Highlights by the numbers</h2>
        <p>Figures quoted in NASA’s Ames article. Select one to read the story behind it.</p>
      </div>
      <ul class="grid">
        <li v-for="f in figures" :key="f.value">
          <button type="button" class="stat" @click="emit('open', f.storyId)">
            <span class="value">{{ f.value }}</span>
            <span class="label">{{ f.label }}</span>
          </button>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.grid {
  display: grid;
  gap: 1px;
  margin: 0;
  padding: 0;
  list-style: none;
  background: var(--border-subtle);
  border: 1px solid var(--border-subtle);
}
.stat {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--spacing-07);
  width: 100%;
  height: 100%;
  min-height: 12rem;
  padding: var(--spacing-05);
  border: 0;
  border-radius: 0;
  background: var(--background);
  text-align: left;
  cursor: pointer;
  transition: background var(--motion);
}
.stat:hover {
  background: var(--layer-01);
}
.value {
  font-size: clamp(2rem, 3.2vw, 2.625rem);
  font-weight: 300;
  line-height: 1.19;
  color: var(--link);
}
.label {
  max-width: 18rem;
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
