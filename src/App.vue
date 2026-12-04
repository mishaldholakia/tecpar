<script setup>
import { computed, ref } from 'vue'
import data from './data/ames-2025.json'
import { keyFigures } from './data/categories'
import AppHeader from './components/AppHeader.vue'
import HeroSection from './components/HeroSection.vue'
import StatsSection from './components/StatsSection.vue'
import StoriesSection from './components/StoriesSection.vue'
import StoryModal from './components/StoryModal.vue'
import BeyondAmes from './components/BeyondAmes.vue'
import AppFooter from './components/AppFooter.vue'

const stories = data.items
const openId = ref(null)
const openStory = computed(() => stories.find((s) => s.id === openId.value) ?? null)
// Hero uses the Bennu sample image (an actual 2025 Ames discovery).
const heroImage = stories.find((s) => s.id.startsWith('new-discoveries'))?.image
</script>

<template>
  <AppHeader />
  <main id="main">
    <HeroSection :count="stories.length" :image="heroImage" />
    <StatsSection :figures="keyFigures" @open="openId = $event" />
    <StoriesSection :stories="stories" @open="openId = $event" />
    <BeyondAmes />
  </main>
  <AppFooter :source="data.source" :published="data.published" />
  <StoryModal :story="openStory" @close="openId = null" />
</template>
