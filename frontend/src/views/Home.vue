<template>
  <div class="min-h-screen">
    <HeroBanner />
    
    <section id="services" class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <span class="section-subtitle">{{ t.ourServices }}</span>
          <h2 class="section-title">核心业务</h2>
          <p class="text-gray-600 max-w-2xl mx-auto">
            我们提供全方位的碳咨询服务，帮助企业科学制定减碳战略，实现绿色可持续发展
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="(service, index) in services" 
            :key="index"
            class="card group hover:-translate-y-2 cursor-pointer"
          >
            <div class="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-600 transition-colors">
              <div class="w-7 h-7 text-primary-600 group-hover:text-white transition-colors" v-html="service.icon"></div>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ service.title }}</h3>
            <p class="text-gray-600 text-sm leading-relaxed">{{ service.description }}</p>
            <div class="mt-4 flex items-center text-primary-600 font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
              <span>了解详情</span>
              <svg class="w-4 h-4 ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="about" class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span class="section-subtitle">{{ t.aboutUs }}</span>
            <h2 class="section-title">关于我们</h2>
            <p class="text-gray-600 mb-6 leading-relaxed">
              绿色碳咨询是一家专注于碳减排领域的专业咨询服务机构，致力于为企业提供全方位的碳中和解决方案。我们拥有专业的技术团队和丰富的行业经验，帮助客户实现碳达峰、碳中和目标。
            </p>
            <p class="text-gray-600 mb-8 leading-relaxed">
              我们的服务涵盖碳盘查、碳管理、碳交易、绿色金融等多个领域，为企业提供从战略规划到落地实施的全链条服务。
            </p>
            <a href="/about" class="btn-primary inline-flex items-center space-x-2">
              <span>了解更多</span>
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
          
          <div class="grid grid-cols-2 gap-4">
            <div 
              v-for="(stat, index) in stats" 
              :key="index"
              class="bg-white rounded-xl p-6 text-center shadow-sm"
            >
              <div class="text-3xl font-bold text-primary-700 mb-2">{{ stat.value }}</div>
              <div class="text-gray-600 text-sm">{{ stat.label }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="news" class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <span class="section-subtitle">{{ t.latestNews }}</span>
            <h2 class="section-title">最新资讯</h2>
          </div>
          <a href="/news" class="mt-4 md:mt-0 text-primary-600 font-medium hover:text-primary-700 flex items-center">
            <span>{{ t.viewMore }}</span>
            <svg class="w-4 h-4 ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div 
            v-for="news in newsList" 
            :key="news._id"
            class="card cursor-pointer hover:-translate-y-1"
            @click="goToNews(news._id)"
          >
            <div class="h-48 bg-gradient-to-br from-primary-100 to-primary-50 rounded-lg mb-4 overflow-hidden">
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
            <div class="flex items-center space-x-2 mb-2">
              <span class="text-xs px-2 py-1 bg-primary-100 text-primary-700 rounded-full">
                {{ getCategoryLabel(news.category) }}
              </span>
              <span class="text-xs text-gray-400">{{ formatDate(news.createdAt) }}</span>
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">{{ news.title }}</h3>
            <p class="text-gray-600 text-sm line-clamp-2">{{ news.summary }}</p>
          </div>
        </div>
      </div>
    </section>

    <section id="projects" class="py-20 bg-gradient-to-br from-primary-800 to-primary-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <span class="section-subtitle text-accent-400">Projects</span>
          <h2 class="section-title text-white">项目合作</h2>
          <p class="text-gray-300 max-w-2xl mx-auto">
            我们已成功为众多企业提供碳咨询服务，助力实现绿色可持续发展
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div 
            v-for="project in projects" 
            :key="project._id"
            class="bg-white/10 backdrop-blur rounded-xl p-6 text-white hover:bg-white/20 transition-colors cursor-pointer"
            @click="goToProject(project._id)"
          >
            <div class="h-40 bg-white/5 rounded-lg mb-4 overflow-hidden">
              <img 
                v-if="project.coverImage" 
                :src="project.coverImage" 
                :alt="project.title"
                class="w-full h-full object-cover"
              />
              <div v-else class="w-full h-full flex items-center justify-center">
                <svg class="w-12 h-12 text-white/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                  <line x1="12" y1="22.08" x2="12" y2="12"/>
                </svg>
              </div>
            </div>
            <h3 class="text-lg font-semibold mb-2">{{ project.title }}</h3>
            <p class="text-gray-300 text-sm mb-3">{{ project.description }}</p>
            <div class="flex items-center text-sm">
              <svg class="w-4 h-4 mr-1 text-accent-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0116 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span>{{ project.client }}</span>
            </div>
          </div>
        </div>
        
        <div class="text-center mt-8">
          <a href="/projects" class="btn-accent inline-flex items-center space-x-2">
            <span>查看更多项目</span>
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </div>
    </section>

    <section id="contact" class="py-20 bg-white">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl font-bold text-gray-900 mb-4">立即咨询</h2>
        <p class="text-gray-600 mb-8">
          如有任何疑问或合作意向，请随时联系我们，我们将为您提供专业的服务
        </p>
        <a href="/contact" class="btn-primary inline-flex items-center space-x-2">
          <span>{{ t.contactUs }}</span>
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
          </svg>
        </a>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useLanguage } from '../store/language'
