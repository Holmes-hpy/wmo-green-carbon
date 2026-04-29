<template>
  <div class="flex">
    <Sidebar />
    <div class="flex-1 ml-64">
      <header class="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-xl font-bold text-gray-900">Banner管理</h1>
            <p class="text-gray-500 text-sm">管理网站首页轮播图</p>
          </div>
        </div>
      </header>

      <main class="p-6">
        <div class="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-semibold text-gray-900">Banner列表</h3>
            <button @click="showAddModal = true" class="bg-primary-700 hover:bg-primary-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 4v16m8-8H4"/>
              </svg>
              <span>添加Banner</span>
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div 
              v-for="banner in bannerList" 
              :key="banner._id" 
              class="relative rounded-xl overflow-hidden border border-gray-200 group"
            >
              <img :src="banner.image" class="w-full h-48 object-cover" />
              <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-3">
                <button @click="handleEdit(banner)" class="bg-white/90 hover:bg-white px-3 py-1.5 rounded-lg text-sm">
                  编辑
                </button>
                <button @click="handleDelete(banner._id)" class="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg text-sm">
                  删除
                </button>
              </div>
              <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                <p class="text-white text-sm font-medium truncate">{{ banner.title }}</p>
                <p class="text-white/70 text-xs">{{ banner.link }}</p>
              </div>
              <div class="absolute top-2 left-2">
                <span class="text-xs px-2 py-0.5 bg-primary-600 text-white rounded">排序: {{ banner.sortOrder }}</span>
              </div>
            </div>
          </div>

          <div v-if="bannerList.length === 0" class="text-center py-12 text-gray-400">
            暂无Banner，请添加
          </div>
        </div>
      </main>

      <el-dialog :visible="showAddModal" title="添加Banner" @close="resetForm">
        <el-form :model="form" label-width="100px" class="space-y-4">
          <el-form-item label="标题">
            <el-input v-model="form.title" placeholder="请输入Banner标题" />
          </el-form-item>

          <el-form-item label="中文标题">
            <el-input v-model="form.titleCn" placeholder="请输入中文标题" />
          </el-form-item>

          <el-form-item label="链接地址">
            <el-input v-model="form.link" placeholder="请输入跳转链接" />
          </el-form-item>

          <el-form-item label="排序序号">
            <el-input-number v-model="form.sortOrder" :min="1" :max="100" />
          </el-form-item>

          <el-form-item label="图片">
            <div class="flex items-center space-x-4">
              <div v-if="form.image" class="w-24 h-24 rounded-lg overflow-hidden bg-gray-100">
                <img :src="form.image" class="w-full h-full object-cover" />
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
                @change="handleImageUpload" 
                class="flex-1 px-4 py-2 border border-gray-300 rounded-lg cursor-pointer"
              />
            </div>
          </el-form-item>
        </el-form>

        <template #footer>
          <el-button @click="showAddModal = false">取消</el-button>
          <el-button type="primary" @click="handleSubmit">确定</el-button>
        </template>
      </el-dialog>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import Sidebar from '../components/Sidebar.vue'
import { api } from '../services/api'

const bannerList = ref([])
const showAddModal = ref(false)
const isEdit = ref(false)
const editId = ref('')

const form = reactive({
  title: '',
  titleCn: '',
  link: '',
  image: '',
  sortOrder: 1
})

const fetchBanners = async () => {
  try {
    const response = await api.banners.getAll()
    if (response.data.success) {
      bannerList.value = response.data.data
    }
  } catch (error) {
    console.error('获取Banner列表失败:', error)
  }
}

const handleImageUpload = async (event) => {
  const file = event.target.files[0]
  if (!file) return

  try {
    const response = await api.upload(file)
    if (response.data.success) {
      form.image = response.data.data.url
    }
  } catch (error) {
    console.error('上传图片失败:', error)
  }
}

const resetForm = () => {
  form.title = ''
  form.titleCn = ''
  form.link = ''
  form.image = ''
  form.sortOrder = 1
  isEdit.value = false
  editId.value = ''
}

const handleSubmit = async () => {
  if (!form.title || !form.image) {
    alert('请填写标题和上传图片')
    return
  }

  try {
    if (isEdit.value) {
      await api.banners.update(editId.value, form)
    } else {
      await api.banners.create(form)
    }
    showAddModal.value = false
    resetForm()
    fetchBanners()
  } catch (error) {
    console.error('保存失败:', error)
  }
}

const handleEdit = (banner) => {
  isEdit.value = true
  editId.value = banner._id
  form.title = banner.title
  form.titleCn = banner.titleCn || ''
  form.link = banner.link
  form.image = banner.image
  form.sortOrder = banner.sortOrder
  showAddModal.value = true
}

const handleDelete = async (id) => {
  if (!confirm('确定要删除这个Banner吗？')) return
  try {
    await api.banners.delete(id)
    fetchBanners()
  } catch (error) {
    console.error('删除失败:', error)
  }
}

onMounted(() => {
  fetchBanners()
})
</script>