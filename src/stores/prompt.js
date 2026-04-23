import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const usePromptStore = defineStore('prompt', () => {
  // State
  const history = ref([])
  
  // 从本地存储加载历史记录
  const loadHistory = () => {
    try {
      const saved = localStorage.getItem('prompt_history')
      if (saved) {
        history.value = JSON.parse(saved)
      }
    } catch (e) {
      console.error('加载历史记录失败:', e)
    }
  }
  
  // 保存到本地存储
  const saveHistory = () => {
    try {
      localStorage.setItem('prompt_history', JSON.stringify(history.value))
    } catch (e) {
      console.error('保存历史记录失败:', e)
    }
  }
  
  // Actions
  const addToHistory = (item) => {
    history.value.unshift(item)
    // 限制历史记录数量
    if (history.value.length > 50) {
      history.value = history.value.slice(0, 50)
    }
    saveHistory()
  }
  
  const clearHistory = () => {
    history.value = []
    saveHistory()
  }
  
  const removeFromHistory = (index) => {
    history.value.splice(index, 1)
    saveHistory()
  }
  
  // 初始化时加载历史
  loadHistory()
  
  return {
    history,
    addToHistory,
    clearHistory,
    removeFromHistory
  }
})
