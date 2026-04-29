<template>
  <div class="flex">
    <Sidebar />
    <div class="flex-1 ml-64">
      <header class="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-xl font-bold text-gray-900">内容板块</h1>
            <p class="text-gray-500 text-sm">管理网站固定内容板块</p>
          </div>
        </div>
      </header>

      <main class="p-6">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div 
            v-for="section in sections" 
            :key="section.sectionKey" 
            class="bg-white rounded-xl shadow-sm p-6"
          >
            <div class="flex items-center justify-between mb-4">
              <h3 class="font-semibold text-gray-900">{{ section.name }}</h3>
              <button @click="handleEdit(section)" class="text-sm text-primary-600 hover:text-primary-700">
                编辑
              </button>
            </div>
            <p class="text-gray-500 text-sm mb-4">{{ section.description }}</p>
            <div class="bg-gray-50 rounded-lg p-4">
              <p class="text-sm text-gray-700 line-clamp-3">{{ section.content || '暂无内容' }}</p>
            </div>
            <p class="text-xs text-gray-400 mt-3">最后更新: {{ formatDate(section.updatedAt) }}</p>
          </div>
        </div>
      </main>

      <el-dialog :visible="showEditModal" :title="editingSection.name || '编辑内容'" @close="resetEditForm">
        <el-form :model="editForm" label-width="100px" class="space-y-4">
          <el-form-item label="内容">
            <el-textarea v-model="editForm.content" placeholder="请输入内容" :rows="8" class="w-full" />
          </el-form-item>

          <el-form-item label="中文内容">
            <el-textarea v-model="editForm.contentCn" placeholder="请输入中文内容" :rows="8" class="w-full" />
          </el-form-item>
        </el-form>

        <template #footer>
          <el-button @click="showEditModal = false">取消</el-button>
          <el-button type="primary" @click="handleSave">确定</el-button>
        </template>
      </el-dialog>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import Sidebar from '../components/Sidebar.vue'
import { api } from '../services/api'

const sections = ref([])
const showEditModal = ref(false)
const editingSection = ref({})

const editForm = reactive({
  content: '',
  contentCn: ''
})

const fetchSections = async () => {
  try {
    const response = await api.sections.get()
    if (response.data.success) {
      sections.value = response.data.data
    }
  } catch (error) {
    console.error('获取内容板块失败:', error)
  }
}

const handleEdit = (section) => {
  editingSection.value = section
  editForm.content = section.content || ''
  editForm.contentCn = section.contentCn || ''
  showEditModal.value = true
}

const resetEditForm = () => {
  editForm.content = ''
  editForm.contentCn = ''
  editingSection.value = {}
}

const handleSave = async () => {
  try {
    await api.sections.update(editingSection.value.sectionKey, {
      content: editForm.content,
      contentCn: editForm.contentCn
    })
    showEditModal.value = false
    resetEditForm()
    fetchSections()
  } catch (error) {
    console.error('保存失败:', error)
  }
}

const formatDate = (date) => {
  if (!date) return ''
  return new Date(date).toLocaleString('zh-CN')
}

onMounted(() => {
  fetchSections()
})
</script>