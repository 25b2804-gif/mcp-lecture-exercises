# 講義ノート｜第6回 MCP (Model Context Protocol) 基礎

---

## 第1コマ

---

## 0. 前回の振り返り（10分）

> **[💡 Facilitator]** 第5回の「ベストプラクティス集約用テンプレート」から、印象的な並行運用ログを1〜2件紹介してから入る。

前回のポイント。

| 概念 | 第5回の学び |
|------|-----------|
| 非同期フロー4フェーズ | 分解 → 委任 → 監視 → 統合 |
| 並行の最大の敵 | 人間のレビュー詰まり / AIの範囲超え |
| 統合の3ゲート | 単体・インターフェース・結合 |
| 観測可能性 | タスクボードで「何が止まっているか」を見える化 |

今日の問い: **「並行でも統合でも、AIが知らない情報・触れない場所がボトルネックになる。その壁をどう取り除くか？」**

---

## 1. なぜエージェントに「目と手」が必要か（20分）

### 素のLLMの3つの限界

| 限界 | 何が起きるか | 例 |
|------|------------|-----|
| **知識カットオフ** | 学習時点以降の情報を知らない | 「2026年5月の最新ライブラリは？」→ 古い答え |
| **コンテキスト窓** | プロジェクト全体を一度に読めない | 大規模リポジトリの構造把握不能 |
| **副作用の不在** | ファイル・API・外部システムを直接触れない | 「このDBに insert して」ができない |

> **[💡 Facilitator]** 学生に「ChatGPT に『今日の天気』を聞いたとき、なぜ答えられないか？」を投げかけて、限界を体感させる。

---

### 解決策の系譜

```
2022: プロンプトに全部貼り付ける（手動）
   ↓
2023: RAG（検索拡張生成）— 関連文書だけ AI に渡す
   ↓
2023: Function calling — AI が「関数呼び出し」をJSONで返す
   ↓
2024: ツールごとに独自実装が乱立（Claude Tool Use, OpenAI Functions, Gemini ...）
   ↓
2024.11: MCP 登場 — AIツール側もサーバー側も**1つの規格**で繋がる
```

> **[💡 Facilitator]** 「USB-C の登場前は機器ごとに違うケーブルが必要だった」のアナロジーが効く。

---

### MCP が解決すること

| MCP 以前 | MCP 以後 |
|---------|---------|
| 各AIツールが独自API | 同じ MCP サーバーが Claude / Codex / Copilot 等で使える |
| ツール提供者が N×M で実装 | 1回作れば全クライアントが使える |
| 設定が複雑（APIキー・SDK・ラッパー） | `mcp.json` に数行追加するだけ |
| 拡張に開発スキル必要 | 既存サーバーをカタログから選ぶだけで拡張 |

> **MCP は「AIのためのUSB-C」** と公式が説明している（Anthropic 2024.11）。

---

## 2. MCP アーキテクチャ（20分）

### 全体像

```
┌─────────────────────────────────────────────────────┐
│                                                     │
│   ┌──────────────┐         ┌────────────────────┐  │
│   │  MCPクライアント│  ←───→  │   MCPサーバー       │  │
│   │  (AIツール側)  │         │  (機能提供側)       │  │
│   └──────────────┘         └────────────────────┘  │
│   Claude Code               filesystem              │
│   Codex / cursor            github / brave-search   │
│   Copilot / cline           postgres / slack ...    │
│                                                     │
└─────────────────────────────────────────────────────┘
```

- **MCPクライアント** = AIツール本体（学生が普段使うもの）
- **MCPサーバー** = 特定の機能（ファイル操作・検索・API呼び出し）を提供する小さなプログラム
- 両者は **JSON-RPC over stdio または HTTP** で会話する

---

### MCP の3つの構成要素

| 要素 | 何を提供するか | 例 |
|------|--------------|-----|
| **Tools（ツール）** | AIが**実行できる操作** | `read_file`, `search_web`, `create_issue` |
| **Resources（リソース）** | AIが**参照できるデータ** | ファイル内容、DBスキーマ、ドキュメント |
| **Prompts（プロンプト）** | サーバー側が**用意したテンプレート** | 「コードレビュー用のフォーマット」 |

> **[💡 Facilitator]** 学生が最初に触るのは Tools。Resources / Prompts は補助なので「あること」だけ覚えてもらえばOK。

---

### 接続の流れ（学生視点）

```
ステップ1: クライアント側の設定ファイルに サーバーを追加
   例: ~/.claude.json / .codex/config.toml / mcp.json

ステップ2: AIツールを再起動

ステップ3: AIが「使えるツール一覧」を自動的に知る

ステップ4: AIが必要に応じて MCP サーバーを呼ぶ
   （ユーザーが明示指示しなくても呼ぶこともある）
```

---

### 設定ファイルの例（Claude Code の場合）

```json
{
  "mcpServers": {
    "brave-search": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-brave-search"],
      "env": {
        "BRAVE_API_KEY": "your-api-key-here"
      }
    },
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_xxxxxxxxxx"
      }
    }
  }
}
```

