provider "aws" {
  region = "us-east-1"
}

resource "aws_eks_cluster" "veloz" {
  name     = "veloz-cluster"
  role_arn = "arn:aws:iam::123456789012:role/eks-cluster-role"

  vpc_config {
    subnet_ids = ["subnet-123456", "subnet-654321"]
  }
}
