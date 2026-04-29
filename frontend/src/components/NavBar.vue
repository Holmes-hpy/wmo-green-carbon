<template>
  <nav 
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="scrolled ? 'bg-white shadow-lg' : 'bg-transparent'"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 md:h-20">
        <div class="flex items-center space-x-3 cursor-pointer" @click="goHome">
          <div class="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-700 rounded-lg flex items-center justify-center">
            <svg class="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
              <path d="M8 12l2 2 4-4"/>
            </svg>
          </div>
          <span class="text-xl font-bold" :class="scrolled ? 'text-primary-700' : 'text-white'">
            {{ t.greenCarbon }}
          </span>
        </div>

        <div class="hidden md:flex items-center space-x-8">
          <a 
            v-for="item in navItems" 
            :key="item.path"
            :href="item.path"
            class="font-medium transition-colors duration-200 hover:text-primary-600"
            :class="scrolled ? 'text-gray-700' : 'text-white'"
          >
            {{ item.label }}
          </a>
        </div>

        <div class="flex items-center space-x-4">
          <button 
            @click="toggleLang"
            class="px-3 py-1.5 text-sm font-medium rounded-full transition-all duration-200"
            :class="scrolled ? 'bg-primary-50 text-primary-700 hover:bg-primary-100' : 'bg-white/20 text-white hover:bg-white/30'"
          >
            {{ currentLang === 'zh' ? 'EN' : '中文' }}
          </button>

          <button 
            class="md:hidden p-2 rounded-lg transition-colors"
            :class="scrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/20'"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path v-if="!mobileMenuOpen" d="M4 6h16M4 12h16M4 18h16"/>
              <path v-else d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <div 
      v-if="mobileMenuOpen"
      class="md:hidden bg-white border-t border-gray-100 shadow-lg"
    >
      <div class="px-4 py-4 space-y-3">
        <a 
          v-for="item in navItems" 
          :key="item.path"
          :href="item.path"
          class="block px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-700 rounded-lg transition-colors"
          @click="mobileMenuOpen = false"
        >
          {{ item.label }}
        </a>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useLanguage } from '../store/language'

const { currentLang, t, toggleLang } = useLanguage()

const scrolled = ref(false)
const mobileMenuOpen = ref(false)

const navItems = computed(() => [
  { path: '/', label: t.value.home },
  { path: '/about', label: t.value.about },
  { path: '/services', label: t.value.services },
  { path: '/news', label: t.value.news },
  { path: '/projects', label: t.value.projects },
  { path: '/contact', label: t.value.contact }
])

const handleScroll = () => {
  scrolled.value = window.scrollY > 50
}

const goHome = () => {
  window.location.href = '/'
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>