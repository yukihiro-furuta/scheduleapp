# 技術スタック

| 項目 | 内容 |
|---|---|
| 作成日 | 2026-11-24 |
| バージョン | 1.0 |
| 関連ドキュメント | [要件定義書](requirements.md) |

---

## 1. Phase 1（バニラJS プロトタイプ）

| 種別 | 技術 | バージョン | 選定理由 |
|---|---|---|---|
| マークアップ | HTML5 | — | 標準仕様。外部依存ゼロ |
| スタイル | CSS3 | — | モバイルファーストで記述。外部フレームワーク不使用 |
| スクリプト | JavaScript | ES2022, Strict mode | 外部ライブラリ不使用でDOMを直接操作。Phase 2 への移行前の動作確認用 |
| データ保存 | localStorage | — | サーバー不要で即起動できる。ブラウザ標準API |
| フォント | Noto Sans JP | — | 日本語表示に最適化されたGoogleフォント |

### 1.1 開発・実行環境

- 追加ツール不要（ブラウザで `index.html` を直接開いて動作）
- 対応ブラウザ: Chrome / Safari / Edge 最新版

---

## 2. Phase 2（フルスタック実装）

### 2.1 フロントエンド

| 種別 | 技術 | バージョン | 選定理由 |
|---|---|---|---|
| フレームワーク | Next.js | **15.x** | App Router によるファイルベースルーティング。SSR/SSG 対応でパフォーマンスに優れる |
| UIライブラリ | React | **19.x** | コンポーネント単位での状態管理に適しており、カレンダーUIのような複雑なUIを構築しやすい |
| 型システム | TypeScript | **5.x** | 型安全性によるバグの早期発見。IDE補完による開発効率向上 |
| スタイル | CSS Modules | — | コンポーネントスコープのスタイルで命名衝突を防止。外部UIライブラリ不使用 |

### 2.2 バックエンド

| 種別 | 技術 | バージョン | 選定理由 |
|---|---|---|---|
| フレームワーク | Ruby on Rails | **7.2** | REST API（APIモード）の構築が容易。Active Record によるDB操作が直感的 |
| 言語 | Ruby | **3.3** | Rails の主要言語。簡潔な記述で高い開発生産性 |
| ORM | Active Record | — | Rails 標準。マイグレーション・バリデーション・クエリ構築を一元管理 |
| DB | MySQL | **8.4** | 高信頼性・高パフォーマンスのリレーショナルDB。Rails との親和性が高い |
| コンテナ | Docker Compose | — | `docker compose up` 一コマンドでDB+バックエンドを同時起動できる |

### 2.3 開発・実行環境

| 項目 | 内容 |
|---|---|
| 必要ツール | Docker Desktop / Node.js |
| フロントエンド起動 | `npm run dev`（Next.js 開発サーバー、ポート **3000**、ローカル実行） |
| バックエンド起動 | `docker compose up -d`（Rails、ポート **3001**、Docker） |
| DB接続先 | `localhost:**3306**` / DB名: `scheduleapp_development`（コンテナ内部ポート: 3306） |

---

## 3. 対応ブラウザ・OS

| 種別 | 対象 |
|---|---|
| OS（PC） | Windows 11 / macOS |
| ブラウザ（PC） | Google Chrome 最新版 / Microsoft Edge 最新版 / Safari 最新版 |
| ブラウザ（スマホ） | iOS Safari / Android Chrome |

---

## 4. スコープ外の技術

以下は本プロジェクトでは使用しない。

| 技術 | 理由 |
|---|---|
| 外部UIライブラリ（MUI, Tailwind等） | スタイルの学習・制御のため手書きCSSを採用 |
| 外部ドラッグ&ドロップライブラリ | HTML5 DnD APIで要件を満たすため |
| Redux / Zustand等状態管理ライブラリ | 単一ユーザーの小規模アプリのためReact標準のstateで十分 |
| GraphQL | RESTで要件を満たすため |
| Vite（単体） | Next.js に内包されたビルド環境を利用するため |
| Spring Boot / Java | Ruby on Rails に移行済み |
| PostgreSQL | MySQL に移行済み |
| Flyway | Rails の ActiveRecord マイグレーションに移行済み |
