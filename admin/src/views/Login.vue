<template>
  <div class="min-h-screen flex">
    <div class="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-700 to-primary-900 items-center justify-center">
      <div class="text-center text-white p-8">
        <div class="w-24 h-24 mx-auto bg-white/20 rounded-2xl flex items-center justify-center mb-6">
          <svg class="w-12 h-12 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
            <path d="M8 12l2 2 4-4"/>
          </svg>
        </div>
        <h1 class="text-3xl font-bold mb-4">绿色碳咨询</h1>
        <p class="text-white/80 mb-8">GREEN CARBON CONSULTING</p>
        <div class="space-y-4 text-left">
          <div class="flex items-center space-x-3">
            <svg class="w-5 h-5 text-accent-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 12l2 2 4-4"/>
            </svg>
            <span>专业碳咨询服务</span>
          </div>
          <div class="flex items-center space-x-3">
            <svg class="w-5 h-5 text-accent-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 12l2 2 4-4"/>
            </svg>
            <span>碳中和路径规划</span>
          </div>
          <div class="flex items-center space-x-3">
            <svg class="w-5 h-5 text-accent-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 12l2 2 4-4"/>
            </svg>
            <span>碳市场交易咨询</span>
          </div>
          <div class="flex items-center space-x-3">
            <svg class="w-5 h-5 text-accent-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 12l2 2 4-4"/>
            </svg>
            <span>绿色金融服务</span>
          </div>
        </div>
      </div>
    </div>

    <div class="w-full lg:w-1/2 flex items-center justify-center p-8">
      <div class="w-full max-w-md">
        <div class="text-center mb-8">
          <div class="w-16 h-16 mx-auto bg-primary-100 rounded-xl flex items-center justify-center mb-4">
            <svg class="w-8 h-8 text-primary-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
              <path d="M8 12l2 2 4-4"/>
            </svg>
          </div>
          <h2 class="text-2xl font-bold text-gray-900">管理后台登录</h2>
          <p class="text-gray-500 mt-2">请输入账号密码登录系统</p>
        </div>

        <form @submit.prevent="handleLogin" class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">用户名</label>
            <input 
              v-model="form.username"
              type="text" 
              placeholder="请输入用户名"
              class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">密码</label>
            <input 
              v-model="form.password"
              type="password" 
              placeholder="请输入密码"
              class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
            />
          </div>

          <div class="flex items-center justify-between">
            <label class="flex items-center">
              <input type="checkbox" v-model="form.rememberMe" class="w-4 h-4 text-primary-600 border-gray-300 rounded" />
              <span class="ml-2 text-sm text-gray-600">记住我</span>
            </label>
            <a href="#" class="text-sm text-primary-600 hover:text-primary-700">忘记密码?</a>
          </div>

          <button 
            type="submit"
            :disabled="isLoading"
            class="w-full bg-primary-700 hover:bg-primary-600 text-white font-medium py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            <svg v-if="isLoading" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
            </svg>
            <span>{{ isLoading ? '登录中...' : '登录' }}</span>
          </button>
        </form>

        <p class="text-center text-gray-500 text-sm mt-6">
          默认账号: admin / 密码: 123456
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { api } from '../services/api'

const form = reactive({
  username: '',
  password: '',
  rememberMe: false
})

const isLoading = ref(false)

const handleLogin = async () => {
  if (!form.username || !form.password) {
    alert('请输入用户名和密码')
    return
  }

  isLoading.value = true

  try {
    const response = await api.auth.login({
      username: form.username,
      password: form.password
    })

    if (response.data.success) {
      localStorage.setItem('token', response.data.data.token)
      localStorage.setItem('user', JSON.stringify(response.data.data.user))
      window.location.href = '/'
    } else {
      alert(response.data.message || '登录失败')
    }
  } catch (error) {
    alert(error.response?.data?.message || '登录失败，请重试')
  } finally {
    isLoading.value = false
  }
}
</script>