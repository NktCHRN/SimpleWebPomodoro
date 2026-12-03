provider "aws" {
  region = "eu-central-1"
}

data "aws_ami" "ubuntu" {
  most_recent = true

  filter {
    name   = "name"
    values = ["ubuntu/images/hvm-ssd-gp3/ubuntu-resolute-26.04-amd64-server-*"]
  }

  owners = ["099720109477"] # Canonical
}

resource "aws_instance" "lab2_app_server" {
  ami                         = data.aws_ami.ubuntu.id
  instance_type               = "t3.nano"
  vpc_security_group_ids      = [aws_security_group.lab2_sg.id]
  key_name                    = aws_key_pair.lab2_key.key_name
  user_data                   = file("${path.module}/scripts/init.sh")
  user_data_replace_on_change = true

  tags = {
    Name = "Lab2 Instance Nikita"
  }
}

