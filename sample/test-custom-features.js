#!/usr/bin/env node

import { spawn } from "child_process";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

function runRequest(request, description) {
  return new Promise((resolve) => {
    const server = spawn("node", ["quote-server.js"], {
      cwd: __dirname,
      stdio: ["pipe", "pipe", "pipe"]
    });

    server.stdin.write(JSON.stringify(request) + "\n");

    server.stdout.on("data", (data) => {
      const response = JSON.parse(data.toString());
      console.log(`\n=== ${description} ===`);
      console.log(JSON.stringify(response, null, 2));
      server.kill();
      resolve();
    });

    server.stderr.on("data", (data) => {
      console.error(`[${description}] Error:`, data.toString());
      server.kill();
      resolve();
    });
  });
}

async function runTests() {
  await runRequest(
    { method: "tools/list" },
    "1. tools/list のテスト (登録ツール一覧)"
  );

  await runRequest(
    {
      method: "tools/call",
      name: "get_quote_by_category",
      arguments: { category: "design" }
    },
    "2. get_quote_by_category のテスト (category: design)"
  );

  await runRequest(
    { method: "resources/list" },
    "3. resources/list のテスト (登録リソース一覧)"
  );

  await runRequest(
    {
      method: "resources/read",
      params: { uri: "quote://all" }
    },
    "4. resources/read のテスト (uri: quote://all)"
  );
}

runTests();
