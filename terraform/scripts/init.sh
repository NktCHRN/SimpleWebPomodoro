#!/bin/bash
set -euxo pipefail

# Install Docker
apt-get update
apt-get install -y --no-install-recommends \
  docker.io \
  apparmor \
  ca-certificates

# Ensure Docker is enabled and running
systemctl enable --now docker

# Run SimpleWebPomodoro
docker run -d \
  --name pomodoro \
  -p 80:80 \
  --restart unless-stopped \
  nktchrn/simplewebpomodoro:latest

# Run Watchtower
docker run -d \
  --name watchtower \
  --restart unless-stopped \
  -e DOCKER_API_VERSION=1.44 \
  -v /var/run/docker.sock:/var/run/docker.sock \
  containrrr/watchtower \
  --interval 60
  