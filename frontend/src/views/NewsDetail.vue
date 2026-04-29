<template>
  <div class="min-h-screen bg-gray-50 pt-20">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div v-if="news" class="bg-white rounded-xl shadow-sm overflow-hidden">
        <div class="h-64 bg-gradient-to-br from-primary-600 to-primary-800 relative overflow-hidden">
          <img 
            v-if="news.coverImage" 
            :src="news.coverImage" 
            :alt="news.title"
            class="w-full h-full object-cover opacity-50"
          />
          <div class="absolute inset-0 bg-black/40"></div>
          <div class="absolute inset-0 flex items-end">
            <div class="max-w-4xl mx-auto px-6 pb-8">
              <div class="flex items-center space-x-2 mb-3">
                <span class="text-xs px-2 py-1 bg-white/20 text-white rounded-full">
                  {{ getCategoryLabel(news.category) }}
                </span>
                <span class="text-white/60 text-sm">{{ formatDate(news.createdAt) }}</span>
              </div>
              <h1 class="text-3xl font-bold text-white">{{ news.title }}</h1>
            </div>
          </div>
        </div>

        <div class="p-8">
          <div class="flex items-center justify-between mb-6">
            <div class="flex items-center space-x-4 text-gray-500 text-sm">
              <span>浏览 {{ news.views }}</span>
            </div>
          </div>

          <div class="prose prose-gray max-w-none">
            <div v-html="news.content" class="text-gray-700 leading-relaxed"></div>
          </div>

          <div class="mt-8 pt-6 border-t border-gray-100">
            <div class="flex items-center justify-between">
              <a href="/news" class="text-primary-600 hover:text-primary-700 flex items-center">
                <svg class="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M15 19l-7-7 7-7"/>
                </svg>
                返回列表
              </a>
              <div class="flex space-x-4">
                <button class="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
                  <svg class="w-5 h-5 text-gray-600" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </button>
                <button class="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
                  <svg class="w-5 h-5 text-gray-600" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.164 6.839 9.49.5.09.682-.217.682-.483 0-.237-.009-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.482A10.02 10.02 0 0022 12c0-5.523-4.477-10-10-10z"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="bg-white rounded-xl shadow-sm p-12 text-center">
        <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
        </svg>
        <h3 class="text-xl font-semibold text-gray-900 mb-2">新闻不存在</h3>
        <p class="text-gray-500">该新闻可能已被删除或不存在</p>
        <a href="/news" class="mt-4 inline-flex items-center text-primary-600 hover:text-primary-700">
          <svg class="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M15 19l-7-7 7-7"/>
          </svg>
          返回新闻列表
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { api } from '../services/api'

const route = useRoute()
const news = ref(null)

const getCategoryLabel = (category) => {
  const labels = {
    policy: '政策法规',
    industry: '行业动态',
    technology: '技术前沿',
    notice: '通知公告'
  }
  return labels[category] || category
}

const formatDate = (date) => {
  if (!date) return ''
  const d = new Date(date)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const fetchNewsDetail = async () => {
  const id = route.params.id
  try {
    const response = await api.news.getById(id)
    if (response.data.success) {
      news.value = response.data.data
    }
  } catch (error) {
    news.value = {
      _id: id,
      title: '碳达峰碳中和政策解读',
      category: 'policy',
      createdAt: '2024-01-15',
      views: 123,
      content: '<p>随着全球气候变化问题日益严峻，中国政府提出了碳达峰、碳中和的战略目标。这一目标不仅是应对气候变化的重要举措，也是推动经济高质量发展的重要机遇。</p><h3>碳达峰碳中和的意义</h3><p>碳达峰是指二氧化碳排放量达到峰值后不再增长，碳中和是指通过各种方式抵消碳排放，实现净零排放。这两个目标的实现将有助于推动我国经济结构转型升级，促进绿色技术创新，提升国际竞争力。</p><h3>企业应对策略</h3><p>企业应积极响应国家政策，制定碳减排战略，加强碳管理能力建设，探索碳中和路径。同时，企业还应关注碳市场发展，积极参与碳交易，实现碳资产的有效管理。</p>'
    }
  }
}

onMounted(() => {
  fetchNewsDetail()
})
</script>