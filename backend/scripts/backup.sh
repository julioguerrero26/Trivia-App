#!/usr/bin/env bash
# ==============================================================================
# Script de Respaldo Automatizado Local (Cron Jobs + pg_dump)
# Cumple con la sección 5.3: Requerimientos de estabilidad del documento del proyecto
# Ejecución recomendada: Semanal vía Cron (ej: 0 3 * * 0)
# ==============================================================================

set -euo pipefail

# Directorios
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKEND_DIR="$(dirname "$SCRIPT_DIR")"
BACKUP_DIR="${BACKUP_DIR:-$BACKEND_DIR/backups}"
LOG_FILE="${BACKUP_DIR}/backup.log"

# Cargar variables de .env si existe
if [ -f "$BACKEND_DIR/.env" ]; then
  # Exportar variables sin comentarios
  export $(grep -v '^#' "$BACKEND_DIR/.env" | xargs -d '\n')
fi

# Configuración de base de datos
DB_NAME="${DB_NAME:-trivia_app}"
DB_USER="${DB_USER:-postgres}"
DB_HOST="${DB_HOST:-localhost}"
DB_PORT="${DB_PORT:-5432}"

# Si DATABASE_URL está definido, extraer parámetros si no fueron provistos
if [ -n "${DATABASE_URL:-}" ]; then
  # Formato: postgresql://USER:PASS@HOST:PORT/DB
  echo "Utilizando DATABASE_URL configurada..."
fi

mkdir -p "$BACKUP_DIR"

TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
FILENAME="trivia_backup_${TIMESTAMP}.sql.gz"
TARGET_FILE="${BACKUP_DIR}/${FILENAME}"

echo "[$(date '+%Y-%m-%d %H:%M:%S')] [INFO] Iniciando respaldo de la base de datos ${DB_NAME}..." >> "$LOG_FILE"

if [ -n "${DATABASE_URL:-}" ]; then
  pg_dump "$DATABASE_URL" | gzip > "$TARGET_FILE"
else
  PGPASSWORD="${DB_PASSWORD:-password}" pg_dump -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" "$DB_NAME" | gzip > "$TARGET_FILE"
fi

FILESIZE=$(du -h "$TARGET_FILE" | cut -f1)
echo "[$(date '+%Y-%m-%d %H:%M:%S')] [SUCCESS] Respaldo generado con éxito: ${TARGET_FILE} (${FILESIZE})" >> "$LOG_FILE"
echo "✅ Respaldo generado: ${TARGET_FILE} (${FILESIZE})"

# Retención: mantener los últimos 4 respaldos semanales (aprox 1 mes)
RETENTION_DAYS=30
find "$BACKUP_DIR" -name "trivia_backup_*.sql.gz" -type f -mtime +$RETENTION_DAYS -delete
echo "[$(date '+%Y-%m-%d %H:%M:%S')] [INFO] Limpieza de respaldos con antigüedad mayor a ${RETENTION_DAYS} días completada." >> "$LOG_FILE"

