/**

 * Qwen API 调用示例 - 代码生成助手

 */



const axios = require("axios");

require("dotenv").config();



const API_KEY = process.env.BAILIAN_API_KEY;

const BASE_URL = "https://dashscope.aliyuncs.com/compatible-mode/v1";

const MODEL = "qwen3.5-plus";



/**

 * 调用 Qwen API

 * @param {string} prompt 用户提示

 * @param {Array} history 对话历史

 * @returns {Promise<string>} AI 回复

 */

async function callQwen(prompt, history = []) {

  if (!API_KEY) {

    throw new Error("未检测到 BAILIAN_API_KEY，请检查 .env 文件");

  }



  const messages = [

    ...history,

    { role: "user", content: prompt }

  ];



  try {

    const response = await axios.post(

      `${BASE_URL}/chat/completions`,

      {

        model: MODEL,

        messages: messages,

        max_tokens: 2048,

        stream: false

      },

      {

        headers: {

          Authorization: `Bearer ${API_KEY}`,

          "Content-Type": "application/json"

        },

        timeout: 30000

      }

    );



    return response.data.choices[0].message.content;

  } catch (error) {

    if (error.response) {

      throw new Error(`API 请求失败: ${error.response.status} ${JSON.stringify(error.response.data)}`);

    }

    throw new Error(`API 请求失败: ${error.message}`);

  }

}



/**

 * 演示代码生成

 */

async function generateCode() {

  console.log("=".repeat(50));

  console.log("Qwen 代码生成助手");

  console.log("=".repeat(50));



  const prompt = `

请生成一个 Python 函数，功能是：

1. 接收一个整数列表

2. 返回其中的最大值

3. 添加必要的错误处理

  `.trim();



  console.log("\n需求如下：\n");

  console.log(prompt);

  console.log("\nQwen 正在生成代码...\n");



  try {

    const code = await callQwen(prompt);

    console.log("Qwen 返回的代码：\n");

    console.log(code);

  } catch (error) {

    console.error("错误：", error.message);

  }

}



generateCode();

