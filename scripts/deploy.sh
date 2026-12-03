#!/usr/bin/env bash
# 一键部署 psych-test 到你的服务器（隔离部署，不影响其它站点）
# 用法：./scripts/deploy.sh          仅同步代码并重启（依赖未变时用）
#       ./scripts/deploy.sh --deps   依赖变更时在服务器执行 npm ci
#
# 需要的环境变量（可写在 .env 或 shell 中）：
#   DEPLOY_HOST   必填：ssh 目标（别名或 user@host）
#   DEPLOY_USER   可选：ssh 用户（未配置别名时与 host 拼接）
#   SITE_URL      可选：站点地址，仅用于完成提示打印
set -euo pipefail

HOST="${DEPLOY_HOST:?需要设置 DEPLOY_HOST（ssh 别名或 user@host）}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEPS=0
[ "${1:-}" = "--deps" ] && DEPS=1

echo "==> [1/4] 构建前端 H5"
( cd "$ROOT/frontend" && npx uni build )

echo "==> [2/4] 同步前端静态 → ${DEPLOY_HOST}:/var/www/psych-test"
rsync -az --delete -e "ssh -o BatchMode=yes" \
  "$ROOT/frontend/dist/build/h5/" "$HOST:/var/www/psych-test/"

echo "==> [3/4] 同步后端源码 → ${DEPLOY_HOST}:/root/psych-test/backend"
rsync -az --delete -e "ssh -o BatchMode=yes" \
  --exclude node_modules --exclude dist --exclude data --exclude .git --exclude .env \
  "$ROOT/backend/" "$HOST:/root/psych-test/backend/"

echo "==> [4/4] 服务器：安装(可选)/构建/重启"
ssh -o BatchMode=yes "$HOST" "cd /root/psych-test/backend \
  && { if [ $DEPS -eq 1 ]; then npm ci --no-audit --no-fund; else echo 'skip npm ci'; fi; } \
  && npm run build \
  && pm2 restart psych-api --update-env \
  && pm2 save"

echo "==> [附] 注册数据库每日备份 cron（幂等）"
ssh -o BatchMode=yes "$HOST" 'BK=/root/psych-test/backend/ops/backup-db.sh; \
  chmod +x "$BK"; \
  ( crontab -l 2>/dev/null | grep -Fv "$BK"; echo "30 4 * * * $BK >> /root/psych-test/backend/data/backups/backup.log 2>&1" ) | crontab -; \
  echo "cron 已注册：每日 04:30 执行备份"'

echo "==> 验证"
sleep 4  # 等待后端重启完成，避免误报
ssh -o BatchMode=yes "$HOST" 'curl -s -o /dev/null -w "backend :3200 login=%{http_code}\n" -X POST http://localhost:3200/api/auth/login -H "Content-Type: application/json" -d "{}"; curl -s -o /dev/null -w "site :8090 =%{http_code}\n" http://localhost:8090/'
echo "✅ 部署完成${SITE_URL:+：$SITE_URL}"
