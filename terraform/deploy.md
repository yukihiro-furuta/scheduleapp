# デプロイ手順

## 構成

| サービス | 実行場所 | ポート |
|---------|---------|--------|
| フロントエンド（Next.js） | EC2（本番ビルド） | 3000 |
| バックエンド（Rails） | EC2 Docker | 3001 |
| DB（MySQL） | EC2 Docker | 3306 |

- EC2 パブリック IP: `35.75.52.29`
- PEM キー: `terraform/scheduleapp-key.pem`

---

## 初回デプロイ

```bash
# 1. Terraform でインフラ構築
cd terraform
terraform init
terraform apply

# 2. SSH で EC2 に接続
ssh -i scheduleapp-key.pem ec2-user@35.75.52.29

# 3. リポジトリをクローン
git clone https://github.com/yukihiro-furuta/scheduleapp.git
cd scheduleapp

# 4. バックエンド（Docker）起動
docker compose up -d

# 5. フロントエンドビルド・起動
cd frontend
npm install
npm run build
nohup node_modules/.bin/next start -p 3000 > ~/frontend.log 2>&1 &
```

---

## コード変更後の再デプロイ

mainブランチにマージ後、EC2に反映する手順。

```bash
# 1. ローカルから SSH で接続
ssh -i terraform/scheduleapp-key.pem ec2-user@35.75.52.29

# 2. 最新コードを取得
cd scheduleapp
git pull origin main

# 3. フロントエンドを再ビルド・再起動
cd frontend
npm install
npm run build

# 旧プロセスを停止
kill $(pgrep -f next-server)

# 新プロセスをバックグラウンドで起動
nohup node_modules/.bin/next start -p 3000 > ~/frontend.log 2>&1 &

# 4. バックエンドに変更がある場合は Docker を再起動
cd ..
docker compose down
docker compose up -d
```

---

## 動作確認

```bash
# フロントエンドのログ確認
cat ~/frontend.log

# バックエンドのログ確認
docker compose logs -f backend

# ポート確認
ss -tlnp | grep -E '3000|3001'
```

---

## デプロイ後の再起動手順

デプロイ完了後やサーバーリブート後など、各サービスを個別に再起動したい場合の手順。

### フロントエンド（Next.js）の再起動

```bash
# SSH で EC2 に接続
ssh -i terraform/scheduleapp-key.pem ec2-user@35.75.52.29

# 旧プロセスを停止（起動していない場合はエラーが出るが無視して OK）
kill $(pgrep -f next-server) 2>/dev/null || true

# フロントエンドディレクトリへ移動してバックグラウンドで起動
cd ~/scheduleapp/frontend
nohup node_modules/.bin/next start -p 3000 > ~/frontend.log 2>&1 &

# 起動確認
sleep 2 && ss -tlnp | grep 3000
```

### バックエンド（Rails）の再起動

```bash
cd ~/scheduleapp

# コンテナを再起動（DB は維持したまま Rails のみ再起動したい場合）
docker compose restart backend

# DB ごとフルリスタートしたい場合
docker compose down
docker compose up -d
```

### DB（MySQL）コンテナの再起動

```bash
cd ~/scheduleapp

# DB コンテナのみ再起動
docker compose restart db

# 再起動後にマイグレーションが必要な場合
docker compose exec backend bundle exec rails db:migrate
```

### 全サービスの一括再起動

```bash
cd ~/scheduleapp

# 1. フロントエンドを停止
kill $(pgrep -f next-server) 2>/dev/null || true

# 2. バックエンド + DB を停止
docker compose down

# 3. バックエンド + DB を起動
docker compose up -d

# 4. フロントエンドを起動
cd frontend
nohup node_modules/.bin/next start -p 3000 > ~/frontend.log 2>&1 &
```

### 再起動後の動作確認

```bash
# 各ポートのリッスン確認
ss -tlnp | grep -E '3000|3001|3306'

# フロントエンドのログ確認
tail -f ~/frontend.log

# バックエンドのログ確認
docker compose -f ~/scheduleapp/docker-compose.yml logs -f backend

# コンテナの稼働状態確認
docker compose -f ~/scheduleapp/docker-compose.yml ps
```

---

## SSH 接続コマンド（早見）

```bash
ssh -i terraform/scheduleapp-key.pem ec2-user@35.75.52.29
```
