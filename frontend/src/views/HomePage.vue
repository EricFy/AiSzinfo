<template>
  <div class="min-h-screen bg-gradient-to-br from-light-blue to-light-purple">
    <ModuleTabs />

    <main class="container mx-auto px-6 py-8">
      <div class="flex gap-6">
        <GradeFilter />

        <section class="flex-1">
          <div class="mb-6 flex items-center justify-between">
            <h2 class="text-xl font-semibold text-gray-800">
              {{ moduleTitle }}
              <span v-if="currentGrade" class="text-primary-purple">- {{ currentGrade }}</span>
            </h2>
            <span class="text-sm text-gray-500">
              共 {{ filteredArticles.length }} 条信息
            </span>
          </div>

          <div v-if="isLoading" class="flex items-center justify-center py-20">
            <div class="w-10 h-10 border-4 border-primary-purple border-t-transparent rounded-full animate-spin"></div>
          </div>

          <WaterfallGrid
            v-else-if="filteredArticles.length > 0"
            :articles="filteredArticles"
          />

          <div v-else class="text-center py-20">
            <div class="text-6xl mb-4">📭</div>
            <p class="text-gray-500">暂无相关信息</p>
            <p class="text-sm text-gray-400 mt-2">请选择其他年级查看</p>
          </div>
        </section>
      </div>
    </main>

    <DetailModal />
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import ModuleTabs from '@/components/ModuleTabs.vue'
import GradeFilter from '@/components/GradeFilter.vue'
import WaterfallGrid from '@/components/WaterfallGrid.vue'
import DetailModal from '@/components/DetailModal.vue'
import { useInfoStore } from '@/stores/infoStore'

const store = useInfoStore()

const moduleTitle = computed(() => {
  return store.currentModule === 'primary' ? '小升初信息流' : '初升高信息流'
})

const currentGrade = computed(() => store.currentGrade)
const filteredArticles = computed(() => store.filteredArticles)
const isLoading = computed(() => store.isLoading)

onMounted(() => {
  store.fetchArticles()
})
</script>
