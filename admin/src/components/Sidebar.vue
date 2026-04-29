<template>
  <aside class="w-64 bg-gray-900 min-h-screen fixed left-0 top-0">
    <div class="p-6 border-b border-gray-800">
      <div class="flex items-center space-x-3">
        <div class="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
          <svg class="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
            <path d="M8 12l2 2 4-4"/>
          </svg>
        </div>
        <div>
          <h1 class="text-white font-bold text-lg">绿色碳咨询</h1>
          <p class="text-gray-400 text-xs">管理后台</p>
        </div>
      </div>
    </div>

    <nav class="p-4">
      <el-menu default-active="Dashboard" mode="vertical" class="bg-transparent text-gray-300">
        <el-menu-item index="Dashboard" @click="navigate('/')">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
          </svg>
          <span>仪表盘</span>
        </el-menu-item>

        <el-sub-menu index="News">
          <template #title>
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="18" height="18" rx="2" stroke-width="1.5"/>
              <path d="M3 9h18M9 21V9"/>
            </svg>
            <span>新闻管理</span>
          </template>
          <el-menu-item index="NewsList" @click="navigate('/news')">新闻列表</el-menu-item>
          <el-menu-item index="AddNews" @click="navigate('/news/add')">发布新闻</el-menu-item>
        </el-sub-menu>

        <el-menu-item index="Banners" @click="navigate('/banners')">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>
            <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
            <line x1="12" y1="22.08" x2="12" y2="12"/>
          </svg>
          <span>Banner管理</span>
        </el-menu-item>

        <el-sub-menu index="Projects">
          <template #title>
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
            </svg>
            <span>项目管理</span>
          </template>
          <el-menu-item index="ProjectList" @click="navigate('/projects')">项目列表</el-menu-item>
          <el-menu-item index="AddProject" @click="navigate('/projects/add')">发布项目</el-menu-item>
        </el-sub-menu>

        <el-menu-item index="Sections" @click="navigate('/sections')">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 6h16M4 12h16M4 18h7"/>
          </svg>
          <span>内容板块</span>
        </el-menu-item>
      </el-menu>
    </nav>
  </aside>
</template>

<script setup>
const navigate = (path) => {
  window.location.href = path
}
</script>