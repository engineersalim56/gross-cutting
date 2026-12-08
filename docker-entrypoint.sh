#!/bin/sh
# A fresh Coolify volume is owned by root: fix ownership, then drop to the app user.
set -e
mkdir -p "${DATA_DIR:-/data}/uploads"
chown -R nextjs:nodejs "${DATA_DIR:-/data}"
exec su-exec nextjs "$@"
