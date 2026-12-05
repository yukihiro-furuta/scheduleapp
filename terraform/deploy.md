# AWS デプロイ手順

## 前提条件

- AWS CLI 設定済み（`aws configure` または IAM ロール）
- Terraform インストール済み
- Git インストール済み

---

## Step 1: SSH キーペア作成

```bash
cd terraform

aws ec2 create-key-pair \
  --key-name scheduleapp-key \
  --region ap-northeast-1 \
  --query 'KeyMaterial' \
  --output text > scheduleapp-key.pem

# Windows の場合（PowerShell）
icacls scheduleapp-key.pem /inheritance:r /grant:r "$env:USERNAME:R"
```

---

## Step 2: Terraform でインフラ構築

```bash
cd terraform

terraform init
terraform plan    # 変更内容を確認
terraform apply   # 実行（yes で確定）
```

完了すると以下が出力される：

```
Outputs:
public_ip    = "x.x.x.x"
ssh_command  = "ssh -i scheduleapp-key.pem ec2-user@x.x.x.x"
frontend_url = "http://x.x.x.x:3000"
backend_url  = "http://x.x.x.x:3001"
```

---

## Step 3: EC2 にアプリをデプロイ

```bash
# SSH 接続（EC2 の起動完了まで 1〜2 分待つ）
ssh -i scheduleapp-key.pem ec2-user@<public_ip>

# リポジトリをクローン
git clone https://github.com/yukihiro-furuta/scheduleapp.git
cd scheduleapp

# Rails + MySQL を起動
docker compose up -d

# マイグレーション完了を確認（初回は 1 分ほどかかる）
docker compose logs -f backend

# フロントエンドをビルド・起動
cd frontend
npm install
npm run build
npm start &
```

---

## Step 4: アクセス確認

| 画面 | URL |
|---|---|
| フロントエンド | `http://<public_ip>:3000` |
| バックエンド API | `http://<public_ip>:3001/api/events` |

---

## インフラ削除（課金停止）

```bash
cd terraform
terraform destroy    # yes で確定
```

> **注意**: Elastic IP は EC2 停止中でも課金される。使わない時は `terraform destroy` で削除すること。
