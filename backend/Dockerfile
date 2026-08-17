FROM python:3.12-slim

WORKDIR /app

# 依存関係だけ先にコピーしてインストール(キャッシュを効かせるため)
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# アプリ本体をコピー
COPY . .

EXPOSE 8000

# --reload はホットリロード用(開発時のみ推奨)
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]
