#!/usr/bin/env node

import readline from "readline";

const quotes = [
  {
    text: "貪欲であれ、愚かであり続けよ。",
    category: "mindset"
  },
  {
    text: "シンプルさは究極の洗練である。",
    category: "design"
  },
  {
    text: "コードはユーモアのようなものだ。説明しなければならないなら、それは悪いコードだ。",
    category: "coding"
  },
  {
    text: "まず問題を解決せよ。それからコードを書け。",
    category: "process"
  },
  {
    text: "まず動くようにし、正しくし、速くせよ。",
    category: "process"
  },
  {
    text: "優れたコードを書く最善の方法は、コードを書かないことだ。",
    category: "design"
  },
  {
    text: "テストのないコードは、壊れているのと同じである。",
    category: "coding"
  },
  {
    text: "一人で歩けば速く進める。しかし、みんなで歩けば遠くまで行ける。",
    category: "mindset"
  },
  {
    text: "自動化できるものを手動でやるな。しかし、理解していないものを自動化するな。",
    category: "process"
  },
  {
    text: "完璧とは、これ以上加えるものがないときではなく、これ以上削るものがないときである。",
    category: "design"
  }
];

function getRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex].text;
}

function getQuoteByCategory(category) {
  const filtered = quotes.filter(q => q.category === category);
  if (filtered.length === 0) {
    return `カテゴリ「${category}」の格言が見つかりませんでした。`;
  }
  const randomIndex = Math.floor(Math.random() * filtered.length);
  return filtered[randomIndex].text;
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: false
});

rl.on("line", (input) => {
  try {
    const request = JSON.parse(input);

    if (request.method === "tools/list") {
      console.log(JSON.stringify({
        tools: [
          {
            name: "get_quote",
            description: "Get a random motivational quote about coding, design, or mindset",
            inputSchema: {
              type: "object",
              properties: {},
              required: []
            }
          },
          {
            name: "list_quotes",
            description: "Get all available quotes with their categories",
            inputSchema: {
              type: "object",
              properties: {},
              required: []
            }
          },
          {
            name: "get_quote_by_category",
            description: "Get a random quote from a specific category (mindset, design, coding, process)",
            inputSchema: {
              type: "object",
              properties: {
                category: {
                  type: "string",
                  description: "The category to filter by (mindset, design, coding, process)"
                }
              },
              required: ["category"]
            }
          }
        ]
      }));
    }

    else if (request.method === "tools/call") {
      if (request.name === "get_quote") {
        console.log(JSON.stringify({
          content: [
            {
              type: "text",
              text: getRandomQuote()
            }
          ]
        }));
      }
      
      else if (request.name === "list_quotes") {
        console.log(JSON.stringify({
          content: [
            {
              type: "text",
              text: JSON.stringify(quotes, null, 2)
            }
          ]
        }));
      }

      else if (request.name === "get_quote_by_category") {
        const category = request.arguments?.category;
        console.log(JSON.stringify({
          content: [
            {
              type: "text",
              text: getQuoteByCategory(category)
            }
          ]
        }));
      }
    }

    else if (request.method === "resources/list") {
      console.log(JSON.stringify({
        resources: [
          {
            uri: "quote://all",
            name: "全格言一覧",
            mimeType: "application/json",
            description: "システムに登録されているすべての格言のJSONリストデータ"
          }
        ]
      }));
    }

    else if (request.method === "resources/read") {
      const uri = request.params?.uri || request.uri;
      if (uri === "quote://all") {
        console.log(JSON.stringify({
          contents: [
            {
              uri: "quote://all",
              mimeType: "application/json",
              text: JSON.stringify(quotes, null, 2)
            }
          ]
        }));
      } else {
        console.log(JSON.stringify({
          error: {
            code: -32602,
            message: `Resource not found: ${uri}`
          }
        }));
      }
    }

  } catch (err) {
    console.error("Error:", err);
  }
});