# 第6回演習: filesystem MCP サーバー接続テスト (Set A)

このディレクトリは、MCP (Model Context Protocol) の **Set A (filesystem 単体・キー不要)** 演習用ディレクトリです。

## 📋 概要
`@modelcontextprotocol/server-filesystem` を使用して、AIツールにローカルディレクトリの読み書き権限を付与します。

## ⚙️ 接続方法
以下の設定を、お使いの AI クライアントの設定ファイル（例: `.mcp.json`）に記述します。

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "C:\\Users\\25B2804\\Downloads\\講義資料共有\\講義資料共有\\course6"
      ]
    }
  }
}
```

## 🔍 受入テスト基準 (Acceptance Criteria)
1. AI がこのフォルダ内のファイル一覧を取得できること。
2. AI がこの `course6/README.md` の内容を読み込めること。
3. AI が `course6/` 配下に新しくファイルを自動作成できること。
