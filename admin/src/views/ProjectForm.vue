<template>
  <div class="flex">
    <Sidebar />
    <div class="flex-1 ml-64">
      <header class="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-xl font-bold text-gray-900">{{ isEdit ? '编辑项目' : '发布项目' }}</h1>
            <p class="text-gray-500 text-sm">{{ isEdit ? '修改项目内容' : '创建新的项目合作' }}</p>
          </div>
          <div class="flex items-center space-x-3">
            <button @click="navigate('/projects')" class="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg">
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
            <el-form-item label="项目标题">
              <el-input v-model="form.title" placeholder="请输入项目标题" class="w-full" />
            </el-form-item>

            <el-form-item label="中文标题">
              <el-input v-model="form.titleCn" placeholder="请输入中文标题" class="w-full" />
            </el-form-item>

            <el-form-item label="项目分类">
              <el-select v-model="form.category" placeholder="请选择分类" class="w-full">
                <el-option label="碳盘查" value="碳盘查" />
                <el-option label="碳中和路径" value="碳中和路径" />
                <el-option label="碳交易" value="碳交易" />
                <el-option label="绿色金融" value="绿色金融" />
                <el-option label="ESG咨询" value="ESG咨询" />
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

            <el-form-item label="项目摘要">
              <el-textarea v-model="form.excerpt" placeholder="请输入项目摘要" :rows="3" class="w-full" />
            </el-form-item>

            <el-form-item label="中文摘要">
              <el-textarea v-model="form.excerptCn" placeholder="请输入中文摘要" :rows="3" class="w-full" />
            </el-form-item>

            <el-form-item label="项目详情">
              <el-textarea v-model="form.content" placeholder="请输入项目详情" :rows="12" class="w-full" />
            </el-form-item>

            <el-form-item label="中文详情">
              <el-textarea v-model="form.contentCn" placeholder="请输入中文详情" :rows="12" class="w-full" />
            </el-form-item>

            <el-form-item label="客户名称">
              <el-input v-model="form.client" placeholder="请输入客户名称" class="w-full" />
            </el-form-item>

            <el-form-item label="项目金额">
              <el-input v-model="form.amount" placeholder="请输入项目金额" class="w-full" />
            </el-form-item>

            <el-form-item>
              <div class="flex items-center justify-end space-x-3">
                <button @click="navigate('/projects')" class="px-6 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg">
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
const projectId = ref('')

const form = reactive({
  title: '',
  titleCn: '',
  category: '',
  cover: '',
  excerpt: '',
  excerptCn: '',
  content: '',
  contentCn: '',
  client: '',
  amount: '',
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
      await api.projects.update(projectId.value, data)
    } else {
      await api.projects.create(data)
    }

    navigate('/projects')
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
    projectId.value = id
    
    try {
      const response = await api.projects.getById(id)
      if (response.data.success) {
        const project = response.data.data
        Object.assign(form, project)
      }
    } catch (error) {
      console.error('获取项目详情失败:', error)
    }
  }
}

onMounted(() => {
  initForm()
})
</script>