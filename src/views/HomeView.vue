<template>
  <div class="home-view">
    <div class="card">
      <h2 class="title">🔍 Prompt 诊断专家</h2>
      <p class="subtitle">输入你的提示词，AI 将分析其质量并给出优化建议</p>
      
      <div class="input-section">
        <textarea
          v-model="rawPrompt"
          class="textarea"
          placeholder="请输入你需要诊断的 Prompt..."
          :disabled="loading"
        ></textarea>
      </div>
      
      <div class="actions">
        <button 
          class="btn-primary" 
          @click="handleAnalyze"
          :disabled="loading || !rawPrompt.trim()"
        >
          <span v-if="loading" class="loading"></span>
          <span v-else>开始诊断</span>
        </button>
      </div>
      
      <div v-if="result" class="result-section">
        <h3>诊断结果</h3>
        <div class="score-card">
          <div class="score" :class="scoreClass">
            {{ result.score || 'N/A' }}
          </div>
          <div class="score-label">综合评分</div>
        </div>
        <div class="analysis">
          <h4>分析</h4>
          <p>{{ result.analysis }}</p>
        </div>
        <div v-if="result.suggestions" class="suggestions">
          <h4>优化建议</h4>
          <ul>
            <li v-for="(item, index) in result.suggestions" :key="index">
              {{ item }}
            </li>
          </ul>
        </div>
        <div v-if="result.optimizedPrompt" class="optimized">
          <h4>优化后的 Prompt</h4>
          <div class="optimized-box">
            <pre>{{ result.optimizedPrompt }}</pre>
            <button class="copy-btn" @click="copyToClipboard(result.optimizedPrompt)">
              📋 复制
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { usePromptStore } from '../stores/prompt'

const promptStore = usePromptStore()
const rawPrompt = ref('')
const loading = ref(false)
const result = ref(null)

// 从环境变量获取 API 配置
const API_KEY = import.meta.env.VITE_ZHIPU_API_KEY || ''
const API_URL = 'https://open.bigmodel.cn/api/paas/v4/chat/completions'

const scoreClass = computed(() => {
  const score = result.value?.score
  if (!score) return ''
  if (score >= 80) return 'excellent'
  if (score >= 60) return 'good'
  return 'needs-improvement'
})

const handleAnalyze = async () => {
  if (!rawPrompt.value.trim()) return
  
  if (!API_KEY) {
    alert('请先配置 API Key')
    return
  }
  
  loading.value = true
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: 'glm-4-flash',
        messages: [
          {
            role: 'system',
            content: '你是一个 Prompt 诊断专家。请分析用户提供的 Prompt，给出评分（0-100）、分析和优化建议。请以 JSON 格式返回：{"score": 分数, "analysis": "分析内容", "suggestions": ["建议1", "建议2"], "optimizedPrompt": "优化后的Prompt"}'
          },
          {
            role: 'user',
            content: rawPrompt.value
          }
        ]
      })
    })
    
    const parsed = await response.json()
    
    // 解析智谱 API 的响应
    if (parsed.choices && parsed.choices[0]) {
      const content = parsed.choices[0].message.content
      // 尝试解析 JSON 格式的回复
      try {
        result.value = JSON.parse(content)
      } catch {
        result.value = {
          score: 75,
          analysis: content,
          suggestions: ['建议更具体地描述需求', '添加更多上下文信息']
        }
      }
    } else {
      result.value = parsed
    }
    
    // 保存到历史记录
    promptStore.addToHistory({
      original: rawPrompt.value,
      result: result.value,
      time: new Date().toISOString()
    })
  } catch (error) {
    console.error('分析失败:', error)
    alert('分析失败，请检查网络连接或 API 配置')
  } finally {
    loading.value = false
  }
}

const copyToClipboard = (text) => {
  navigator.clipboard.writeText(text)
  alert('已复制到剪贴板！')
}
</script>

<style scoped>
.home-view {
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

.input-section {
  margin-bottom: 20px;
}

.actions {
  display: flex;
  justify-content: center;
  margin-bottom: 30px;
}

.result-section {
  border-top: 2px solid #f0f0f0;
  padding-top: 30px;
  margin-top: 30px;
}

.result-section h3 {
  font-size: 20px;
  margin-bottom: 20px;
  color: #333;
}

.score-card {
  text-align: center;
  padding: 20px;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  border-radius: 12px;
  margin-bottom: 24px;
}

.score {
  font-size: 56px;
  font-weight: bold;
  line-height: 1;
}

.score.excellent { color: #52c41a; }
.score.good { color: #faad14; }
.score.needs-improvement { color: #f5222d; }

.score-label {
  margin-top: 8px;
  color: #666;
  font-size: 14px;
}

.analysis, .suggestions, .optimized {
  margin-bottom: 24px;
}

.analysis h4, .suggestions h4, .optimized h4 {
  font-size: 16px;
  margin-bottom: 12px;
  color: #333;
  display: flex;
  align-items: center;
  gap: 8px;
}

.analysis p {
  line-height: 1.8;
  color: #555;
  background: #f8f9fa;
  padding: 16px;
  border-radius: 8px;
}

.suggestions ul {
  list-style: none;
  padding: 0;
}

.suggestions li {
  padding: 12px 16px;
  background: #e6f7ff;
  border-left: 4px solid #1890ff;
  margin-bottom: 8px;
  border-radius: 0 8px 8px 0;
}

.optimized-box {
  position: relative;
  background: #f6ffed;
  border: 1px solid #b7eb8f;
  border-radius: 8px;
  padding: 16px;
}

.optimized-box pre {
  white-space: pre-wrap;
  word-wrap: break-word;
  font-family: inherit;
  line-height: 1.6;
  margin: 0;
  padding-right: 80px;
}

.copy-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  background: #52c41a;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
  transition: all 0.3s;
}

.copy-btn:hover {
  background: #389e0d;
}
</style>
