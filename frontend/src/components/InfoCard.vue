<template>
  <article
    class="bg-white rounded-xl overflow-hidden card-shadow card-hover cursor-pointer"
    @click="$emit('click')"
  >
    <div v-if="article.image" class="aspect-video overflow-hidden">
      <img
        :src="article.image"
        :alt="article.title"
        class="w-full h-full object-cover"
        loading="lazy"
      />
    </div>
    <div v-else class="aspect-video bg-gradient-to-br from-primary-blue/10 to-primary-purple/10 flex items-center justify-center">
      <span class="text-4xl">📚</span>
    </div>

    <div class="p-4">
      <div class="flex items-center justify-between mb-2">
        <span class="text-xs font-medium text-primary-purple bg-light-purple px-2 py-1 rounded">
          {{ article.grade }}
        </span>
        <span class="text-xs text-gray-400">
          {{ formatDate(article.publishDate) }}
        </span>
      </div>

      <h3 class="font-semibold text-gray-800 mb-2 line-clamp-2">
        {{ article.title }}
      </h3>

      <p class="text-sm text-gray-500 line-clamp-3 mb-3">
        {{ article.summary }}
      </p>

      <div class="flex items-center justify-between text-xs text-gray-400">
        <span class="flex items-center gap-1">
          <span>📢</span>
          {{ article.source }}
        </span>
        <span>查看详情 →</span>
      </div>
    </div>
  </article>
</template>

<script setup>
defineProps({
  article: {
    type: Object,
    required: true
  }
})

defineEmits(['click'])

function formatDate(dateString) {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN', {
    month: 'short',
    day: 'numeric'
  })
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
