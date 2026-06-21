/**
 * 蓝鹰AI网关 - Node.js调用示例
 * BlueEagle AI Gateway - Node.js Usage Example
 * 
 * 官方文档: https://ahg.codes
 */

import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: 'YOUR_API_KEY', // 替换为您的API密钥
  baseURL: 'https://ahg.codes/v1'
});

async function chatCompletion() {
  /** 基础对话示例 */
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: 'Hello, BlueEagle!' }
    ]
  });
  console.log('=== 基础对话 ===');
  console.log(response.choices[0].message.content);
}

async function streamChat() {
  /** 流式输出示例 */
  const stream = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [{ role: 'user', content: '讲一个关于蓝鹰的短故事' }],
    stream: true
  });

  console.log('\n=== 流式输出 ===');
  for await (const chunk of stream) {
    if (chunk.choices[0]?.delta?.content) {
      process.stdout.write(chunk.choices[0].delta.content);
    }
  }
  console.log();
}

async function useClaude() {
  /** 调用Claude模型 */
  const response = await client.chat.completions.create({
    model: 'claude-3-5-sonnet-20241022',
    messages: [{ role: 'user', content: '请用中文解释量子计算' }]
  });
  console.log('\n=== Claude模型 ===');
  console.log(response.choices[0].message.content);
}

async function useGemini() {
  /** 调用Gemini模型 */
  const response = await client.chat.completions.create({
    model: 'gemini-1.5-pro',
    messages: [{ role: 'user', content: '分析人工智能的未来发展趋势' }]
  });
  console.log('\n=== Gemini模型 ===');
  console.log(response.choices[0].message.content);
}

async function main() {
  try {
    await chatCompletion();
    await streamChat();
    await useClaude();
    await useGemini();
  } catch (error) {
    console.error('Error:', error.message);
  }
}

main();
