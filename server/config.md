# 環境配置說明

## 創建 .env 文件

在 server 目錄下創建 `.env` 文件，內容如下：

```
NODE_ENV=development
PORT=5001
JWT_SECRET=your_super_secret_key_change_in_production_12345
DATABASE_URL=./restaurant.db
FRONTEND_URL=http://localhost:3000
```

## 安裝依賴

```bash
cd server
npm install sqlite3
```

## 初始化資料庫

```bash
npm run init-db
```

## 啟動服務器

```bash
npm start
```
