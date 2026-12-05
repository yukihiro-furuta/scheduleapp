output "public_ip" {
  value       = aws_eip.app.public_ip
  description = "EC2 のパブリック IP アドレス"
}

output "ssh_command" {
  value       = "ssh -i scheduleapp-key.pem ec2-user@${aws_eip.app.public_ip}"
  description = "SSH 接続コマンド"
}

output "frontend_url" {
  value       = "http://${aws_eip.app.public_ip}:3000"
  description = "フロントエンド URL"
}

output "backend_url" {
  value       = "http://${aws_eip.app.public_ip}:3001"
  description = "バックエンド API URL"
}
