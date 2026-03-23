<template>
  <aside class="w-64 bg-white rounded-xl shadow-md p-4 sticky top-24">
    <h3 class="text-lg font-semibold text-gray-800 mb-4">年级筛选</h3>

    <div v-for="category in categories" :key="category.id" class="mb-6">
      <h4 class="text-sm font-medium text-primary-purple mb-2">{{ category.name }}</h4>
      <div class="space-y-1">
        <button
          v-for="grade in category.grades"
          :key="grade"
          @click="selectGrade(grade)"
          :class="[
            'w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200',
            currentGrade === grade
              ? 'bg-gradient-primary text-white shadow-md'
              : 'text-gray-600 hover:bg-light-purple'
          ]"
        >
          {{ grade }}
        </button>
      </div>
    </div>

    <button
      v-if="currentGrade"
      @click="clearGrade"
      class="w-full mt-4 py-2 text-sm text-gray-500 hover:text-primary-purple transition-colors"
    >
      清除筛选
    </button>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useInfoStore } from '@/stores/infoStore'

const store = useInfoStore()

const categories = computed(() => store.categories)
const currentGrade = computed(() => store.currentGrade)

function selectGrade(grade) {
  if (currentGrade.value === grade) {
    store.setGrade('')
  } else {
    store.setGrade(grade)
  }
}

function clearGrade() {
  store.setGrade('')
}
</script>
