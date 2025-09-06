# 多階段構建
FROM node:18-alpine AS builder

# 構建前端
WORKDIR /app/client
COPY client/package*.json ./
RUN npm ci --only=production
COPY client/ ./
RUN npm run build

# 構建後端
FROM node:18-alpine AS server

WORKDIR /app
COPY server/package*.json ./
RUN npm ci --only=production

# 最終鏡像
FROM node:18-alpine

WORKDIR /app

# 安裝 SQLite
RUN apk add --no-cache sqlite

# 複製後端代碼
COPY server/ ./
COPY --from=server /app/node_modules ./node_modules

# 複製前端構建文件
COPY --from=builder /app/client/build ./public

# 創建資料庫目錄
RUN mkdir -p /app/data

# 暴露端口
EXPOSE 5001

# 設置環境變數
ENV NODE_ENV=production
ENV PORT=5001
ENV DATABASE_URL=/app/data/restaurant.db

# 啟動命令
CMD ["node", "server.js"]
