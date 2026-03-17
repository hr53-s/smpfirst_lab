#!/usr/bin/env python3

"""

Qwen API 调用示例 - 对话机器人

"""



import os

import requests



API_KEY = os.getenv("DASHSCOPE_API_KEY")

BASE_URL = "https://dashscope.aliyuncs.com/compatible-mode/v1"

MODEL = "qwen3.5-plus"



def chat_with_qwen(message, history=None):

    """

    调用 Qwen API 进行对话

    """

    if not API_KEY:

        return "错误：未检测到 DASHSCOPE_API_KEY 环境变量"



    headers = {

        "Authorization": f"Bearer {API_KEY}",

        "Content-Type": "application/json"

    }



    messages = history or []

    messages.append({"role": "user", "content": message})



    payload = {

        "model": MODEL,

        "messages": messages,

        "stream": False,

        "max_tokens": 2048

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

        return assistant_message



    except requests.exceptions.RequestException as e:

        return f"请求失败：{e}"



def main():

    print("=" * 50)

    print("Qwen 对话机器人，输入 'quit' 退出")

    print("=" * 50)



    history = []



    while True:

        user_input = input("\n你：").strip()



        if user_input.lower() in ["quit", "exit", "退出"]:

            print("再见！")

            break



        if not user_input:

            continue



        print("\nQwen 正在思考...", end="")



        reply = chat_with_qwen(user_input, history.copy())



        print(f"\n\nQwen：{reply}")



        history.append({"role": "user", "content": user_input})

        history.append({"role": "assistant", "content": reply})



if __name__ == "__main__":

    main()

