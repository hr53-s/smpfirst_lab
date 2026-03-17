# Chat Session Export

- **Session ID**: `623d08e7-db36-4863-8894-47359c7f777e`
- **Start Time**: 2026-03-17T02:32:17.319Z
- **Exported**: 2026-03-17T02:32:48.913Z

---

## User

请帮我编写一个 Python 示例，使用 requests 调用阿里云百炼 Qwen API，实现一个简单命令行对话程序。

要求：
1. 使用兼容接口地址 https://dashscope.aliyuncs.com/compatible-mode/v1
2. 从环境变量读取 API Key
3. 支持循环输入
4. 输入 quit 时退出
5. 给出完整可运行代码


## Assistant

用户需要一个使用 requests 调用阿里云百炼 Qwen API 的命令行对话程序，我需要直接编写完整代码，包含环境变量读取 API Key、循环输入和 quit 退出功能。


### Tool: WriteFile: Writing to qwen_chat.py
**Status**: completed

**Input:**
```json
{
  "file_path": "/home/hr/projects/first_lab/qwen-api-demo/qwen_chat.py",
  "content": "#!/usr/bin/env python3\n\"\"\"使用阿里云百炼 Qwen API 的命令行对话程序\"\"\"\n\nimport os\nimport requests\n\nAPI_KEY = os.getenv(\"DASHSCOPE_API_KEY\")\nBASE_URL = \"https://dashscope.aliyuncs.com/compatible-mode/v1\"\n\nif not API_KEY:\n    print(\"错误：请设置环境变量 DASHSCOPE_API_KEY\")\n    print(\"export DASHSCOPE_API_KEY=your_api_key\")\n    exit(1)\n\n\ndef chat():\n    headers = {\n        \"Authorization\": f\"Bearer {API_KEY}\",\n        \"Content-Type\": \"application/json\"\n    }\n\n    messages = []\n\n    print(\"Qwen 对话已启动，输入 'quit' 退出\\n\")\n\n    while True:\n        user_input = input(\"你：\").strip()\n\n        if user_input.lower() == \"quit\":\n            print(\"再见！\")\n            break\n\n        if not user_input:\n            continue\n\n        messages.append({\"role\": \"user\", \"content\": user_input})\n\n        payload = {\n            \"model\": \"qwen-plus\",\n            \"messages\": messages\n        }\n\n        try:\n            response = requests.post(\n                f\"{BASE_URL}/chat/completions\",\n                headers=headers,\n                json=payload,\n                timeout=30\n            )\n            response.raise_for_status()\n            result = response.json()\n            assistant_message = result[\"choices\"][0][\"message\"][\"content\"]\n\n            print(f\"Qwen: {assistant_message}\\n\")\n            messages.append({\"role\": \"assistant\", \"content\": assistant_message})\n\n        except requests.exceptions.RequestException as e:\n            print(f\"请求错误：{e}\\n\")\n            messages.pop()\n        except (KeyError, IndexError) as e:\n            print(f\"解析错误：{e}\\n\")\n            messages.pop()\n\n\nif __name__ == \"__main__\":\n    chat()\n"
}
```

**Affected Files:**
- `/home/hr/projects/first_lab/qwen-api-demo/qwen_chat.py`

**Output:**

*Diff for `qwen_chat.py`:*
```diff
#!/usr/bin/env python3
"""使用阿里云百炼 Qwen API 的命令行对话程序"""

import os
import requests

API_KEY = os.getenv("DASHSCOPE_API_KEY")
BASE_URL = "https://dashscope.aliyuncs.com/compatible-mode/v1"

if not API_KEY:
    print("错误：请设置环境变量 DASHSCOPE_API_KEY")
    print("export DASHSCOPE_API_KEY=your_api_key")
    exit(1)


def chat():
    headers = {
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json"
    }

    messages = []

    print("Qwen 对话已启动，输入 'quit' 退出\n")

    while True:
        user_input = input("你：").strip()

        if user_input.lower() == "quit":
            print("再见！")
            break

        if not user_input:
            continue

        messages.append({"role": "user", "content": user_input})

        payload = {
            "model": "qwen-plus",
            "messages": messages
        }

        try:
            response = requests.post(
                f"{BASE_URL}/chat/completions",
                headers=headers,
                json=payload,
                timeout=30
            )
            response.raise_for_status()
            result = response.json()
            assistant_message = result["choices"][0]["message"]["content"]

            print(f"Qwen: {assistant_message}\n")
            messages.append({"role": "assistant", "content": assistant_message})

        except requests.exceptions.RequestException as e:
            print(f"请求错误：{e}\n")
            messages.pop()
        except (KeyError, IndexError) as e:
            print(f"解析错误：{e}\n")
            messages.pop()


if __name__ == "__main__":
    chat()

```


## Assistant

文件写入成功，现在需要向用户确认代码已完成，并提供运行说明。


## Assistant

已创建 `qwen_chat.py`。运行方式：

```bash
export DASHSCOPE_API_KEY=your_api_key
python qwen_chat.py
```

