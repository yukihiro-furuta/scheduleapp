# scheduleapp

個人利用向けのスケジュール管理アプリ。  
カレンダービューとリストビューでイベントを視覚的に管理し、ステータス（予定 / 進行中 / 完了）で進捗を追跡できる。

---

## スクリーンショット

### カレンダー画面
![カレンダー画面](DOCS/images/screenshot-calendar.jpg)

### スケジュールリスト画面
![スケジュールリスト画面](DOCS/images/screenshot-list.jpg)

### スケジュール新規登録画面
![スケジュール新規登録画面](DOCS/images/screenshot-form.jpg)

### 既存スケジュール編集画面
![既存スケジュール編集画面](DOCS/images/screenshot-edit.jpg)

---

## 技術スタック

| レイヤー | 技術 | バージョン |
|---|---|---|
| フロントエンド | Next.js + TypeScript | 15.x / 5.x |
| バックエンド | Ruby on Rails | 7.2 / Ruby 3.3 |
| データベース | MySQL | 8.4 |
| コンテナ | Docker Compose | — |

詳細は [DOCS/tech-stack.md](DOCS/tech-stack.md) を参照。

---

## クイックスタート

### 前提条件

- Docker Desktop
- Node.js（npm 付属）

### 1. リポジトリをクローン

```bash
git clone https://github.com/yukihiro-furuta/scheduleapp.git
cd scheduleapp
```

### 2. DB + バックエンドを起動

```bash
docker compose up -d
```

MySQL が `localhost:3306`、Rails が `localhost:3001` で起動する。  
初回起動時にマイグレーションとシードデータが自動で適用される。

### 3. フロントエンドを起動

```bash
cd frontend
npm install
npm run dev
```

`http://localhost:3000` でアプリにアクセスできる。

> **ポートが競合している場合**  
> ポート番号は変更せず、占有プロセスを停止してから起動すること。  
> 詳細は [CLAUDE.md](CLAUDE.md) の「ポート競合時の必須手順」を参照。

---

## API

バックエンドが提供する REST API の概要：

| メソッド | エンドポイント | 説明 |
|---|---|---|
| GET | `/api/events` | イベント一覧取得 |
| GET | `/api/events/{id}` | イベント単件取得 |
| POST | `/api/events` | イベント作成 |
| PUT | `/api/events/{id}` | イベント更新 |
| DELETE | `/api/events/{id}` | イベント削除 |

詳細は [DOCS/api-design.md](DOCS/api-design.md) を参照。

---

## ディレクトリ構成

```
scheduleapp/
├── backend/                  # Ruby on Rails バックエンド（Docker）
│   ├── app/
│   │   ├── controllers/api/  # API コントローラー
│   │   └── models/           # Active Record モデル
│   ├── config/               # ルーティング・DB設定
│   ├── db/migrate/           # Rails マイグレーション
│   └── Dockerfile
├── frontend/                 # Next.js フロントエンド（ローカル）
│   └── src/app/              # App Router ページ・コンポーネント
├── docker/mysql-init/        # MySQL 初期化 SQL
├── DOCS/                     # 設計ドキュメント
├── CLAUDE.md                 # Claude Code 開発ルール
└── docker-compose.yml        # DB + バックエンド コンテナ定義
```

---

## ドキュメント

| ドキュメント | 内容 |
|---|---|
| [要件定義書](DOCS/requirements.md) | プロジェクト概要・スケジュール・成功基準 |
| [機能要件定義書](DOCS/functional-spec.md) | ユーザーストーリー・CRUD仕様・受け入れ条件 |
| [画面設計書](DOCS/screen-design.md) | 画面一覧・画面遷移・ワイヤーフレーム |
| [データ設計書](DOCS/data-design.md) | ER図・テーブル定義・バリデーション |
| [API設計書](DOCS/api-design.md) | REST API エンドポイント・リクエスト/レスポンス仕様 |
| [技術スタック](DOCS/tech-stack.md) | 採用技術・バージョン・選定理由 |
| [非機能要件](DOCS/non-functional.md) | テスト方針・リスク管理・用語集 |

---

## 開発フロー

1. GitHub Issue を作成する
2. `feature/issue-{番号}-{説明}` ブランチを切る
3. 実装・コミット（Conventional Commits 形式）
4. PR を作成し `main` にマージする（`main` への直接 push 禁止）

詳細は [CLAUDE.md](CLAUDE.md) を参照。
