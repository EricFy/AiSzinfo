<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="isOpen"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
        @click.self="close"
      >
        <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="close"></div>

        <div class="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
          <button
            @click="close"
            class="absolute top-4 right-4 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors z-10"
          >
            <span class="text-gray-500">✕</span>
          </button>

          <div v-if="article" class="overflow-y-auto max-h-[90vh]">
            <div v-if="article.image" class="w-full h-64 overflow-hidden">
              <img :src="article.image" :alt="article.title" class="w-full h-full object-cover" />
            </div>

            <div class="p-6">
              <div class="flex items-center gap-3 mb-4">
                <span class="px-3 py-1 bg-gradient-primary text-white text-sm rounded-full">
                  {{ article.grade }}
                </span>
                <span class="text-sm text-gray-400">
                  {{ formatDate(article.publishDate) }}
                </span>
              </div>

              <h2 class="text-2xl font-bold text-gray-800 mb-4">{{ article.title }}</h2>

              <div class="flex items-center gap-2 text-sm text-gray-500 mb-6 pb-4 border-b">
                <span>📢</span>
                <span>{{ article.source }}</span>
                <a
                  v-if="article.sourceUrl"
                  :href="article.sourceUrl"
                  target="_blank"
                  class="text-primary-purple hover:underline ml-2"
                >
                  查看原文 →
                </a>
              </div>

              <div class="prose max-w-none text-gray-600 leading-relaxed mb-6">
                {{ article.content || article.summary }}
              </div>

              <div class="flex items-center gap-3 pt-4 border-t">
                <button
                  @click="saveCard"
                  class="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <span>💾</span>
                  <span class="text-sm">保存</span>
                </button>
                <button
                  @click="shareCard"
                  class="flex items-center gap-2 px-4 py-2 bg-gradient-primary text-white rounded-lg hover:opacity-90 transition-opacity"
                >
                  <span>📤</span>
                  <span class="text-sm">分享</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed } from 'vue'
import { useInfoStore } from '@/stores/infoStore'

const store = useInfoStore()

const isOpen = computed(() => !!store.selectedArticle)
const article = computed(() => store.selectedArticle)

function close() {
  store.closeArticle()
}

function formatDate(dateString) {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

function saveCard() {
  const element = document.querySelector('.prose') || document.querySelector('.relative.bg-white')
  if (element) {
    alert('保存功能开发中...')
  }
}

function shareCard() {
  if (navigator.share) {
    navigator.share({
      title: article.value?.title,
      text: article.value?.summary,
      url: window.location.href
    })
  } else {
    navigator.clipboard.writeText(window.location.href)
    alert('链接已复制到剪贴板！')
  }
}
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .relative,
.modal-leave-to .relative {
  transform: scale(0.95) translateY(20px);
}
</style>
