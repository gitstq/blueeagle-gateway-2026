<div align="center">

# 🦅 蓝鹰AI网关 | BlueEagle AI Gateway

**全球顶尖大模型统一API网关 · 一站式接入所有主流AI模型**

[![Price Ratio](https://img.shields.io/badge/Price_Ratio-0.09x-00C853?style=for-the-badge&logo=dollar-sign&logoColor=white)](https://ahg.codes)
[![Recharge Rate](https://img.shields.io/badge/Recharge_1:1-FF6D00?style=for-the-badge&logo=credit-card&logoColor=white)](https://ahg.codes)
[![Official Pool](https://img.shields.io/badge/Official_Pool-100%25-2962FF?style=for-the-badge&logo=shield&logoColor=white)](https://ahg.codes)
[![API Compatible](https://img.shields.io/badge/OpenAI_Compatible-✓-00BFA5?style=for-the-badge&logo=openai&logoColor=white)](https://ahg.codes)

[🌐 官方网站](https://ahg.codes) · [💬 免费测试](https://ahg.codes) · [📖 API文档](https://ahg.codes)

</div>

---

## 🌍 多语言 / Multi-Language

- [简体中文](#-简介)
- [English](#-introduction)

---

## 📖 简介

蓝鹰AI网关（BlueEagle AI Gateway）是一个**全球顶尖大模型统一API网关**，为开发者和企业提供一站式接入所有主流AI大模型的解决方案。

我们采用**100%原生官方号池**，无掺假、无共享账号、无二次中转，确保每一次API调用的稳定性和可靠性。通过智能负载均衡和毫秒级故障切换技术，为您提供企业级的高可用AI服务。

### 💡 为什么选择蓝鹰？

| 优势 | 说明 |
|------|------|
| **极致性价比** | 仅为官方定价的 **9%**（0.09x倍率），1元充值=1美元官方额度 |
| **原生官方号池** | 100%官方账号，无掺假、无共享、无二次中转 |
| **永久有效** | 额度永久有效，不清零、不过期 |
| **零代码迁移** | 完全兼容OpenAI接口规范，修改base_url即可使用 |
| **智能高可用** | 多账号负载均衡 + 毫秒级自动故障切换 |
| **免费测试** | 注册即送测试额度，零成本体验 |

---

## ✨ 核心优势

### 🔥 价格优势 —— 行业极致性价比

```
官方定价 × 0.09 = 蓝鹰实际价格

示例：GPT-4o 官方 $5.00/1M tokens → 蓝鹰仅需 $0.45/1M tokens
```

| 计费项 | 官方价格 | 蓝鹰价格 | 节省比例 |
|--------|----------|----------|----------|
| GPT-4o Input | $5.00/1M tokens | $0.45/1M tokens | **91%** |
| GPT-4o Output | $15.00/1M tokens | $1.35/1M tokens | **91%** |
| Claude 3.5 Sonnet | $3.00/1M tokens | $0.27/1M tokens | **91%** |
| Gemini Pro | 官方定价 | ×0.09 | **91%** |

### 💰 充值体系 —— 1:1透明无套路

- **充值比例**：1元人民币 = 1美元官方额度
- **计费方式**：按量计费，用多少扣多少
- **额度有效期**：**永久有效，永不清零**
- **最低充值**：无门槛，灵活充值

---

## 📋 支持模型列表

| 厂商 | 模型系列 | 状态 |
|------|----------|------|
| **OpenAI** | GPT-4o, GPT-4o-mini, GPT-4-Turbo, GPT-4, GPT-3.5-Turbo 全系列 | ✅ 已上线 |
| **Anthropic** | Claude 3.5 Sonnet, Claude 3 Opus, Claude 3 Sonnet, Claude 3 Haiku 全系列 | ✅ 已上线 |
| **Google** | Gemini 1.5 Pro, Gemini 1.5 Flash, Gemini Ultra 全系列 | ✅ 已上线 |
| **Antigravity** | 全系列模型 | ✅ 已上线 |
| **DeepSeek** | DeepSeek-V2, DeepSeek-Coder 系列 | 🚀 即将上线 |
| **阿里云** | 通义千问 Qwen 全系列 | 🚀 即将上线 |
| **Meta** | Llama 3 全系列 | 🚀 即将上线 |

> 📌 所有模型均通过原生官方API接入，非逆向、非封装，确保最高兼容性和稳定性。

---

## 🚀 快速开始

### 1. 获取API密钥

访问 [https://ahg.codes](https://ahg.codes) 注册账号，在控制台获取您的API Key。

### 2. 修改Base URL

将您的OpenAI客户端的 `base_url` 修改为：

```
https://ahg.codes/v1
```

### 3. 开始调用

以下示例展示了如何使用蓝鹰网关调用GPT-4o：

#### cURL

```bash
curl https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "You are a helpful assistant."},
      {"role": "user", "content": "Hello, BlueEagle!"}
    ]
  }'
```

#### Python

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "Hello, BlueEagle!"}
    ]
)

print(response.choices[0].message.content)
```

#### Node.js

```javascript
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: 'YOUR_API_KEY',
  baseUrl: 'https://ahg.codes/v1'
});

async function main() {
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: 'Hello, BlueEagle!' }
    ]
  });

  console.log(response.choices[0].message.content);
}

main();
```

#### 流式输出 (Streaming)

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

stream = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "讲一个短故事"}],
    stream=True
)

for chunk in stream:
    if chunk.choices[0].delta.content is not None:
        print(chunk.choices[0].delta.content, end="")
```

---

## 💰 充值与计费说明

### 计费示例

假设您使用GPT-4o处理100万tokens的输入：

| 项目 | 官方价格 | 蓝鹰价格 |
|------|----------|----------|
| Input 1M tokens | $5.00 | $0.45 |
| 折合人民币 | ≈¥36.50 | ≈¥3.29 |
| **节省** | — | **¥33.21 (91%)** |

### 充值流程

1. 登录 [https://ahg.codes](https://ahg.codes) 控制台
2. 选择充值金额（1元起充）
3. 完成支付，额度实时到账
4. 额度永久有效，随时使用

---

## ⚔️ 竞品对比

| 特性 | 蓝鹰AI网关 | 其他中转站A | 其他中转站B | 官方直连 |
|------|------------|-------------|-------------|----------|
| **价格倍率** | **0.09x** | 0.3x - 0.5x | 0.2x - 0.4x | 1.0x |
| **充值比例** | **1:1** | 1:0.8 | 1:0.9 | — |
| **原生号池** | ✅ 100%官方 | ❌ 共享账号 | ❌ 二次中转 | ✅ 官方 |
| **额度有效期** | **永久** | 1年 | 6个月 | — |
| **负载均衡** | ✅ 智能多账号 | ❌ 单点 | ❌ 单点 | — |
| **故障切换** | ✅ 毫秒级 | ❌ 无 | ❌ 手动 | — |
| **免费测试** | ✅ 注册即送 | ❌ 付费 | ❌ 付费 | ✅ 有额度 |
| **Claude支持** | ✅ 原生 | ❌ 逆向 | ❌ 无 | ✅ |
| **Gemini支持** | ✅ 原生 | ❌ 无 | ❌ 无 | ✅ |

---

## 🏗️ 技术架构

```
┌─────────────────────────────────────────────────────────┐
│                    蓝鹰AI网关架构                         │
├─────────────────────────────────────────────────────────┤
│  用户请求 → 智能路由 → 负载均衡 → 官方API池              │
│                                                         │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐   │
│  │ OpenAI  │  │ Anthropic│  │ Google  │  │ 其他厂商 │   │
│  │ 官方号池 │  │ 官方号池 │  │ 官方号池 │  │ 官方号池 │   │
│  └─────────┘  └─────────┘  └─────────┘  └─────────┘   │
│                                                         │
│  特性：毫秒级故障切换 · 智能重试 · 流量调度 · 实时监控   │
└─────────────────────────────────────────────────────────┘
```

---

## 📞 联系与支持

| 渠道 | 链接/方式 |
|------|----------|
| 🌐 官方网站 | [https://ahg.codes](https://ahg.codes) |
| 💬 在线客服 | 官网右下角客服窗口 |
| 📧 商务合作 | 请通过官网联系 |

---

## ⚠️ 免责声明

1. 蓝鹰AI网关仅作为API中转服务提供商，不对AI模型生成内容承担任何责任。
2. 用户在使用服务时需遵守相关AI服务提供商的使用条款和当地法律法规。
3. 价格和服务内容可能根据市场情况调整，请以官网最新公告为准。
4. 禁止将本服务用于任何违法、违规或侵犯他人权益的用途。

---

<div align="center">

**🦅 蓝鹰AI网关 —— 让AI触手可及，让成本不再成为障碍**

[立即开始](https://ahg.codes) · [免费测试](https://ahg.codes)

</div>

---

## 📖 Introduction

BlueEagle AI Gateway is a **unified API gateway for world-class AI models**, providing developers and enterprises with a one-stop solution to access all mainstream AI large models.

We use **100% native official account pools** — no fake accounts, no shared accounts, no secondary relay — ensuring the stability and reliability of every API call.

### Why BlueEagle?

| Advantage | Description |
|-----------|-------------|
| **Extreme Cost Performance** | Only **9%** of official pricing (0.09x rate). 1 CNY recharge = 1 USD official quota |
| **Native Official Pool** | 100% official accounts, no fake, no shared, no relay |
| **Permanent Validity** | Quota never expires, never resets |
| **Zero-Code Migration** | Fully compatible with OpenAI API specification, just change base_url |
| **Intelligent HA** | Multi-account load balancing + millisecond-level auto failover |
| **Free Testing** | Free test quota upon registration |

### Supported Models

All OpenAI GPT series, Anthropic Claude series, Google Gemini series, and Antigravity models are supported.

### Quick Start

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Hello!"}]
)
```

---

<div align="center">

Made with ❤️ by BlueEagle Team

</div>
