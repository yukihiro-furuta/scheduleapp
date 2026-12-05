# CLAUDE.md — Claude Code 開発ルール

このファイルは Claude Code が必ず守るルールを定義する。

---

## 必須ワークフロー

### ステップ 1: 作業前に GitHub Issue を作成する

**あらゆる変更（機能追加・バグ修正・ドキュメント更新・リファクタリング）を
始める前に、必ず GitHub Issue を作成しなければならない。**

```bash
gh issue create --title "feat: ○○を実装する" --body "..."
```

Issue 番号を記録する（以降のステップで使用）。

---

### ステップ 2: Issue に紐づくブランチを作成する

| プレフィックス | 用途 | 例 |
|--------------|------|----|
| `feature/` | 機能追加 | `feature/issue-12-add-event-api` |
| `fix/` | バグ修正 | `fix/issue-7-fix-date-validation` |
| `docs/` | ドキュメント | `docs/issue-3-update-readme` |
| `chore/` | 依存関係・設定変更 | `chore/issue-15-update-gemfile` |
| `refactor/` | リファクタリング | `refactor/issue-9-extract-service` |
| `test/` | テスト追加・修正 | `test/issue-11-add-unit-tests` |

命名規則: `{プレフィックス}/issue-{Issue番号}-{英語ケバブケース}`

```bash
git checkout -b feature/issue-{番号}-{説明}
```

---

### ステップ 3: main への直接 push は絶対に行わない

```bash
# NG
git push origin main

# OK
git push origin feature/issue-12-add-event-api
```

---

### ステップ 4: 作業完了後は PR を作成してマージする

```bash
gh pr create --title "feat: ○○を実装する" --body "Closes #12"
```

- PR 本文に `Closes #{Issue番号}` を含めて Issue を自動クローズさせる
- マージ後はブランチを削除する

---

## コミットメッセージ規則（Conventional Commits）

```
feat: 機能追加
fix: バグ修正
docs: ドキュメントの変更
chore: ビルド・設定・依存関係の変更
refactor: リファクタリング
test: テストの追加・修正
```

---

## プロジェクト情報

### 技術スタック
- バックエンド: `backend/`（Ruby on Rails 7.2, Ruby 3.3）
- フロントエンド: `frontend/`（Next.js 15, TypeScript）
- データベース: MySQL 8.4（Docker）
- ドキュメント: `DOCS/`

### ポート一覧（変更禁止）

| サービス | ポート | 備考 |
|---------|--------|------|
| バックエンド（Rails） | **3001** | 変更不可 |
| フロントエンド（Next.js） | **3000** | 変更不可 |
| DB（ホスト公開） | **3306** | コンテナ内部は 3306 |

### 開発環境起動
```bash
# DB 起動
docker compose up -d

# バックエンド起動（ポート 3001）
cd backend
bundle install
rails db:create db:migrate db:seed
rails server

# フロントエンド起動（ポート 3000）
cd frontend
npm install
npm run dev
```

DB は `localhost:3306` で公開。

### Ruby のインストール（初回のみ）
Windows では [RubyInstaller](https://rubyinstaller.org/downloads/) から
**Ruby+Devkit 3.3.x** をダウンロードしてインストールする。
インストール後、`ridk install` でネイティブ拡張ビルドツールもセットアップすること。

---

## ポート競合時の必須手順

サーバー起動前に対象ポートが使用中の場合、**ポート番号は変えずに占有プロセスを停止してから起動すること。**
アプリが指定するデフォルトポートは絶対に変更しない。

### Windows（PowerShell）での競合解消手順

```powershell
# 1. 競合プロセスの PID を確認
netstat -ano | findstr :<PORT>

# 2. 該当 PID を強制終了
taskkill /PID <PID> /F

# 3. 解消確認後にサーバーを起動
```

### 具体例（バックエンド 3001 が競合している場合）

```powershell
netstat -ano | findstr :3001
# 出力例: TCP  0.0.0.0:3001  ...  LISTENING  12345
taskkill /PID 12345 /F
cd backend && rails server
```

### ルール

- ポートを変更してサーバーを起動することは禁止。
- 競合プロセスを停止できない場合は、ユーザーに報告して指示を仰ぐ。
- `next.config.ts` の `port` や `config/puma.rb` の `port` を動作確認のために書き換えることは禁止。
