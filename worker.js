// Cloudflare Worker - Prompt Mentor API 代理
// 部署步骤：
// 1. 登录 Cloudflare Dashboard -> Workers & Pages
// 2. 创建 Service Worker，粘贴此代码
// 3. 在 Workers 设置中添加环境变量 ZHIPU_API_KEY
// 4. 绑定自定义域名（可选）

export default {
  async fetch(request, env, ctx) {
    // CORS 配置
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    }

    // 处理预检请求
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders })
    }

    const url = new URL(request.url)
    const path = url.pathname

    // 健康检查
    if (path === '/') {
      return jsonResponse({ status: 'ok', service: 'Prompt Mentor API Proxy' }, corsHeaders)
    }

    // 分析 Prompt
    if (path === '/api/analyze' && request.method === 'POST') {
      try {
        const { prompt } = await request.json()
        
        if (!prompt) {
          return jsonResponse({ error: 'Prompt is required' }, corsHeaders, 400)
        }

        const response = await fetch('https://open.bigmodel.cn/api/paas/v4/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${env.ZHIPU_API_KEY}`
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
                content: prompt
              }
            ]
          })
        })

        const data = await response.json()
        
        // 解析智谱 API 响应
        if (data.choices && data.choices[0]) {
          const content = data.choices[0].message.content
          try {
            const result = JSON.parse(content)
            return jsonResponse(result, corsHeaders)
          } catch {
            return jsonResponse({
              score: 75,
              analysis: content,
              suggestions: ['建议更具体地描述需求', '添加更多上下文信息']
            }, corsHeaders)
          }
        }
        
        return jsonResponse(data, corsHeaders)
      } catch (error) {
        return jsonResponse({ error: error.message }, corsHeaders, 500)
      }
    }

    // 沙盒对话
    if (path === '/api/chat' && request.method === 'POST') {
      try {
        const { prompt } = await request.json()
        
        if (!prompt) {
          return jsonResponse({ error: 'Prompt is required' }, corsHeaders, 400)
        }

        const response = await fetch('https://open.bigmodel.cn/api/paas/v4/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${env.ZHIPU_API_KEY}`
          },
          body: JSON.stringify({
            model: 'glm-4-flash',
            messages: [
              {
                role: 'user',
                content: prompt
              }
            ]
          })
        })

        const data = await response.json()
        
        if (data.choices && data.choices[0]) {
          return jsonResponse({ content: data.choices[0].message.content }, corsHeaders)
        }
        
        return jsonResponse(data, corsHeaders)
      } catch (error) {
        return jsonResponse({ error: error.message }, corsHeaders, 500)
      }
    }

    return jsonResponse({ error: 'Not found' }, corsHeaders, 404)
  }
}

function jsonResponse(data, corsHeaders, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      ...corsHeaders
    }
  })
}
