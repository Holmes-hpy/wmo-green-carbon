<template>
  <section class="relative h-screen min-h-[500px] overflow-hidden">
    <div class="absolute inset-0">
      <transition-group name="fade" tag="div" class="absolute inset-0">
        <div
          v-for="(banner, index) in banners"
          :key="banner._id || index"
          v-show="currentIndex === index"
          class="absolute inset-0"
        >
          <div 
            class="w-full h-full bg-cover bg-center"
            :style="{ backgroundImage: `url(${banner.image || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80'})` }"
          ></div>
          <div class="absolute inset-0 bg-gradient-to-r from-primary-900/90 via-primary-800/70 to-transparent"></div>
        </div>
      </transition-group>
    </div>

    <div class="relative z-10 h-full flex items-center">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div class="max-w-2xl">
          <transition-group name="slide-up">
            <div v-for="(banner, index) in banners" :key="banner._id || index" v-show="currentIndex === index">
              <div class="flex items-center space-x-2 mb-4">
                <span class="w-2 h-2 bg-accent-500 rounded-full"></span>
                <span class="text-accent-400 text-sm font-medium">{{ t.professional }}</span>
              </div>
              <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                {{ banner.title || t.leading }}
              </h1>
              <p class="text-lg text-white/80 mb-8 leading-relaxed">
                {{ banner.subtitle || t.description }}
              </p>
              <div class="flex flex-wrap gap-4">
                <a href="#services" class="btn-primary inline-flex items-center space-x-2">
                  <span>{{ t.learnMore }}</span>
                  <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </a>
                <a href="#contact" class="btn-outline">
                  {{ t.contactUs }}
                </a>
              </div>
            </div>
          </transition-group>
        </div>
      </div>
    </div>

    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex space-x-3">
      <button
        v-for="(_, index) in banners"
        :key="index"
        @click="goToSlide(index)"
        class="w-3 h-3 rounded-full transition-all duration-300"
        :class="currentIndex === index ? 'bg-white w-8' : 'bg-white/50 hover:bg-white/80'"
      ></button>
    </div>

    <div class="absolute bottom-8 right-8 z-10 text-white/60 text-sm">
      {{ currentIndex + 1 }} / {{ banners.length }}
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useLanguage } from '../store/language'
import { api } from '../services/api'

const { t } = useLanguage()

const banners = ref([
  { title: '引领绿色低碳可持续发展未来', subtitle: '专注于碳咨询、碳管理、碳交易及绿色金融领域' },
  { title: '专业碳咨询服务助力企业转型', subtitle: '为企业提供全方位的碳中和解决方案' },
  { title: '共建美丽中国绿色发展之路', subtitle: '携手合作伙伴实现双碳目标' }
])

const currentIndex = ref(0)
let timer = null

const goToSlide = (index) => {
  currentIndex.value = index
}

const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % banners.value.length
}

const fetchBanners = async () => {
  try {
    const response = await api.banners.get()
    if (response.data.success && response.data.data.length > 0) {
      banners.value = response.data.data
    }
  } catch (error) {
    console.error('Failed to fetch banners:', error)
  }
}

onMounted(() => {
  fetchBanners()
  timer = setInterval(nextSlide, 5000)
})

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
  }
})
</script>