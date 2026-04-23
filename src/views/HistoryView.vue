<template>
  <div class="history-view">
    <div class="card">
      <h2 class="title">📜 诊断历史</h2>
      <p class="subtitle">查看你之前的 Prompt 诊断记录</p>
      
      <div v-if="history.length === 0" class="empty-state">
        <div class="empty-icon">📝</div>
        <p>暂无诊断记录</p>
        <router-link to="/" class="link">去诊断第一个 Prompt</router-link>
      </div>
      
      <div v-else class="history-list">
        <div 
          v-for="(item, index) in history" 
          :key="index"
          class="history-item"
        >
          <div class="history-header">
            <span class="time">{{ formatTime(item.time) }}</span>
            <span class="score-badge" :class="getScoreClass(item.result?.score)">
              {{ item.result?.score || 'N/A' }}分
            </span>
          </div>
          <div class="history-content">
            <div class="original-prompt">
              <label>原始 Prompt:</label>
              <p>{{ truncate(item.original, 100) }}</p>
            </div>
            <div class="actions">
              <button class="btn-text" @click="viewDetail(item)">
                查看详情
              </button>
              <button class="btn-text" @click="loadToEditor(item)">
                重新编辑
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div v-if="history.length > 0" class="footer-actions">
        <button class="btn-danger" @click="clearHistory">
          🗑️ 清空历史
        </button>
      </div>
    </div>
    
    <!-- 详情弹窗 -->
    <div v-if="selectedItem" class="modal" @click.self="selectedItem = null">
      <div class="modal-content">
        <h3>诊断详情</h3>
        <div class="detail-section">
          <h4>原始 Prompt</h4>
          <pre>{{ selectedItem.original }}</pre>
        </div>
        <div class="detail-section">
          <h4>分析结果</h4>
          <p>{{ selectedItem.result?.analysis }}</p>
        </div>
        <div v-if="selectedItem.result?.optimizedPrompt" class="detail-section">
          <h4>优化版本</h4>
          <pre>{{ selectedItem.result.optimizedPrompt }}</pre>
        </div>
        <button class="btn-primary" @click="selectedItem = null">关闭</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { usePromptStore } from '../stores/prompt'
import { storeToRefs } from 'pinia'

const router = useRouter()
const promptStore = usePromptStore()
const { history } = storeToRefs(promptStore)
const selectedItem = ref(null)

const formatTime = (isoString) => {
  if (!isoString) return ''
  const date = new Date(isoString)
  return date.toLocaleString('zh-CN')
}

const truncate = (text, length) => {
  if (!text) return ''
  return text.length > length ? text.slice(0, length) + '...' : text
}

const getScoreClass = (score) => {
  if (!score) return ''
  if (score >= 80) return 'excellent'
  if (score >= 60) return 'good'
  return 'needs-improvement'
}

const viewDetail = (item) => {
  selectedItem.value = item
}

const loadToEditor = (item) => {
  // 可以将数据传递到首页
  router.push({
    path: '/',
    query: { prompt: item.original }
  })
}

const clearHistory = () => {
  if (confirm('确定要清空所有历史记录吗？')) {
    promptStore.clearHistory()
  }
}
</script>

<style scoped>
.history-view {
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.title {
  font-size: 28px;
  margin-bottom: 8px;
  color: #333;
}

.subtitle {
  color: #666;
  margin-bottom: 24px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 16px;
}

.empty-state p {
  color: #666;
  margin-bottom: 16px;
}

.link {
  color: #667eea;
  text-decoration: none;
}

.link:hover {
  text-decoration: underline;
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.history-item {
  background: #f8f9fa;
  border-radius: 12px;
  padding: 20px;
  transition: all 0.3s;
}

.history-item:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.history-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.time {
  color: #999;
  font-size: 14px;
}

.score-badge {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
}

.score-badge.excellent {
  background: #f6ffed;
  color: #52c41a;
}

.score-badge.good {
  background: #fffbe6;
  color: #faad14;
}

.score-badge.needs-improvement {
  background: #fff1f0;
  color: #f5222d;
}

.original-prompt {
  margin-bottom: 12px;
}

.original-prompt label {
  font-size: 12px;
  color: #999;
  text-transform: uppercase;
  margin-bottom: 4px;
  display: block;
}

.original-prompt p {
  color: #333;
  line-height: 1.6;
}

.actions {
  display: flex;
  gap: 12px;
}

.btn-text {
  background: none;
  border: none;
  color: #667eea;
  cursor: pointer;
  font-size: 14px;
  padding: 0;
}

.btn-text:hover {
  text-decoration: underline;
}

.footer-actions {
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid #e0e0e0;
  text-align: center;
}

.btn-danger {
  background: #ff4d4f;
  color: white;
  border: none;
  padding: 10px 24px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-danger:hover {
  background: #ff7875;
}

/* 弹窗样式 */
.modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal-content {
  background: white;
  border-radius: 16px;
  padding: 30px;
  max-width: 600px;
  width: 100%;
  max-height: 80vh;
  overflow-y: auto;
}

.modal-content h3 {
  margin-bottom: 20px;
  color: #333;
}

.detail-section {
  margin-bottom: 20px;
}

.detail-section h4 {
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
}

.detail-section pre {
  background: #f8f9fa;
  padding: 16px;
  border-radius: 8px;
  white-space: pre-wrap;
  word-wrap: break-word;
  font-family: inherit;
  line-height: 1.6;
}

.detail-section p {
  line-height: 1.8;
  color: #555;
}
</style>
