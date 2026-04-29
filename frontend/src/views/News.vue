<template>
  <div class="min-h-screen bg-gray-50 pt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="flex flex-col md:flex-row md:items-end md:justify-between mb-8">
        <div>
          <span class="text-primary-600 text-sm font-medium tracking-wider uppercase">News</span>
          <h1 class="text-3xl font-bold text-gray-900 mt-2">新闻资讯</h1>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div class="lg:col-span-1">
          <div class="bg-white rounded-xl shadow-sm p-6 sticky top-24">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">分类筛选</h3>
            <div class="space-y-2">
              <button 
                @click="filterCategory('')"
                class="w-full text-left px-4 py-3 rounded-lg transition-colors"
                :class="selectedCategory === '' ? 'bg-primary-50 text-primary-700' : 'text-gray-600 hover:bg-gray-50'"
              >
                <span class="flex items-center justify-between">
                  <span>全部新闻</span>
                  <span class="text-sm text-gray-400">{{ totalCount }}</span>
                </span>
              </button>
              <button 
                v-for="cat in categories" 
                :key="cat.key"
                @click="filterCategory(cat.key)"
                class="w-full text-left px-4 py-3 rounded-lg transition-colors"
                :class="selectedCategory === cat.key ? 'bg-primary-50 text-primary-700' : 'text-gray-600 hover:bg-gray-50'"
              >
                <span class="flex items-center justify-between">
                  <span>{{ cat.label }}</span>
                  <span class="text-sm text-gray-400">{{ cat.count }}</span>
                </span>
              </button>
            </div>
          </div>
        </div>

        <div class="lg:col-span-3">
          <div class="space-y-6">
            <div 
              v-for="news in newsList" 
              :key="news._id"
              class="bg-white rounded-xl shadow-sm p-6 cursor-pointer hover:shadow-lg transition-shadow"
              @click="goToDetail(news._id)"
            >
              <div class="flex flex-col md:flex-row gap-6">
                <div class="md:w-48 h-32 bg-gradient-to-br from-primary-100 to-primary-50 rounded-lg overflow-hidden flex-shrink-0">
                  <img 
                    v-if="news.coverImage" 
                    :src="news.coverImage" 
                    :alt="news.title"
                    class="w-full h-full object-cover"
                  />
                  <div v-else class="w-full h-full flex items-center justify-center">
                    <svg class="w-12 h-12 text-primary-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <rect x="3" y="3" width="18" height="18" rx="2" stroke-width="1.5"/>
                      <path d="M3 9h18M9 21V9"/>
                    </svg>
                  </div>
                </div>
                <div class="flex-1">
                  <div class="flex items-center space-x-2 mb-2">
                    <span class="text-xs px-2 py-1 bg-primary-100 text-primary-700 rounded-full">
                      {{ getCategoryLabel(news.category) }}
                    </span>
                    <span class="text-xs text-gray-400">{{ formatDate(news.createdAt) }}</span>
                    <span class="text-xs text-gray-400">浏览 {{ news.views }}</span>
                  </div>
                  <h3 class="text-xl font-semibold text-gray-900 mb-2 line-clamp-1">{{ news.title }}</h3>
                  <p class="text-gray-600 line-clamp-2">{{ news.summary }}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-8 flex items-center justify-center space-x-2">
            <button 
              @click="prevPage"
              :disabled="currentPage === 1"
              class="px-4 py-2 rounded-lg border transition-colors"
              :class="currentPage === 1 ? 'border-gray-200 text-gray-400 cursor-not-allowed' : 'border-primary-200 text-primary-600 hover:bg-primary-50'"
            >
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M15 19l-7-7 7-7"/>
              </svg>
            </button>
            <span class="px-4 py-2 text-gray-600">{{ currentPage }} / {{ totalPages }}</span>
            <button 
              @click="nextPage"
              :disabled="currentPage === totalPages"
              class="px-4 py-2 rounded-lg border transition-colors"
              :class="currentPage === totalPages ? 'border-gray-200 text-gray-400 cursor-not-allowed' : 'border-primary-200 text-primary-600 hover:bg-primary-50'"
            >
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M9 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { api } from '../services/api'

const newsList = ref([])
const currentPage = ref(1)
const totalPages = ref(1)
const totalCount = ref(0)
const selectedCategory = ref('')

const categories = ref([
  { key: 'policy', label: '政策法规', count: 0 },
  { key: 'industry', label: '行业动态', count: 0 },
  { key: 'technology', label: '技术前沿', count: 0 },
  { key: 'notice', label: '通知公告', count: 0 }
])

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

const fetchNews = async () => {
  try {
    const params = {
      page: currentPage.value,
      limit: 6,
      category: selectedCategory.value || undefined
    }
    const response = await api.news.get(params)
    if (response.data.success) {
      newsList.value = response.data.data
      totalCount.value = response.data.pagination.total
      totalPages.value = Math.ceil(totalCount.value / 6)
    }
  } catch (error) {
    newsList.value = [
      { _id: 1, title: '碳达峰碳中和政策解读', summary: '深入解读国家碳达峰碳中和政策，帮助企业把握发展机遇', category: 'policy', createdAt: '2024-01-15', views: 123 },
      { _id: 2, title: '企业碳管理最佳实践', summary: '分享行业领先企业的碳管理经验与实践案例', category: 'industry', createdAt: '2024-01-10', views: 98 },
      { _id: 3, title: '碳市场发展趋势分析', summary: '分析碳市场最新动态与未来发展趋势', category: 'technology', createdAt: '2024-01-05', views: 76 },
      { _id: 4, title: 'CCER项目开发指南', summary: '详细介绍CCER项目开发流程与注意事项', category: 'technology', createdAt: '2024-01-03', views: 156 },
      { _id: 5, title: '绿色金融政策利好', summary: '解读最新绿色金融政策，助力企业绿色转型', category: 'policy', createdAt: '2023-12-28', views: 201 },
      { _id: 6, title: '碳核算标准更新', summary: 'ISO 14064标准最新修订内容解读', category: 'technology', createdAt: '2023-12-20', views: 89 }
    ]
    totalCount.value = 6
    totalPages.value = 1
  }
}

const filterCategory = (category) => {
  selectedCategory.value = category
  currentPage.value = 1
  fetchNews()
}

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
    fetchNews()
  }
}

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
    fetchNews()
  }
}

const goToDetail = (id) => {
  window.location.href = `/news/${id}`
}

onMounted(() => {
  fetchNews()
})
</script>