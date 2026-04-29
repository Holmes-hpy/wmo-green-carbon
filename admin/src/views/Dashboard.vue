<template>
  <div class="flex">
    <Sidebar />
    <div class="flex-1 ml-64">
      <header class="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-xl font-bold text-gray-900">仪表盘</h1>
            <p class="text-gray-500 text-sm">欢迎回来，管理员</p>
          </div>
          <div class="flex items-center space-x-4">
            <div class="flex items-center space-x-2">
              <svg class="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              <input type="text" placeholder="搜索..." class="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
            </div>
            <button @click="handleLogout" class="px-4 py-2 text-sm text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main class="p-6">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div class="bg-white rounded-xl shadow-sm p-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-500 text-sm">新闻总数</p>
                <p class="text-3xl font-bold text-primary-700 mt-1">{{ stats.news }}</p>
              </div>
              <div class="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                <svg class="w-6 h-6 text-primary-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" stroke-width="1.5"/>
                  <path d="M3 9h18M9 21V9"/>
                </svg>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl shadow-sm p-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-500 text-sm">Banner轮播图</p>
                <p class="text-3xl font-bold text-primary-700 mt-1">{{ stats.banners }}</p>
              </div>
              <div class="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <svg class="w-6 h-6 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                  <line x1="12" y1="22.08" x2="12" y2="12"/>
                </svg>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl shadow-sm p-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-500 text-sm">项目合作</p>
                <p class="text-3xl font-bold text-primary-700 mt-1">{{ stats.projects }}</p>
              </div>
              <div class="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <svg class="w-6 h-6 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
                </svg>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl shadow-sm p-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-500 text-sm">管理员</p>
                <p class="text-3xl font-bold text-primary-700 mt-1">{{ stats.users }}</p>
              </div>
              <div class="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <svg class="w-6 h-6 text-purple-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div class="bg-white rounded-xl shadow-sm p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">最近操作</h3>
            <div class="space-y-4">
              <div v-for="(item, index) in recentActions" :key="index" class="flex items-center space-x-3">
                <div class="w-2 h-2 rounded-full" :class="item.color"></div>
                <div class="flex-1">
                  <p class="text-gray-900">{{ item.action }}</p>
                  <p class="text-gray-400 text-sm">{{ item.time }}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl shadow-sm p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">快捷入口</h3>
            <div class="grid grid-cols-2 gap-4">
              <button 
                v-for="(item, index) in quickActions" 
                :key="index"
                @click="navigate(item.path)"
                class="flex flex-col items-center p-4 bg-gray-50 hover:bg-primary-50 rounded-xl transition-colors"
              >
                <div class="w-12 h-12 rounded-xl flex items-center justify-center mb-2" :class="item.bgClass">
                  <svg class="w-6 h-6" :class="item.iconClass" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path :d="item.iconPath"/>
                  </svg>
                </div>
                <span class="text-sm font-medium text-gray-700">{{ item.label }}</span>
              </button>
            </div>
          </div>
        </div>

        <div class="mt-6 bg-white rounded-xl shadow-sm p-6">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">最新内容</h3>
          <table class="w-full">
            <thead>
              <tr class="border-b border-gray-200">
                <th class="text-left py-3 px-4 text-sm font-semibold text-gray-500">标题</th>
                <th class="text-left py-3 px-4 text-sm font-semibold text-gray-500">类型</th>
                <th class="text-left py-3 px-4 text-sm font-semibold text-gray-500">状态</th>
                <th class="text-left py-3 px-4 text-sm font-semibold text-gray-500">更新时间</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in latestContent" :key="index" class="border-b border-gray-100 hover:bg-gray-50">
                <td class="py-3 px-4">
                  <a :href="item.url" class="text-primary-600 hover:text-primary-700">{{ item.title }}</a>
                </td>
                <td class="py-3 px-4">
                  <span class="text-xs px-2 py-1 rounded-full" :class="item.typeClass">{{ item.type }}</span>
                </td>
                <td class="py-3 px-4">
                  <span class="text-xs px-2 py-1 rounded-full" :class="item.statusClass">{{ item.status }}</span>
                </td>
                <td class="py-3 px-4 text-gray-500 text-sm">{{ item.time }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Sidebar from '../components/Sidebar.vue'
import { api } from '../services/api'

const stats = ref({
  news: 0,
  banners: 0,
  projects: 0,
  users: 0
})

const recentActions = [
  { action: '发布了新闻「碳达峰碳中和政策解读」', time: '5分钟前', color: 'bg-green-500' },
  { action: '更新了Banner轮播图', time: '30分钟前', color: 'bg-blue-500' },
  { action: '发布了项目「某科技企业碳中和项目」', time: '1小时前', color: 'bg-green-500' },
  { action: '编辑了新闻「企业碳管理最佳实践」', time: '2小时前', color: 'bg-yellow-500' },
  { action: '删除了过期的Banner', time: '3小时前', color: 'bg-red-500' }
]

const quickActions = [
  { label: '发布新闻', path: '/news/add', iconPath: 'M12 4v16m8-8H4', bgClass: 'bg-primary-100', iconClass: 'text-primary-600' },
  { label: '添加Banner', path: '/banners', bgClass: 'bg-blue-100', iconClass: 'text-blue-600' },
  { label: '发布项目', path: '/projects/add', bgClass: 'bg-green-100', iconClass: 'text-green-600' },
  { label: '内容板块', path: '/sections', bgClass: 'bg-purple-100', iconClass: 'text-purple-600' }
]

const latestContent = [
  { title: '碳达峰碳中和政策解读', type: '新闻', typeClass: 'bg-blue-100 text-blue-700', status: '已上线', statusClass: 'bg-green-100 text-green-700', time: '2024-01-15', url: '/news/edit/1' },
  { title: '企业碳管理最佳实践', type: '新闻', typeClass: 'bg-blue-100 text-blue-700', status: '已上线', statusClass: 'bg-green-100 text-green-700', time: '2024-01-10', url: '/news/edit/2' },
  { title: '首页轮播图1', type: 'Banner', typeClass: 'bg-purple-100 text-purple-700', status: '已上线', statusClass: 'bg-green-100 text-green-700', time: '2024-01-08', url: '/banners' },
  { title: '某大型制造企业碳盘查项目', type: '项目', typeClass: 'bg-green-100 text-green-700', status: '已上线', statusClass: 'bg-green-100 text-green-700', time: '2024-01-05', url: '/projects/edit/1' },
  { title: 'CCER项目开发指南', type: '新闻', typeClass: 'bg-blue-100 text-blue-700', status: '草稿', statusClass: 'bg-yellow-100 text-yellow-700', time: '2024-01-03', url: '/news/edit/3' }
]

const fetchStats = async () => {
  try {
    const response = await api.statistics()
    if (response.data.success) {
      stats.value = response.data.data
    }
  } catch (error) {
    stats.value = { news: 128, banners: 6, projects: 35, users: 3 }
  }
}

const navigate = (path) => {
  window.location.href = path
}

const handleLogout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  window.location.href = '/login'
}

onMounted(() => {
  fetchStats()
})
</script>