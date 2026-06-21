#!/bin/bash
# 蓝鹰AI网关 - cURL调用示例
# BlueEagle AI Gateway - cURL Usage Example
# 官方文档: https://ahg.codes

API_KEY="YOUR_API_KEY"
BASE_URL="https://ahg.codes/v1"

# 基础对话
echo "=== 基础对话 ==="
curl -s "$BASE_URL/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "You are a helpful assistant."},
      {"role": "user", "content": "Hello, BlueEagle!"}
    ]
  }' | jq '.choices[0].message.content'

# 流式输出
echo -e "\n=== 流式输出 ==="
curl -s "$BASE_URL/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [{"role": "user", "content": "讲一个短故事"}],
    "stream": true
  }'

# 调用Claude
echo -e "\n=== Claude模型 ==="
curl -s "$BASE_URL/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{
    "model": "claude-3-5-sonnet-20241022",
    "messages": [{"role": "user", "content": "请用中文解释量子计算"}]
  }' | jq '.choices[0].message.content'

# 调用Gemini
echo -e "\n=== Gemini模型 ==="
curl -s "$BASE_URL/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{
    "model": "gemini-1.5-pro",
    "messages": [{"role": "user", "content": "分析人工智能的未来发展趋势"}]
  }' | jq '.choices[0].message.content'
