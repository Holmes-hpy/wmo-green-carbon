<template>
  <div class="flex">
    <Sidebar />
    <div class="flex-1 ml-64">
      <header class="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-xl font-bold text-gray-900">新闻管理</h1>
            <p class="text-gray-500 text-sm">管理网站新闻内容</p>
          </div>
          <button @click="navigate('/news/add')" class="bg-primary-700 hover:bg-primary-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 4v16m8-8H4"/>
            </svg>
            <span>发布新闻</span>
          </button>
        </div>
      </header>

      <main class="p-6">
        <div class="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div class="flex flex-wrap gap-4">
            <div class="flex-1 min-w-[200px]">
              <input 
                v-model="searchForm.title"
                type="text" 
                placeholder="搜索新闻标题..." 
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div class="w-40">
              <select 
                v-model="searchForm.category" 
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">全部分类</option>
                <option value="政策解读">政策解读</option>
                <option value="行业动态">行业动态</option>
                <option value="企业案例">企业案例</option>
                <option value="知识科普">知识科普</option>
              </select>
            </div>
            <div class="w-40">
              <select 
                v-model="searchForm.status" 
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">全部状态</option>
                <option value="published">已发布</option>
                <option value="draft">草稿</option>
              </select>
            </div>
            <button @click="fetchNews" class="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
            </button>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-sm overflow-hidden">
          <table class="w-full">
            <thead>
              <tr class="bg-gray-50 border-b border-gray-200">
                <th class="text-left py-3 px-4 text-sm font-semibold text-gray-600 w-12">序号</th>
                <th class="text-left py-3 px-4 text-sm font-semibold text-gray-600">标题</th>
                <th class="text-left py-3 px-4 text-sm font-semibold text-gray-600 w-28">分类</th>
                <th class="text-left py-3 px-4 text-sm font-semibold text-gray-600 w-24">是否置顶</th>
                <th class="text-left py-3 px-4 text-sm font-semibold text-gray-600 w-24">状态</th>
                <th class="text-left py-3 px-4 text-sm font-semibold text-gray-600 w-36">更新时间</th>
                <th class="text-left py-3 px-4 text-sm font-semibold text-gray-600 w-48">操作</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(news, index) in newsList" :key="news._id" class="border-b border-gray-100 hover:bg-gray-50">
                <td class="py-3 px-4 text-gray-500 text-sm">{{ (currentPage - 1) * pageSize + index + 1 }}</td>
                <td class="py-3 px-4">
                  <div class="flex items-center space-x-2">
                    <span v-if="news.isTop" class="text-xs px-2 py-0.5 bg-red-100 text-red-600 rounded">置顶</span>
                    <span class="font-medium">{{ news.title }}</span>
                  </div>
                </td>
                <td class="py-3 px-4 text-gray-600 text-sm">{{ news.category }}</td>
                <td class="py-3 px-4">
                  <span :class="news.isTop ? 'text-green-600' : 'text-gray-400'">
                    {{ news.isTop ? '是' : '否' }}
                  </span>
                </td>
                <td class="py-3 px-4">
                  <span class="text-xs px-2 py-1 rounded-full" :class="news.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'">
                    {{ news.status === 'published' ? '已发布' : '草稿' }}
                  </span>
                </td>
                <td class="py-3 px-4 text-gray-500 text-sm">{{ formatDate(news.updatedAt) }}</td>
                <td class="py-3 px-4">
                  <div class="flex items-center space-x-2">
                    <button @click="handleToggleTop(news._id)" class="text-sm px-2 py-1 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded">
                      {{ news.isTop ? '取消置顶' : '置顶' }}
                    </button>
                    <button @click="navigate(`/news/edit/${news._id}`)" class="text-sm px-2 py-1 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded">
                      编辑
                    </button>
                    <button @click="handleDelete(news._id)" class="text-sm px-2 py-1 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded">
                      删除
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>

          <div v-if="total > 0" class="p-4 border-t border-gray-100 flex items-center justify-between">
            <p class="text-gray-500 text-sm">共 {{ total }} 条记录</p>
            <el-pagination
              :current-page="currentPage"
              :page-size="pageSize"
              :total="total"
              layout="prev, pager, next"
              @current-change="handlePageChange"
            />
          </div>
          <div v-else class="p-12 text-center text-gray-400">
            暂无数据
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import Sidebar from '../components/Sidebar.vue'
import { api } from '../services/api'

const newsList = ref([])
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)

const searchForm = reactive({
  title: '',
  category: '',
  status: ''
})

const fetchNews = async () => {
  try {
    const response = await api.news.get({
      page: currentPage.value,
      limit: pageSize.value,
      title: searchForm.title,
      category: searchForm.category,
      status: searchForm.status
    })
    if (response.data.success) {
      newsList.value = response.data.data.news
      total.value = response.data.data.total
    }
  } catch (error) {
    console.error('获取新闻列表失败:', error)
  }
}

const handlePageChange = (page) => {
  currentPage.value = page
  fetchNews()
}

const handleToggleTop = async (id) => {
  try {
    const response = await api.news.toggleTop(id)
    if (response.data.success) {
      fetchNews()
    }
  } catch (error) {
    console.error('置顶操作失败:', error)
  }
}

const handleDelete = async (id) => {
  if (!confirm('确定要删除这条新闻吗？')) return
  try {
    const response = await api.news.delete(id)
    if (response.data.success) {
      fetchNews()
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
  fetchNews()
})
</script>