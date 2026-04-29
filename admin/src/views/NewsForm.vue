<template>
  <div class="flex">
    <Sidebar />
    <div class="flex-1 ml-64">
      <header class="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-xl font-bold text-gray-900">{{ isEdit ? '编辑新闻' : '发布新闻' }}</h1>
            <p class="text-gray-500 text-sm">{{ isEdit ? '修改新闻内容' : '创建新的新闻文章' }}</p>
          </div>
          <div class="flex items-center space-x-3">
            <button @click="navigate('/news')" class="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg">
              取消
            </button>
            <button @click="handleSave('draft')" class="px-4 py-2 border border-gray-300 hover:bg-gray-50 rounded-lg">
              保存草稿
            </button>
            <button @click="handleSave('published')" class="px-4 py-2 bg-primary-700 hover:bg-primary-600 text-white rounded-lg">
              发布
            </button>
          </div>
        </div>
      </header>

      <main class="p-6">
        <div class="bg-white rounded-xl shadow-sm p-6">
          <el-form :model="form" label-width="120px" class="space-y-6">
            <el-form-item label="新闻标题">
              <el-input v-model="form.title" placeholder="请输入新闻标题" class="w-full" />
            </el-form-item>

            <el-form-item label="中文标题">
              <el-input v-model="form.titleCn" placeholder="请输入中文标题" class="w-full" />
            </el-form-item>

            <el-form-item label="新闻分类">
              <el-select v-model="form.category" placeholder="请选择分类" class="w-full">
                <el-option label="政策解读" value="政策解读" />
                <el-option label="行业动态" value="行业动态" />
                <el-option label="企业案例" value="企业案例" />
                <el-option label="知识科普" value="知识科普" />
              </el-select>
            </el-form-item>

            <el-form-item label="封面图片">
              <div class="flex items-center space-x-4">
                <div v-if="form.cover" class="w-24 h-24 rounded-lg overflow-hidden bg-gray-100">
                  <img :src="form.cover" class="w-full h-full object-cover" />
                </div>
                <div v-else class="w-24 h-24 rounded-lg bg-gray-100 flex items-center justify-center">
                  <svg class="w-8 h-8 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                    <polyline points="17 8 12 3 7 8"/>
                    <line x1="12" y1="3" x2="12" y2="15"/>
                  </svg>
                </div>
                <input 
                  type="file" 
                  accept="image/*" 
                  @change="handleCoverUpload" 
                  class="flex-1 px-4 py-2 border border-gray-300 rounded-lg cursor-pointer"
                />
              </div>
            </el-form-item>

            <el-form-item label="新闻摘要">
              <el-textarea v-model="form.excerpt" placeholder="请输入新闻摘要" :rows="3" class="w-full" />
            </el-form-item>

            <el-form-item label="中文摘要">
              <el-textarea v-model="form.excerptCn" placeholder="请输入中文摘要" :rows="3" class="w-full" />
            </el-form-item>

            <el-form-item label="新闻内容">
              <el-textarea v-model="form.content" placeholder="请输入新闻内容" :rows="12" class="w-full" />
            </el-form-item>

            <el-form-item label="中文内容">
              <el-textarea v-model="form.contentCn" placeholder="请输入中文内容" :rows="12" class="w-full" />
            </el-form-item>

            <el-form-item label="是否置顶">
              <el-switch v-model="form.isTop" />
            </el-form-item>

            <el-form-item>
              <div class="flex items-center justify-end space-x-3">
                <button @click="navigate('/news')" class="px-6 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg">
                  取消
                </button>
                <button @click="handleSave('draft')" class="px-6 py-2 border border-gray-300 hover:bg-gray-50 rounded-lg">
                  保存草稿
                </button>
                <button @click="handleSave('published')" class="px-6 py-2 bg-primary-700 hover:bg-primary-600 text-white rounded-lg">
                  发布
                </button>
              </div>
            </el-form-item>
          </el-form>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import Sidebar from '../components/Sidebar.vue'
import { api } from '../services/api'

const isEdit = ref(false)
const newsId = ref('')

const form = reactive({
  title: '',
  titleCn: '',
  category: '',
  cover: '',
  excerpt: '',
  excerptCn: '',
  content: '',
  contentCn: '',
  isTop: false,
  status: 'draft'
})

const handleCoverUpload = async (event) => {
  const file = event.target.files[0]
  if (!file) return

  try {
    const response = await api.upload(file)
    if (response.data.success) {
      form.cover = response.data.data.url
    }
  } catch (error) {
    console.error('上传图片失败:', error)
  }
}

const handleSave = async (status) => {
  if (!form.title || !form.content) {
    alert('请填写标题和内容')
    return
  }

  try {
    const data = {
      ...form,
      status
    }

    if (isEdit.value) {
      await api.news.update(newsId.value, data)
    } else {
      await api.news.create(data)
    }

    navigate('/news')
  } catch (error) {
    console.error('保存失败:', error)
  }
}

const navigate = (path) => {
  window.location.href = path
}

const initForm = async () => {
  const urlParams = new URLSearchParams(window.location.search)
  const id = urlParams.get('id') || window.location.pathname.split('/').pop()
  
  if (id && id !== 'add') {
    isEdit.value = true
    newsId.value = id
    
    try {
      const response = await api.news.getById(id)
      if (response.data.success) {
        const news = response.data.data
        Object.assign(form, news)
      }
    } catch (error) {
      console.error('获取新闻详情失败:', error)
    }
  }
}

onMounted(() => {
  initForm()
})
</script>