import { api } from '../services/api'
import HeroBanner from '../components/HeroBanner.vue'

const { t } = useLanguage()

const services = ref([
  {
    title: '碳咨询服务',
    description: '提供碳盘查、碳足迹核算、碳中和路径规划等全流程咨询服务',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M8 12l2 2 4-4"/></svg>`
  },
  {
    title: '碳管理服务',
    description: '帮助企业建立碳管理体系，实现碳排放的有效监控与管理',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>`
  },
  {
    title: '碳交易服务',
    description: '提供碳配额交易、CCER开发等碳市场相关服务',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 8v4l3 3"/><circle cx="12" cy="12" r="10"/></svg>`
  },
  {
    title: '绿色金融',
    description: '提供绿色债券、ESG评估等绿色金融相关咨询服务',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-6"/></svg>`
  }
])

const stats = ref([
  { value: '500+', label: '服务企业' },
  { value: '11年', label: '行业经验' },
  { value: '120+', label: '专业团队' },
  { value: '4地', label: '分支机构' }
])

const newsList = ref([])
const projects = ref([])

const fetchNews = async () => {
  try {
    const response = await api.news.get({ limit: 3 })
    if (response.data.success) {
      newsList.value = response.data.data.news || []
    }
  } catch (error) {
    newsList.value = [
      { _id: 1, title: '碳达峰碳中和政策解读', summary: '深入解读国家碳达峰碳中和政策，帮助企业把握发展机遇', category: 'policy', createdAt: '2024-01-15' },
      { _id: 2, title: '企业碳管理最佳实践', summary: '分享行业领先企业的碳管理经验与实践案例', category: 'industry', createdAt: '2024-01-10' },
      { _id: 3, title: '碳市场发展趋势分析', summary: '分析碳市场最新动态与未来发展趋势', category: 'technology', createdAt: '2024-01-05' }
    ]
  }
}

const fetchProjects = async () => {
  try {
    const response = await api.projects.get({ limit: 3 })
    if (response.data.success) {
      projects.value = response.data.data.projects || []
    }
  } catch (error) {
    projects.value = [
      { _id: 1, title: '某大型制造企业碳盘查项目', description: '为某大型制造企业完成全面碳盘查，识别减排潜力', client: '某制造业龙头企业' },
      { _id: 2, title: '碳中和路径规划咨询', description: '帮助企业制定科学的碳中和路径规划方案', client: '某科技企业' },
      { _id: 3, title: '碳交易咨询服务', description: '协助企业完成碳配额交易，降低碳排放成本', client: '某能源企业' }
    ]
  }
}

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

const goToNews = (id) => {
  window.location.href = `/news/${id}`
}

const goToProject = (id) => {
  window.location.href = `/projects/${id}`
}

onMounted(() => {
  fetchNews()
  fetchProjects()
})
</script>