#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
RUN_DIR="${ROOT_DIR}/.run"
PID_FILE="${RUN_DIR}/server.pid"

HOST="localhost"
DEV_PORT="5173"
PREVIEW_PORT="4173"
SERVER_PID=""

usage() {
  cat <<EOF
Usage: ./run.sh <command>

Commands:
  start | dev      Run Vite dev server in foreground (http://${HOST}:${DEV_PORT}) — Ctrl+C to stop
  preview          Build and run production preview in foreground (http://${HOST}:${PREVIEW_PORT}) — Ctrl+C to stop
  stop             Stop any running server started by run.sh
  build            Run TypeScript check and Vite production build
  clean [--all]    Stop server and clean dist/, .run/, and caches (--all also removes node_modules/)
EOF
}

ensure_deps() {
  if [[ ! -d "${ROOT_DIR}/node_modules" ]]; then
    echo "Installing dependencies..."
    (cd "${ROOT_DIR}" && npm install)
  fi
}

cleanup_on_exit() {
  if [[ -n "${SERVER_PID}" ]] && kill -0 "${SERVER_PID}" 2>/dev/null; then
    echo ""
    echo "Shutting down server (pid=${SERVER_PID})..."
    pkill -TERM -P "${SERVER_PID}" 2>/dev/null || true
    kill -TERM "${SERVER_PID}" 2>/dev/null || true
    wait "${SERVER_PID}" 2>/dev/null || true
  fi
  rm -f "${PID_FILE}"
  echo "Server exited cleanly."
}

start_foreground() {
  local mode="${1:-dev}"
  local port="${DEV_PORT}"
  local npm_cmd="dev"

  if [[ "${mode}" == "preview" ]]; then
    port="${PREVIEW_PORT}"
    npm_cmd="preview"
  fi

  ensure_deps
  mkdir -p "${RUN_DIR}"

  if [[ "${mode}" == "preview" ]]; then
    echo "Building production bundle..."
    (cd "${ROOT_DIR}" && npm run build)
  fi

  trap cleanup_on_exit INT TERM EXIT

  echo "Starting ${mode} server (preferred: http://${HOST}:${port}) — check the 'Local:' URL below if port ${port} is busy."
  echo "Press Ctrl+C to stop the server."
  echo ""

  cd "${ROOT_DIR}"
  npm run "${npm_cmd}" &
  SERVER_PID=$!
  echo "${SERVER_PID}" > "${PID_FILE}"

  wait "${SERVER_PID}"
}

stop_server() {
  if [[ -f "${PID_FILE}" ]]; then
    local pid
    pid="$(cat "${PID_FILE}")"
    if [[ -n "${pid}" ]] && kill -0 "${pid}" 2>/dev/null; then
      echo "Stopping server (pid=${pid})..."
      pkill -TERM -P "${pid}" 2>/dev/null || true
      kill -TERM "${pid}" 2>/dev/null || true
      sleep 0.5
      if kill -0 "${pid}" 2>/dev/null; then
        pkill -KILL -P "${pid}" 2>/dev/null || true
        kill -KILL "${pid}" 2>/dev/null || true
      fi
      echo "Server stopped."
    else
      echo "No running server found."
    fi
    rm -f "${PID_FILE}"
  else
    echo "No running server found."
  fi
}

clean_workspace() {
  local clean_all="${1:-}"
  stop_server

  echo "Cleaning build artifacts and caches..."
  rm -rf \
    "${ROOT_DIR}/dist" \
    "${RUN_DIR}" \
    "${ROOT_DIR}/node_modules/.vite" \
    "${ROOT_DIR}/tsconfig.app.tsbuildinfo" \
    "${ROOT_DIR}/tsconfig.node.tsbuildinfo"

  if [[ "${clean_all}" == "--all" ]]; then
    echo "Removing node_modules/..."
    rm -rf "${ROOT_DIR}/node_modules"
  fi

  echo "Clean complete."
}

CMD="${1:-}"
case "${CMD}" in
  start|dev)
    start_foreground "dev"
    ;;
  preview)
    start_foreground "preview"
    ;;
  stop)
    stop_server
    ;;
  build)
    ensure_deps
    (cd "${ROOT_DIR}" && npm run build)
    ;;
  clean)
    clean_workspace "${2:-}"
    ;;
  -h|--help|help|"")
    usage
    ;;
  *)
    echo "Unknown command: ${CMD}" >&2
    usage
    exit 1
    ;;
esac
