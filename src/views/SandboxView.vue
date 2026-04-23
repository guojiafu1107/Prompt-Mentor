<template>
  <div class="sandbox-view">
    <div class="card">
      <h2 class="title">🏖️ Prompt 沙盒</h2>
      <p class="subtitle">在这里测试和迭代你的提示词</p>
      
      <div class="sandbox-layout">
        <div class="input-panel">
          <h4>输入 Prompt</h4>
          <textarea
            v-model="testPrompt"
            class="textarea"
            placeholder="输入你要测试的 Prompt..."
          ></textarea>
          <div class="panel-actions">
            <button class="btn-primary" @click="runTest" :disabled="loading">
              <span v-if="loading" class="loading"></span>
              <span v-else>运行测试</span>
            </button>
          </div>
        </div>
        
        <div class="output-panel">
          <h4>AI 响应</h4>
          <div class="output-box">
            <div v-if="response" class="response-content">
              {{ response }}
            </div>
            <div v-else class="placeholder">
              点击"运行测试"查看 AI 响应...
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const testPrompt = ref('')
const loading = ref(false)
const response = ref('')

// 从环境变量获取 API 配置
const API_KEY = import.meta.env.VITE_ZHIPU_API_KEY || ''
const API_URL = 'https://open.bigmodel.cn/api/paas/v4/chat/completions'

const runTest = async () => {
  if (!testPrompt.value.trim()) return
  
  if (!API_KEY) {
    alert('请先配置 API Key')
    return
  }
  
  loading.value = true
  response.value = ''
  
  try {
    const result = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: 'glm-4-flash',
        messages: [
          {
            role: 'user',
            content: testPrompt.value
          }
        ]
      })
    })
    
    const parsed = await result.json()
    
    if (parsed.choices && parsed.choices[0]) {
      response.value = parsed.choices[0].message.content
    } else {
      response.value = JSON.stringify(parsed)
    }
  } catch (error) {
    console.error('测试失败:', error)
    response.value = '请求失败，请检查网络连接或 API 配置'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.sandbox-view {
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

.sandbox-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.input-panel, .output-panel {
  display: flex;
  flex-direction: column;
}

.input-panel h4, .output-panel h4 {
  font-size: 16px;
  margin-bottom: 12px;
  color: #333;
}

.input-panel .textarea {
  flex: 1;
  min-height: 300px;
}

.panel-actions {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}

.output-box {
  flex: 1;
  min-height: 300px;
  background: #f8f9fa;
  border: 2px solid #e0e0e0;
  border-radius: 12px;
  padding: 16px;
  overflow-y: auto;
}

.response-content {
  line-height: 1.8;
  color: #333;
  white-space: pre-wrap;
}

.placeholder {
  color: #999;
  text-align: center;
  padding-top: 100px;
}

@media (max-width: 768px) {
  .sandbox-layout {
    grid-template-columns: 1fr;
  }
}
</style>
