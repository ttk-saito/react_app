FROM node:20-slim

WORKDIR /app

# 依存関係だけ先にコピーしてインストール(キャッシュを効かせるため)
COPY package.json package-lock.json* ./
RUN npm install

# アプリ本体をコピー
COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--port", "5173"]