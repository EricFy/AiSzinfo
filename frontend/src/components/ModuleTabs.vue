<template>
  <header class="gradient-bg shadow-lg sticky top-0 z-50">
    <div class="container mx-auto px-6 py-4">
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
            <span class="text-2xl">🎓</span>
          </div>
          <h1 class="text-xl font-bold text-white">苏州本地AI信息流推送</h1>
        </div>

        <nav class="flex space-x-1 bg-white/10 rounded-lg p-1">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="switchModule(tab.id)"
            :class="[
              'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
              currentModule === tab.id
                ? 'bg-white text-primary-purple shadow-md'
                : 'text-white hover:bg-white/20'
            ]"
          >
            {{ tab.name }}
          </button>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useInfoStore } from '@/stores/infoStore'

const store = useInfoStore()

const tabs = [
  { id: 'primary', name: '小升初' },
  { id: 'middle', name: '初升高' }
]

const currentModule = computed(() => store.currentModule)

function switchModule(moduleId) {
  store.setModule(moduleId)
}
</script>
