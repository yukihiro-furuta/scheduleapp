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

## SSH 接続コマンド（早見）

```bash
ssh -i terraform/scheduleapp-key.pem ec2-user@35.75.52.29
```
