"""
蓝鹰AI网关 - Python调用示例
BlueEagle AI Gateway - Python Usage Example

官方文档: https://ahg.codes
"""

from openai import OpenAI

# 配置蓝鹰AI网关
client = OpenAI(
    api_key="YOUR_API_KEY",  # 替换为您的API密钥
    base_url="https://ahg.codes/v1"
)


def chat_completion():
    """基础对话示例"""
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "You are a helpful assistant."},
            {"role": "user", "content": "Hello, BlueEagle!"}
        ]
    )
    print(response.choices[0].message.content)


def stream_chat():
    """流式输出示例"""
    stream = client.chat.completions.create(
        model="gpt-4o",
        messages=[{"role": "user", "content": "讲一个关于蓝鹰的短故事"}],
        stream=True
    )

    for chunk in stream:
        if chunk.choices[0].delta.content is not None:
            print(chunk.choices[0].delta.content, end="")


def use_claude():
    """调用Claude模型示例"""
    response = client.chat.completions.create(
        model="claude-3-5-sonnet-20241022",
        messages=[
            {"role": "user", "content": "请用中文解释量子计算"}
        ]
    )
    print(response.choices[0].message.content)


def use_gemini():
    """调用Gemini模型示例"""
    response = client.chat.completions.create(
        model="gemini-1.5-pro",
        messages=[
            {"role": "user", "content": "分析人工智能的未来发展趋势"}
        ]
    )
    print(response.choices[0].message.content)


if __name__ == "__main__":
    print("=== 基础对话 ===")
    chat_completion()
    
    print("\n=== 流式输出 ===")
    stream_chat()
    
    print("\n=== Claude模型 ===")
    use_claude()
    
    print("\n=== Gemini模型 ===")
    use_gemini()
