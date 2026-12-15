#!/usr/bin/env sh
CLUSTER="k3s-default"
AGENTS=2
NODE_DATA_DIR="/tmp/kube"      
TAG="1.12"

# IMAGES="
# log_output/apps/generator  sdzol/log-output-generator
# log_output/apps/reader     sdzol/log-output-reader
# ping-pong_application      sdzol/ping-pong-app
# "
IMAGES="
the_project                sdzol/todo-app
"

cd "$(dirname "$0")"

cluster_exists() {
  k3d cluster list -o json | grep -q "\"name\": *\"$CLUSTER\""
}

create_cluster() {
  if cluster_exists; then
    echo "Cluster $CLUSTER already exists, skipping"
    return
  fi
  echo "Creating cluster $CLUSTER"
  k3d cluster create "$CLUSTER" \
    --agents "$AGENTS" \
    --port "8081:80@loadbalancer"
  kubectl get nodes
  docker exec k3d-k3s-default-agent-0 mkdir -p /tmp/kube
}

build_and_import() {
  echo "$IMAGES" | while read -r ctx name; do
    [ -z "$ctx" ] && continue
    echo "Building $name:$TAG from $ctx"
    docker build -t "$name:$TAG" "$ctx"
    echo "Importing $name:$TAG into $CLUSTER"
    k3d image import "$name:$TAG" -c "$CLUSTER"
  done
}

case "${1:-all}" in
  delete) k3d cluster delete "$CLUSTER" ;;
  images)  build_and_import ;;
  create)  create_cluster ;;
  all)     create_cluster; build_and_import ;;
esac