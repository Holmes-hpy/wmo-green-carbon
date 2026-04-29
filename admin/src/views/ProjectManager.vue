<template>
  <div class="flex">
    <Sidebar />
    <div class="flex-1 ml-64">
      <header class="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-xl font-bold text-gray-900">项目管理</h1>
            <p class="text-gray-500 text-sm">管理网站项目合作内容</p>
          </div>
          <button @click="navigate('/projects/add')" class="bg-primary-700 hover:bg-primary-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 4v16m8-8H4"/>
            </svg>
            <span>发布项目</span>
          </button>
        </div>
      </header>

      <main class="p-6">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div 
            v-for="project in projectList" 
            :key="project._id" 
            class="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200"
          >
            <div class="relative h-40">
              <img :src="project.cover || '/images/default-project.jpg'" class="w-full h-full object-cover" />
              <div class="absolute top-3 right-3">
                <span class="text-xs px-2 py-1 rounded-full" :class="project.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'">
                  {{ project.status === 'published' ? '已发布' : '草稿' }}
                </span>
              </div>
            </div>
            <div class="p-4">
              <h3 class="font-semibold text-gray-900 mb-2">{{ project.title }}</h3>
              <p class="text-gray-500 text-sm mb-3 line-clamp-2">{{ project.excerpt }}</p>
              <div class="flex items-center justify-between">
                <span class="text-xs text-gray-400">{{ formatDate(project.createdAt) }}</span>
                <div class="flex items-center space-x-2">
                  <button @click="navigate(`/projects/edit/${project._id}`)" class="text-sm text-gray-600 hover:text-primary-600">
                    编辑
                  </button>
                  <button @click="handleDelete(project._id)" class="text-sm text-gray-600 hover:text-red-600">
                    删除
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div v-if="projectList.length === 0" class="bg-white rounded-xl shadow-sm p-12 text-center">
          <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
          </svg>
          <p class="text-gray-400">暂无项目，请添加</p>
        </div>

        <div v-if="total > pageSize" class="mt-6 flex items-center justify-center">
          <el-pagination
            :current-page="currentPage"
            :page-size="pageSize"
            :total="total"
            layout="prev, pager, next"
            @current-change="handlePageChange"
          />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Sidebar from '../components/Sidebar.vue'
import { api } from '../services/api'

const projectList = ref([])
const currentPage = ref(1)
const pageSize = ref(9)
const total = ref(0)

const fetchProjects = async () => {
  try {
    const response = await api.projects.get({
      page: currentPage.value,
      limit: pageSize.value
    })
    if (response.data.success) {
      projectList.value = response.data.data.projects
      total.value = response.data.data.total
    }
  } catch (error) {
    console.error('获取项目列表失败:', error)
  }
}

const handlePageChange = (page) => {
  currentPage.value = page
  fetchProjects()
}

const handleDelete = async (id) => {
  if (!confirm('确定要删除这个项目吗？')) return
  try {
    const response = await api.projects.delete(id)
    if (response.data.success) {
      fetchProjects()
    }
  } catch (error) {
    console.error('删除失败:', error)
  }
}

const navigate = (path) => {
  window.location.href = path
}

const formatDate = (date) => {
  if (!date) return ''
  return new Date(date).toLocaleDateString('zh-CN')
}

onMounted(() => {
  fetchProjects()
})
</script>