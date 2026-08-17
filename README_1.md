# React App

Next.jsのフロントエンドとFastAPIのバックエンドで構成された、ポートフォリオ用アプリケーションです。

## 構成

| 区分 | 技術 | ポート |
| --- | --- | --- |
| Frontend | Next.js 16 / React 19 / TypeScript | 3026 |
| Backend | Python 3.12 / FastAPI | 8080 |
| AI | Anthropic Claude または GitHub Models | Backend経由 |

## 必要な環境

### Dockerで開発する場合（推奨）

以下だけをインストールしてください。Node.js・Python・各ライブラリはコンテナ内へ自動でインストールされます。

- Git
- Docker Desktop（Docker Compose v2を含む）

### PCへ直接インストールして開発する場合

- Node.js 22.x とnpm
- Python 3.12
- Git

フロントエンドのライブラリは`frontend/package-lock.json`、バックエンドのライブラリは`backend/requirements.txt`からインストールします。個別に探して入れる必要はありません。

## 初回セットアップ（Docker）

```bash
git clone <このリポジトリのURL>
cd react_app
cp backend/.env.example backend/.env
```

`backend/.env`を開き、使用するAIサービスのキーを設定します。キーを使わない画面確認だけなら空欄のままでも起動できます。

```env
# Claudeを使う場合
ANTHROPIC_API_KEY=ここにAnthropic APIキー
CLAUDE_MODEL=claude-sonnet-4-6

# GitHub Modelsを使う場合
GITHUB_TOKEN=ここにmodels権限付きのGitHub PAT
GITHUB_MODEL=openai/gpt-4.1
```

起動します。

```bash
docker compose up --build
```

- フロントエンド: http://localhost:3026
- FastAPI: http://localhost:8080
- FastAPI Swagger UI: http://localhost:8080/docs

停止する場合は`Ctrl + C`、コンテナを終了する場合は次を実行します。

```bash
docker compose down
```

## ローカル開発（Dockerを使わない場合）

### Frontend

```bash
cd frontend
npm ci
npm run dev -- --port 3026
```

### Backend

別のターミナルで実行します。

```bash
cd backend
python3.12 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --host 127.0.0.1 --port 8080 --reload
```

Windowsでは、仮想環境の有効化コマンドを次に置き換えます。

```powershell
.venv\Scripts\Activate.ps1
```

## AI API

AIリクエストはバックエンドを経由します。APIキーやGitHub PATをNext.js側のソースコードへ書かないでください。

| サービス | エンドポイント | 必須の環境変数 |
| --- | --- | --- |
| Claude | `POST /ai/claude/generate` | `ANTHROPIC_API_KEY`, `CLAUDE_MODEL` |
| GitHub Models | `POST /ai/github-models/generate` | `GITHUB_TOKEN`, `GITHUB_MODEL` |

どちらも同じリクエスト・レスポンス形式です。

```json
{ "message": "アイデアを3つ提案して" }
```

```json
{ "text": "AIからの応答" }
```

## 確認コマンド

```bash
cd frontend
npm run lint
npm run build
```

```bash
cd backend
python3 -m py_compile main.py
```

## 秘密情報の扱い

- `backend/.env`には実際のキーを保存します。
- `.env`はGitの管理対象外です。commit・pushしないでください。
- 共有する設定見本は`backend/.env.example`を使います。実際のキーは絶対に記入しません。