> **[💡 Facilitator]** APIキーが必要なサーバーと不要なサーバーがある。デモでは GitHub MCP を使うが、学生の演習では個別に選ばせる（キー不要なら memory や sequential-thinking、キー管理を学べるなら brave-search や github も○）。
> github MCP の設定: https://docs.github.com/ja/copilot/how-tos/provide-context/use-mcp-in-your-ide/set-up-the-github-mcp-server
> agy/antigravity MCP の設定: ~/.gemini/antigravity-cli/mcp_config.json , .agents/mcp_config.json

---

### 代表的な MCP サーバー（公式・コミュニティ）

| サーバー | 提供機能 | キー要否 | 用途例 |
|---------|---------|---------|------|
| `filesystem` | ローカルファイル読み書き | 不要 | プロジェクトのコード/設計書を読ませる |
| `brave-search` | Web検索 | 要（Brave API） | 最新情報の取得 |
| `tavily` | Web検索 + 要約 | 要 | リサーチ支援 |
| `github` | リポジトリ操作・Issue/PR | 要（GitHub Token） | コードレビュー・Issue自動化 |
| `playwright` | ブラウザ自動化 | 不要 | スクレイピング・UIテスト |
| `postgres` | DBクエリ | 要（接続文字列） | データ分析 |
| `memory` | 長期記憶 | 不要 | セッション間の情報保持 |
| `sequential-thinking` | 段階的思考補助 | 不要 | 複雑問題の構造化 |

> 公式リスト: https://github.com/modelcontextprotocol/servers

---

## 3. 教員デモ（10分）

> **[💡 Facilitator]** ライブで以下の流れを見せる。8〜10分。

### デモ題材: GitHub MCP サーバーを接続して、リポジトリ情報を取得させる

#### 接続前（MCP なし）

```
[プロンプト]
「このリポジトリの Open な Issue を全部リストアップして」

[AI 応答]
「申し訳ありませんが、私は GitHub API に直接アクセスできません。
GitHub の Web サイトで確認していただくか、情報を貼り付けていただければ分析します。」
```

> **ポイント:** Claude Code に付属する Read / Write ツールはローカルファイルのみ。外部 API（GitHub、Slack など）には アクセスできない。

#### MCP 設定追加

`~/.claude.json` または `mcp.json` に github サーバーを追記し、再起動。

```json
{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_xxxxxxxxxx"
      }
    }
  }
}
```

> **APIキー取得:** GitHub → Settings → Developer settings → Personal access tokens → Generate new token
> - 権限: `repo`, `read:issues` 程度で OK

#### 接続後（同じプロンプト）

```
[AI 応答]
[github.list_issues を呼び出し]
「このリポジトリの Open な Issue は現在 5 件です:
1. #42 — MCP サーバーのエラーハンドリング
2. #39 — 第5回の演習ガイドにタイポ
3. #35 — ファシリテーターガイドの更新
...」
```

> **[💡 Facilitator]** デモのポイント:
> 1. **接続前は「できない」と正直に答える**（Claude Code の限界を明確に）
> 2. **設定追加と再起動**だけで、GitHub が「触れる範囲」に加わる
> 3. AI が **自発的に github.list_issues を選んで呼ぶ**ことに注目させる
> 4. **APIキーの必要性と危険性**（`.gitignore` で保護する重要性）も一緒に示す

---

### デモで見せる「アンチパターン」

| アンチパターン | 何が起きるか | 対策 |
|--------------|-----------|------|
| APIキーを `mcp.json` に平文で貼る + Git にコミット | トークン流出 → GitHub の権限が奪われる | `.env` + `.gitignore` で保護 |
| GitHub トークンに不要な権限を付与 | 最小権限の原則違反（リスク増大） | `repo` / `read:issues` のみに限定 |
| 再起動を忘れる | 設定が反映されない | 設定変更後は必ず IDE/ツール再起動 |
| サーバーを増やし過ぎる | AI が混乱・推論トークン消費増・遅延 | 実際に使うサーバーだけ有効化 |
| スコープを制限しない | アクセス範囲が不必要に広い | 各 MCP サーバーで「どこまで触れるか」を明示 |

---

## まとめ（第1コマ）

| 概念 | キーポイント |
|------|-----------|
| 素のLLMの限界 | 知識カットオフ・コンテキスト窓・副作用なし |
| MCP の役割 | AIツールと外部機能をつなぐ **共通規格** |
| 3要素 | Tools / Resources / Prompts |
| 接続の手順 | 設定追加 → 再起動 → 自動認識 |
| 最大の敵 | キー流出 / 範囲広すぎ / サーバー乱立 |

---

## 第2コマ

第2コマは演習継続（接続前後の出力比較）とグループ活動。
→ [02_exercise-guide.md](./02_exercise-guide.md)、[03_group-activities.md](./03_group-activities.md) を参照。

> **[💡 Facilitator]** 第2コマ開始時にロールローテーションを案内する（1つ右へ）。新レビュアーが比較判定の主役になる。

---

## 参考資料

- [Model Context Protocol 公式](https://modelcontextprotocol.io/) — 仕様・SDK・チュートリアル
- [MCP Servers リポジトリ](https://github.com/modelcontextprotocol/servers) — 公式サーバー一覧
- [Anthropic: Introducing MCP](https://www.anthropic.com/news/model-context-protocol) (2024.11) — 発表記事
- [Awesome MCP Servers](https://github.com/punkpeye/awesome-mcp-servers) — コミュニティ製サーバーカタログ
