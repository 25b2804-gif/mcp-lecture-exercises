#!/usr/bin/env node

import { spawn } from "child_process";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// MCPサーバープロセスを起動
const server = spawn("node", ["quote-server.js"], {
  cwd: __dirname,
  stdio: ["pipe", "pipe", "pipe"]
});

// 格言一覧取得リクエスト
const request = {
  method: "tools/call",
  name: "list_quotes"
};

// リクエスト送信
server.stdin.write(JSON.stringify(request) + "\n");

// レスポンス受け取り
server.stdout.on("data", (data) => {
  const response = JSON.parse(data.toString());
  if (response.content && response.content[0]) {
    const quotes = JSON.parse(response.content[0].text);
    console.log("=== 格言一覧 ===\n");
    quotes.forEach((quote, index) => {
      console.log(`${index + 1}. [${quote.category}]`);
      console.log(`   "${quote.text}"\n`);
    });
  }
  server.kill();
});

server.stderr.on("data", (data) => {
  console.error("Error:", data.toString());
});
