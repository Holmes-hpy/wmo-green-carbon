<template>
  <div class="min-h-screen bg-gray-50 pt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="text-center mb-12">
        <span class="text-primary-600 text-sm font-medium tracking-wider uppercase">Projects</span>
        <h1 class="text-3xl font-bold text-gray-900 mt-2">项目合作</h1>
        <p class="text-gray-600 max-w-2xl mx-auto mt-4">我们已成功为众多企业提供碳咨询服务，助力实现绿色可持续发展</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="project in projects" 
          :key="project._id"
          class="bg-white rounded-xl shadow-sm overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
          @click="goToDetail(project._id)"
        >
          <div class="h-48 bg-gradient-to-br from-primary-100 to-primary-50 overflow-hidden">
            <img 
              v-if="project.coverImage" 
              :src="project.coverImage" 
              :alt="project.title"
              class="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
            <div v-else class="w-full h-full flex items-center justify-center">
              <svg class="w-16 h-16 text-primary-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>
                <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                <line x1="12" y1="22.08" x2="12" y2="12"/>
              </svg>
            </div>
          </div>
          <div class="p-6">
            <div class="flex items-center space-x-2 mb-3">
              <span class="text-xs px-2 py-1 bg-primary-100 text-primary-700 rounded-full">{{ project.industry }}</span>
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ project.title }}</h3>
            <p class="text-gray-600 text-sm mb-4 line-clamp-2">{{ project.description }}</p>
            <div class="flex items-center justify-between">
              <div class="flex items-center text-sm text-gray-500">
                <svg class="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0116 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>{{ project.client }}</span>
              </div>
              <span class="text-primary-600 text-sm font-medium">查看详情</span>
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
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { api } from '../services/api'

const projects = ref([])
const currentPage = ref(1)
const totalPages = ref(1)

const fetchProjects = async () => {
  try {
    const response = await api.projects.get({ page: currentPage.value, limit: 6 })
    if (response.data.success) {
      projects.value = response.data.data
      totalPages.value = Math.ceil(response.data.pagination.total / 6)
    }
  } catch (error) {
    projects.value = [
      { _id: 1, title: '某大型制造企业碳盘查项目', description: '为某大型制造企业完成全面碳盘查，识别减排潜力，制定碳减排策略', client: '某制造业龙头企业', industry: '制造业' },
      { _id: 2, title: '碳中和路径规划咨询', description: '帮助企业制定科学的碳中和路径规划方案，明确减排目标和实施路径', client: '某科技企业', industry: '科技' },
      { _id: 3, title: '碳交易咨询服务', description: '协助企业完成碳配额交易，降低碳排放成本，优化碳资产配置', client: '某能源企业', industry: '能源' },
      { _id: 4, title: 'CCER项目开发', description: '开发林业碳汇CCER项目，实现碳减排量的量化与交易', client: '某林业集团', industry: '林业' },
      { _id: 5, title: 'ESG信息披露咨询', description: '指导企业完成ESG信息披露，提升可持续发展透明度', client: '某上市公司', industry: '金融' },
      { _id: 6, title: '绿色债券认证咨询', description: '协助企业获得绿色债券认证，降低融资成本', client: '某建筑企业', industry: '建筑' }
    ]
    totalPages.value = 1
  }
}

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
    fetchProjects()
  }
}

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
    fetchProjects()
  }
}

const goToDetail = (id) => {
  window.location.href = `/projects/${id}`
}

onMounted(() => {
  fetchProjects()
})
</script>