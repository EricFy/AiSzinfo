<template>
  <div class="waterfall-grid" ref="gridContainer">
    <div
      v-for="(column, colIndex) in columns"
      :key="colIndex"
      class="waterfall-column"
    >
      <div
        v-for="item in column"
        :key="item.id"
        class="waterfall-item"
      >
        <InfoCard :article="item" @click="openDetail(item)" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import InfoCard from './InfoCard.vue'
import { useInfoStore } from '@/stores/infoStore'

const props = defineProps({
  articles: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['open-detail'])

const store = useInfoStore()
const gridContainer = ref(null)
const columnCount = ref(3)

function calculateColumns() {
  if (!gridContainer.value) return
  const width = gridContainer.value.offsetWidth
  if (width < 640) columnCount.value = 1
  else if (width < 1024) columnCount.value = 2
  else columnCount.value = 3
}

const columns = computed(() => {
  const cols = Array.from({ length: columnCount.value }, () => [])
  const heights = Array(columnCount.value).fill(0)

  props.articles.forEach(article => {
    const shortestCol = heights.indexOf(Math.min(...heights))
    cols[shortestCol].push(article)
    heights[shortestCol] += article.height || 300
  })

  return cols
})

function openDetail(article) {
  store.openArticle(article)
  emit('open-detail', article)
}

onMounted(() => {
  calculateColumns()
  window.addEventListener('resize', calculateColumns)
})

onUnmounted(() => {
  window.removeEventListener('resize', calculateColumns)
})
</script>

<style scoped>
.waterfall-grid {
  display: flex;
  gap: 16px;
  width: 100%;
}

.waterfall-column {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.waterfall-item {
  break-inside: avoid;
}
</style>
