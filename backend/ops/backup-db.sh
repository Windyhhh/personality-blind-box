#!/usr/bin/env bash
# 心测数据库定时备份：生成带时间戳的 sqlite 快照，滚动保留最近 N 份。
# 用法（服务器上）：/root/psych-test/backend/ops/backup-db.sh
# 由 cron 每日调用（见 deploy.sh 注册逻辑）。
set -euo pipefail

BACKEND_DIR="$(cd "$(dirname "$0")/.." && pwd)"
DB="${BACKEND_DIR}/data/mindtest.sqlite"
BACKUP_DIR="${BACKEND_DIR}/data/backups"
KEEP=14

[ -f "$DB" ] || { echo "数据库不存在: $DB"; exit 0; }
mkdir -p "$BACKUP_DIR"

TS="$(date +%Y%m%d-%H%M)"
DEST="${BACKUP_DIR}/mindtest-${TS}.sqlite"

# 优先用 sqlite3 .backup（在线一致性快照），不可用则回退文件拷贝
if command -v sqlite3 >/dev/null 2>&1; then
  sqlite3 "$DB" ".backup '$DEST'"
else
  cp "$DB" "$DEST"
fi
echo "备份完成: $DEST"

# 滚动清理：仅保留最近 $KEEP 份
ls -1t "${BACKUP_DIR}"/mindtest-*.sqlite 2>/dev/null | tail -n +$((KEEP + 1)) | while read -r old; do
  rm -f "$old" && echo "清理旧备份: $old"
done
