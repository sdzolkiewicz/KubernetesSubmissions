#!/usr/bin/env sh

INFRA_DIR="infrastructure"
# APP_DIRS="log_output/manifests ping-pong_application/manifests"
APP_DIRS="the_project/manifests"
NODE="k3d-k3s-default-agent-0"
HOST_PATH="/tmp/kube"

cd "$(dirname "$0")"

if [ "${1:-}" = "delete" ]; then
  echo "Deleting applications"
  for d in $APP_DIRS; do kubectl delete -f "$d" --ignore-not-found; done
  echo "Deleting infra"
  kubectl delete -f "$INFRA_DIR" --ignore-not-found
  exit 0
fi

echo "Creating $HOST_PATH on node $NODE"
docker exec "$NODE" mkdir -p "$HOST_PATH"

echo "Applying infra ($INFRA_DIR)"
kubectl apply -f "$INFRA_DIR"

echo "Applying applications"
for d in $APP_DIRS; do
  kubectl apply -f "$d"
done