terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.74"
    }
  }

  required_version = ">= 1.17"

  backend "s3" {
    bucket       = "simplewebpomodoro-terraform-state"
    key          = "lab2/terraform.tfstate"
    region       = "eu-central-1"
    encrypt      = true
    use_lockfile = true
  }
}
