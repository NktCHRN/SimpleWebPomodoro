output "instance_id" {
  description = "EC2 instance ID"
  value       = aws_instance.lab2_app_server.id
}

output "public_ip" {
  description = "EC2 public IP address"
  value       = aws_instance.lab2_app_server.public_ip
}

output "application_url" {
  description = "Application URL"
  value       = "http://${aws_instance.lab2_app_server.public_ip}"
}