<template>
  <div class="min-h-screen bg-gray-50 pt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="text-center mb-12">
        <span class="text-primary-600 text-sm font-medium tracking-wider uppercase">Services</span>
        <h1 class="text-3xl font-bold text-gray-900 mt-2 mb-4">服务领域</h1>
        <p class="text-gray-600 max-w-2xl mx-auto">我们提供全方位的碳咨询服务，帮助企业科学制定减碳战略</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div 
          v-for="(service, index) in services" 
          :key="index"
          class="bg-white rounded-xl p-6 text-center cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
          :class="activeService === index ? 'ring-2 ring-primary-600 shadow-lg' : ''"
          @click="selectService(index)"
        >
          <div class="w-16 h-16 mx-auto bg-primary-100 rounded-2xl flex items-center justify-center mb-4">
            <component :is="service.icon" class="w-8 h-8 text-primary-600" />
          </div>
          <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ service.title }}</h3>
          <p class="text-gray-600 text-sm">{{ service.shortDesc }}</p>
        </div>
      </div>

      <div class="bg-white rounded-xl shadow-sm overflow-hidden">
        <transition name="fade" mode="out-in">
          <div :key="activeService">
            <div 
              class="h-48 bg-gradient-to-r from-primary-600 to-primary-800 relative overflow-hidden"
            >
              <div class="absolute inset-0 bg-black/20"></div>
              <div class="absolute inset-0 flex items-center">
                <div class="max-w-7xl mx-auto px-6">
                  <h2 class="text-3xl font-bold text-white">{{ services[activeService].title }}</h2>
                  <p class="text-white/80 mt-2">{{ services[activeService].subtitle }}</p>
                </div>
              </div>
            </div>

            <div class="p-8">
              <div class="prose prose-gray max-w-none mb-8">
                <p class="text-gray-700 leading-relaxed mb-6">
                  {{ services[activeService].description }}
                </p>
              </div>

              <div class="mb-8">
                <h3 class="text-xl font-semibold text-gray-900 mb-4">服务内容</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div 
                    v-for="(item, idx) in services[activeService].features" 
                    :key="idx"
                    class="flex items-start space-x-3"
                  >
                    <div class="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg class="w-4 h-4 text-primary-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M5 12l5 5L20 7"/>
                      </svg>
                    </div>
                    <span class="text-gray-700">{{ item }}</span>
                  </div>
                </div>
              </div>

              <div v-if="services[activeService].process" class="mb-8">
                <h3 class="text-xl font-semibold text-gray-900 mb-4">服务流程</h3>
                <div class="relative">
                  <div class="absolute top-6 left-0 right-0 h-0.5 bg-gray-200"></div>
                  <div class="grid grid-cols-2 md:grid-cols-4 gap-4 relative">
                    <div 
                      v-for="(step, idx) in services[activeService].process" 
                      :key="idx"
                      class="text-center"
                    >
                      <div class="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-3 relative z-10">
                        <span class="text-white font-bold">{{ idx + 1 }}</span>
                      </div>
                      <h4 class="font-medium text-gray-900">{{ step.title }}</h4>
                      <p class="text-gray-600 text-sm mt-1">{{ step.desc }}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <a href="/contact" class="btn-primary inline-flex items-center space-x-2">
                  <span>咨询服务</span>
                  <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </transition>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, markRaw } from 'vue'

const activeService = ref(0)

const services = [
  {
    title: '碳咨询服务',
    subtitle: 'Carbon Consulting',
    shortDesc: '碳盘查、碳足迹核算、碳中和路径规划',
    description: '我们提供专业的碳咨询服务，帮助企业完成全面的碳盘查，识别碳排放源，制定科学的碳中和路径规划。通过系统的碳管理方法，帮助企业实现碳减排目标。',
    features: [
      '企业碳盘查与核算',
      '产品碳足迹评估',
      '碳中和路径规划',
      '碳减排策略制定',
      '碳管理体系建设',
      'ESG信息披露咨询'
    ],
    process: [
      { title: '需求诊断', desc: '了解企业现状与需求' },
      { title: '碳盘查', desc: '全面核算碳排放数据' },
      { title: '路径规划', desc: '制定碳中和路线图' },
      { title: '持续优化', desc: '跟踪评估与优化调整' }
    ],
    icon: markRaw({
      template: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M8 12l2 2 4-4"/></svg>`
    })
  },
  {
    title: '碳管理服务',
    subtitle: 'Carbon Management',
    shortDesc: '碳管理体系建设、碳排放监控',
    description: '帮助企业建立完善的碳管理体系，实现碳排放的有效监控与管理。通过数字化工具，实时跟踪碳排放数据，优化碳管理流程。',
    features: [
      '碳管理体系建设',
      '碳排放实时监控',
      '碳数据管理平台',
      '碳减排项目管理',
      '碳绩效评估',
      '碳管理培训'
    ],
    process: [
      { title: '体系设计', desc: '构建碳管理框架' },
      { title: '平台搭建', desc: '部署碳数据管理系统' },
      { title: '数据接入', desc: '整合各类碳排放数据' },
      { title: '运营优化', desc: '持续优化碳管理流程' }
    ],
    icon: markRaw({
      template: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>`
    })
  },
  {
    title: '碳交易服务',
    subtitle: 'Carbon Trading',
    shortDesc: '碳配额交易、CCER开发与交易',
    description: '提供专业的碳市场交易咨询服务，帮助企业参与碳配额交易，开发CCER项目，实现碳资产的有效管理与增值。',
    features: [
      '碳配额交易咨询',
      'CCER项目开发',
      '碳资产管理',
      '碳市场分析',
      '碳交易策略制定',
      '碳金融产品咨询'
    ],
    process: [
      { title: '市场分析', desc: '评估碳市场行情' },
      { title: '项目开发', desc: '开发CCER等碳资产' },
      { title: '交易执行', desc: '执行碳配额交易' },
      { title: '资产管理', desc: '优化碳资产配置' }
    ],
    icon: markRaw({
      template: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 8v4l3 3"/><circle cx="12" cy="12" r="10"/></svg>`
    })
  },
  {
    title: '绿色金融',
    subtitle: 'Green Finance',
    shortDesc: '绿色债券、ESG评估、绿色信贷',
    description: '提供绿色金融相关咨询服务，帮助企业获得绿色债券认证，完成ESG评估，获取绿色信贷支持，助力企业绿色转型发展。',
    features: [
      '绿色债券咨询',
      'ESG评估认证',
      '绿色信贷咨询',
      '可持续发展报告',
      '绿色基金咨询',
      '气候风险评估'
    ],
    process: [
      { title: '需求评估', desc: '分析企业绿色融资需求' },
      { title: '方案设计', desc: '制定绿色金融方案' },
      { title: '材料准备', desc: '准备申报材料' },
      { title: '申报实施', desc: '协助完成申报流程' }
    ],
    icon: markRaw({
      template: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-6"/></svg>`
    })
  }
]

const selectService = (index) => {
  activeService.value = index
}
</script>