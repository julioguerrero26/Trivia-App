#!/usr/bin/env bash
# ==============================================================================
# Script de Restauración de Base de Datos
# Uso: ./scripts/restore.sh [archivo_respaldo.sql.gz]
# ==============================================================================

set -euo pipefail

if [ "$#" -ne 1 ]; then
  echo "Uso: $0 <ruta_al_archivo_respaldo.sql.gz>"
  exit 1
fi

BACKUP_FILE="$1"

if [ ! -f "$BACKUP_FILE" ]; then
  echo "Error: El archivo $BACKUP_FILE no existe."
  exit 1
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKEND_DIR="$(dirname "$SCRIPT_DIR")"

if [ -f "$BACKEND_DIR/.env" ]; then
  export $(grep -v '^#' "$BACKEND_DIR/.env" | xargs -d '\n')
fi

DB_NAME="${DB_NAME:-trivia_app}"
DB_USER="${DB_USER:-postgres}"
DB_HOST="${DB_HOST:-localhost}"
DB_PORT="${DB_PORT:-5432}"

echo "Restaurando base de datos desde $BACKUP_FILE..."

if [ -n "${DATABASE_URL:-}" ]; then
  gunzip -c "$BACKUP_FILE" | psql "$DATABASE_URL"
else
  PGPASSWORD="${DB_PASSWORD:-password}" gunzip -c "$BACKUP_FILE" | psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" "$DB_NAME"
fi

echo "✅ Restauración completada exitosamente."

