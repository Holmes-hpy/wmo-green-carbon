<template>
  <div class="min-h-screen bg-gray-50 pt-20">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div v-if="project" class="bg-white rounded-xl shadow-sm overflow-hidden">
        <div class="h-64 bg-gradient-to-br from-primary-600 to-primary-800 relative overflow-hidden">
          <img 
            v-if="project.coverImage" 
            :src="project.coverImage" 
            :alt="project.title"
            class="w-full h-full object-cover opacity-50"
          />
          <div class="absolute inset-0 bg-black/40"></div>
          <div class="absolute inset-0 flex items-end">
            <div class="max-w-4xl mx-auto px-6 pb-8">
              <div class="flex items-center space-x-2 mb-3">
                <span class="text-xs px-2 py-1 bg-white/20 text-white rounded-full">{{ project.industry }}</span>
              </div>
              <h1 class="text-3xl font-bold text-white">{{ project.title }}</h1>
            </div>
          </div>
        </div>

        <div class="p-8">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div class="bg-gray-50 rounded-xl p-4 text-center">
              <div class="text-primary-600 font-bold text-xl mb-1">{{ project.client }}</div>
              <div class="text-gray-500 text-sm">服务客户</div>
            </div>
            <div class="bg-gray-50 rounded-xl p-4 text-center">
              <div class="text-primary-600 font-bold text-xl mb-1">{{ project.industry }}</div>
              <div class="text-gray-500 text-sm">所属行业</div>
            </div>
            <div class="bg-gray-50 rounded-xl p-4 text-center">
              <div class="text-primary-600 font-bold text-xl mb-1">{{ formatDate(project.createdAt) }}</div>
              <div class="text-gray-500 text-sm">发布日期</div>
            </div>
          </div>

          <div class="prose prose-gray max-w-none mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">项目概述</h2>
            <p class="text-gray-700 leading-relaxed">{{ project.description }}</p>
          </div>

          <div v-if="project.images && project.images.length > 0" class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">项目图片</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div 
                v-for="(img, idx) in project.images" 
                :key="idx"
                class="h-40 bg-gray-100 rounded-lg overflow-hidden"
              >
                <img :src="img" :alt="`项目图片${idx + 1}`" class="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          <div class="flex items-center justify-between pt-6 border-t border-gray-100">
            <a href="/projects" class="text-primary-600 hover:text-primary-700 flex items-center">
              <svg class="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M15 19l-7-7 7-7"/>
              </svg>
              返回项目列表
            </a>
            <a href="/contact" class="btn-primary">
              咨询类似服务
            </a>
          </div>
        </div>
      </div>

      <div v-else class="bg-white rounded-xl shadow-sm p-12 text-center">
        <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
        </svg>
        <h3 class="text-xl font-semibold text-gray-900 mb-2">项目不存在</h3>
        <p class="text-gray-500">该项目可能已被删除或不存在</p>
        <a href="/projects" class="mt-4 inline-flex items-center text-primary-600 hover:text-primary-700">
          <svg class="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M15 19l-7-7 7-7"/>
          </svg>
          返回项目列表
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
const project = ref(null)

const formatDate = (date) => {
  if (!date) return '-'
  const d = new Date(date)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const fetchProjectDetail = async () => {
  const id = route.params.id
  try {
    const response = await api.projects.getById(id)
    if (response.data.success) {
      project.value = response.data.data
    }
  } catch (error) {
    project.value = {
      _id: id,
      title: '某大型制造企业碳盘查项目',
      description: '为某大型制造企业完成全面碳盘查，识别减排潜力，制定碳减排策略。项目涵盖企业所有生产环节的碳排放核算，包括能源消耗、生产工艺、物流运输等多个方面。通过科学的碳核算方法，帮助企业明确碳排放基线，识别主要排放源，并制定针对性的减排措施。项目实施后，企业碳排放强度下降18%，实现了显著的碳减排效果。',
      client: '某制造业龙头企业',
      industry: '制造业',
      createdAt: '2024-01-15'
    }
  }
}

onMounted(() => {
  fetchProjectDetail()
})
</script>