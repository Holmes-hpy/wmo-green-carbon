<template>
  <div class="min-h-screen bg-gray-50 pt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div class="lg:col-span-1">
          <div class="bg-white rounded-xl shadow-sm p-6 sticky top-24">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">快速导航</h3>
            <nav class="space-y-2">
              <a 
                v-for="item in navItems" 
                :key="item.path"
                :href="item.path"
                class="block px-4 py-3 rounded-lg transition-colors"
                :class="currentNav === item.key ? 'bg-primary-50 text-primary-700' : 'text-gray-600 hover:bg-gray-50'"
              >
                {{ item.label }}
              </a>
            </nav>
          </div>
        </div>

        <div class="lg:col-span-3">
          <div class="bg-white rounded-xl shadow-sm p-8">
            <div class="mb-8">
              <h1 class="text-3xl font-bold text-gray-900 mb-2">关于我们</h1>
              <p class="text-gray-600">了解绿色碳咨询的发展历程与核心优势</p>
            </div>

            <div class="prose prose-gray max-w-none mb-8">
              <p class="text-gray-700 leading-relaxed mb-6">
                绿色碳咨询是一家专注于碳减排领域的专业咨询服务机构，成立于2013年，总部位于北京。我们致力于为企业提供全方位的碳中和解决方案，帮助客户实现碳达峰、碳中和目标。
              </p>
              <p class="text-gray-700 leading-relaxed mb-6">
                凭借专业的技术团队和丰富的行业经验，我们已成功为500多家企业提供碳咨询服务，涵盖能源、制造、建筑、交通等多个行业领域。
              </p>
              <div class="bg-primary-50 rounded-xl p-6 mb-6">
                <p class="text-primary-800 font-medium text-lg italic">
                  "引领绿色低碳可持续发展未来，携手合作伙伴共同实现双碳目标"
                </p>
              </div>
            </div>

            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div 
                v-for="stat in stats" 
                :key="stat.label"
                class="bg-gray-50 rounded-xl p-6 text-center"
              >
                <div class="text-3xl font-bold text-primary-700 mb-2">{{ stat.value }}</div>
                <div class="text-gray-600 text-sm">{{ stat.label }}</div>
              </div>
            </div>

            <div class="mb-8">
              <h2 class="text-2xl font-semibold text-gray-900 mb-4">核心优势</h2>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div 
                  v-for="(advantage, index) in advantages" 
                  :key="index"
                  class="flex space-x-4"
                >
                  <div class="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <component :is="advantage.icon" class="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 class="font-semibold text-gray-900 mb-1">{{ advantage.title }}</h3>
                    <p class="text-gray-600 text-sm">{{ advantage.description }}</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 class="text-2xl font-semibold text-gray-900 mb-6">发展历程</h2>
              <div class="relative">
                <div class="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200"></div>
                <div class="space-y-8">
                  <div 
                    v-for="(milestone, index) in milestones" 
                    :key="index"
                    class="relative"
                    :class="index % 2 === 0 ? 'md:text-right' : 'md:ml-auto'"
                  >
                    <div class="flex items-center" :class="index % 2 === 0 ? 'md:flex-row-reverse' : ''">
                      <div 
                        class="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0"
                        :class="index % 2 === 0 ? 'md:mr-4' : 'md:ml-4'"
                      >
                        <svg class="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <circle cx="12" cy="12" r="10"/>
                        </svg>
                      </div>
                      <div 
                        class="bg-gray-50 rounded-xl p-4 max-w-sm"
                        :class="index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'"
                      >
                        <div class="text-primary-700 font-bold mb-1">{{ milestone.year }}</div>
                        <div class="text-gray-900 font-medium">{{ milestone.title }}</div>
                        <div class="text-gray-600 text-sm">{{ milestone.description }}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, markRaw, onMounted } from 'vue'

const currentNav = ref('company')

const navItems = [
  { key: 'company', label: '公司简介', path: '#company' },
  { key: 'team', label: '团队介绍', path: '#team' },
  { key: 'honors', label: '资质荣誉', path: '#honors' },
  { key: 'contact', label: '联系我们', path: '#contact' }
]

const stats = [
  { value: '500+', label: '服务企业' },
  { value: '11年', label: '行业经验' },
  { value: '120+', label: '专业团队' },
  { value: '4地', label: '分支机构' }
]

const advantages = [
  {
    title: '专业团队',
    description: '拥有120+专业咨询顾问，涵盖碳核算、碳交易、绿色金融等多个领域',
    icon: markRaw({
      template: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>`
    })
  },
  {
    title: '技术驱动',
    description: '自主研发碳管理系统，提供数据驱动的碳减排解决方案',
    icon: markRaw({
      template: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-6"/></svg>`
    })
  },
  {
    title: '全球视野',
    description: '紧跟国际碳市场发展趋势，提供国际化的碳管理咨询服务',
    icon: markRaw({
      template: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-6"/></svg>`
    })
  },
  {
    title: '全链条服务',
    description: '从碳盘查到碳中和，提供一站式全链条咨询服务',
    icon: markRaw({
      template: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M8 12l2 2 4-4"/></svg>`
    })
  }
]

const milestones = [
  { year: '2013', title: '公司成立', description: '在北京成立，专注碳咨询服务' },
  { year: '2015', title: '业务扩展', description: '服务企业突破100家' },
  { year: '2018', title: '资质认证', description: '获得国家碳核查资质' },
  { year: '2020', title: '双碳目标', description: '响应国家双碳战略，业务全面升级' },
  { year: '2023', title: '行业领先', description: '服务企业突破500家，成为行业领军企业' },
  { year: '2024', title: '持续发展', description: '拓展绿色金融服务，构建完整服务体系' }
]

onMounted(() => {
  const hash = window.location.hash
  if (hash) {
    currentNav.value = hash.substring(1)
  }
})
</script>