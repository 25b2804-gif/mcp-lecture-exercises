# Quote Server — MCP サンプル実装

このフォルダは、**MCPサーバーの実装例**です。学生が独自のMCPサーバーを作成する際の参考にしてください。

---

## 📋 概要

`quote-server.js` は、格言（引用文）をランダムに配信するMCPサーバーです。

```
┌─────────────────┐         ┌──────────────────┐
│  Claude Code    │ ←───→   │  quote-server    │
│ (MCPクライアント) │ JSON    │  (MCPサーバー)     │
└─────────────────┘  RPC    └──────────────────┘
```

- **クライアント側** (Claude Code): 「格言をください」というリクエストを送る
- **サーバー側** (quote-server.js): ランダムに格言を返す

---

## 🚀 実行方法

### 1. ファイルの配置

このフォルダ全体を、クライアント(Claude Code)からアクセスできる場所に配置します。

```
~/.claude/mcp-servers/      ← MCPサーバーを置く標準フォルダ（例）
  └── quote-server/
      ├── package.json
      ├── quote-server.js
      └── README.md
```

### 2. クライアント側の設定 (.mcp.json または ~/.claude.json)

Claude Code で quote-server を接続するため、設定ファイルに以下を追加します：

**方法A: `.mcp.json`（プロジェクトローカル）**
```json
{
  "mcpServers": {
    "quote-server": {
      "command": "node",
      "args": ["/path/to/quote-server/quote-server.js"]
    }
  }
}
```

**方法B: `~/.claude.json`（グローバル）**
```json
{
  "mcpServers": {
    "quote-server": {
      "command": "node",
      "args": ["/Users/yourname/.claude/mcp-servers/quote-server/quote-server.js"]
    }
  }
}
```

### 3. Claude Code を再起動

設定を反映させるため、Claude Code を完全に再起動してください。

### 4. AIツールで使用

再起動後、AIツール内で quote-server が使用可能になります：

```
[プロンプト]
「毎日の朝礼で使える格言をひとつください」

[AI応答]
quote-server の get_quote ツールを自動的に呼び出し →
「シンプルさは究極の洗練である。」
```

---

## 🛠️ MCPサーバーの構造

### Tools（ツール）— AIが実行できる操作

```javascript
{
  name: "get_quote",
  description: "格言をランダムに取得",
  inputSchema: { /* パラメータ定義 */ }
}
```

quote-server は現在 **1つのツール** を提供：
- **get_quote**: ランダムな格言を返す

---

## 🔧 拡張例

### 例1: カテゴリ別に格言を取得

現在、quote-server.js のコメント部分（`[拡張]` と書かれた箇所）に、カテゴリ検索の実装例を用意しています。

以下のように実装することで：

```javascript
// ツール定義に追加
{
  name: "get_quote_by_category",
  description: "カテゴリ(mindset, design, coding, process)から格言を取得",
  inputSchema: {
    type: "object",
    properties: {
      category: { type: "string" }
    }
  }
}
```

AIツールは、より細かい検索ができるようになります：

```
「デザインに関する格言をください」
→ get_quote_by_category(category: "design")
→ 「シンプルさは究極の洗練である。」
```

### 例2: 格言に言語属性を追加

```javascript
const quotes = [
  { text: "...", category: "design", language: "ja" },
  { text: "...", category: "design", language: "en" }
];

// get_quote_by_language ツールを追加
```

---

## 📝 学習ポイント

このサンプルを読むことで、以下を学べます：

1. **MCP プロトコルの基本** — `tools/list` と `tools/call` の2つのメソッド
2. **ツール定義の書き方** — `inputSchema` の構造
3. **標準入出力によるRPC** — JSON を使った通信
4. **段階的拡張** — コメントで拡張例を示している

---

## 🎓 課題

1. **基本課題**: 格言を5個以上追加してください
2. **応用課題**: カテゴリ検索機能を実装してください
3. **発展課題**: リソース（Resources）を使って、格言一覧をAIに提示してください

---

## 📚 参考リンク

- [Model Context Protocol 公式](https://modelcontextprotocol.io/)
- [MCP Servers リポジトリ](https://github.com/modelcontextprotocol/servers)
- 講義ノート: `../01_lecture-notes.md`
