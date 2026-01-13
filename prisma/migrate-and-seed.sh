#!/bin/bash

# ============================================
# 命理學習 - Prisma 遷移與種子數據腳本
# 適用於 Vercel / Rocket.net 一鍵部署
# ============================================

set -e  # 遇到錯誤立即退出
set -u  # 使用未定義變量時退出

# 顏色輸出（哥飛推薦：清晰的日誌）
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# 日誌函數
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# 檢查環境變量
check_env() {
    log_info "檢查環境變量..."

    if [ -z "${DATABASE_URL:-}" ]; then
        log_error "DATABASE_URL 環境變量未設置"
        exit 1
    fi

    log_success "環境變量檢查通過"
}

# 生成 Prisma Client
generate_prisma() {
    log_info "生成 Prisma Client..."

    npx prisma generate

    log_success "Prisma Client 生成完成"
}

# 運行數據庫遷移
run_migrations() {
    log_info "運行數據庫遷移..."

    # Vercel 部署模式：使用 prisma migrate deploy
    if [ "${VERCEL:-}" = "true" ] || [ "${VERCEL_ENV:-}" = "production" ] || [ "${VERCEL_ENV:-}" = "preview" ]; then
        log_info "檢測到 Vercel 環境，使用 prisma migrate deploy..."
        npx prisma migrate deploy
    else
        # 本地開發或其他環境
        log_info "檢測到非 Vercel 環境，嘗試運行遷移..."

        # 檢查是否有待處理的遷移
        if npx prisma migrate status 2>/dev/null | grep -q "No pending migrations"; then
            log_warning "沒有待處理的遷移"
        else
            npx prisma migrate deploy
        fi
    fi

    log_success "數據庫遷移完成"
}

# 運行種子數據
run_seed() {
    log_info "運行種子數據..."

    # 檢查是否應該運行種子數據
    # 僅在以下情況運行：
    # 1. 明確設置了 RUN_SEED=true
    # 2. Vercel 首次部署（可以通過環境變量控制）
    # 3. 開發環境

    if [ "${RUN_SEED:-}" = "true" ]; then
        log_info "RUN_SEED=true，運行種子數據..."
        npx prisma db seed
        log_success "種子數據運行完成"
    elif [ "${NODE_ENV:-}" = "development" ]; then
        log_info "開發環境，運行種子數據..."
        npx prisma db seed
        log_success "種子數據運行完成"
    elif [ "${SEED_ON_FIRST_DEPLOY:-}" = "true" ] && [ "${VERCEL_DEPLOYMENT_COUNT:-}" = "1" ]; then
        log_info "首次部署，運行種子數據..."
        npx prisma db seed
        log_success "種子數據運行完成"
    else
        log_warning "跳過種子數據（設置 RUN_SEED=true 以強制運行）"
    fi
}

# 驗證數據庫連接
verify_database() {
    log_info "驗證數據庫連接..."

    # 使用 Prisma 的 db push 驗證連接
    if npx prisma db push --accept-data-loss --skip-generate > /dev/null 2>&1; then
        log_success "數據庫連接正常"
    else
        log_error "數據庫連接失敗"
        exit 1
    fi
}

# 主函數
main() {
    echo ""
    echo "========================================"
    echo "  命理學習 - Prisma 遷移與種子數據腳本"
    echo "  哥飛推薦：一鍵部署配置"
    echo "========================================"
    echo ""

    # 執行步驟
    check_env
    generate_prisma
    verify_database
    run_migrations
    run_seed

    echo ""
    log_success "========================================"
    log_success "  數據庫部署完成！"
    log_success "========================================"
    echo ""
}

# 運行主函數
main "$@"
