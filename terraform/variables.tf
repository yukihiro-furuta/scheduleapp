variable "aws_region" {
  description = "AWS リージョン"
  default     = "ap-northeast-1"
}

variable "key_name" {
  description = "EC2 キーペア名"
  default     = "scheduleapp-key"
}

variable "app_name" {
  description = "アプリケーション名（リソース名のプレフィックス）"
  default     = "scheduleapp"
}
