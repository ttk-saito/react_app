import os

import requests
from anthropic import APIError, AsyncAnthropic
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 開発用。本番では実際のドメインに絞る
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class GenerateRequest(BaseModel):
    """フロントエンドから受け取る共通のリクエスト形式。"""

    message: str = Field(min_length=1)


class GenerateResponse(BaseModel):
    """フロントエンドへ返す共通のレスポンス形式。"""

    text: str


# -----------------------------------------------------------------------------
# 環境変数取得: 必須設定の値を取得する
# -----------------------------------------------------------------------------
def get_required_env(name: str) -> str:
    """必須の環境変数を取得し、未設定の場合は設定エラーを返す。"""
    value = os.getenv(name)
    if not value:
        raise HTTPException(status_code=500, detail=f"{name} is not configured.")
    return value


# -----------------------------------------------------------------------------
# Claude API: messageを渡して、AIのテキスト応答を返す
# -----------------------------------------------------------------------------
async def generate_with_claude(message: str) -> str:
    """Claudeへmessageを送信し、テキスト応答だけを返す。"""
    client = AsyncAnthropic(api_key=get_required_env("ANTHROPIC_API_KEY"))

    try:
        response = await client.messages.create(
            model=get_required_env("CLAUDE_MODEL"),
            max_tokens=500,
            system="You are a helpful creative assistant. Reply in Japanese.",
            messages=[{"role": "user", "content": message}],
        )
    except APIError as error:
        raise HTTPException(status_code=502, detail="Claude API request failed.") from error

    return "".join(block.text for block in response.content if block.type == "text")


# -----------------------------------------------------------------------------
# GitHub Models API: messageを渡して、AIのテキスト応答を返す
# -----------------------------------------------------------------------------
def generate_with_github_models(message: str) -> str:
    """GitHub Modelsへmessageを送信し、テキスト応答だけを返す。"""
    token = get_required_env("GITHUB_TOKEN")

    try:
        response = requests.post(
            "https://models.github.ai/inference/chat/completions",
            headers={
                "Accept": "application/vnd.github+json",
                "Authorization": f"Bearer {token}",
                "X-GitHub-Api-Version": "2026-03-10",
                "Content-Type": "application/json",
            },
            json={
                "model": get_required_env("GITHUB_MODEL"),
                "messages": [{"role": "user", "content": message}],
            },
            timeout=30,
        )
        response.raise_for_status()
        return response.json()["choices"][0]["message"]["content"]
    except (requests.RequestException, KeyError, IndexError, TypeError) as error:
        raise HTTPException(
            status_code=502,
            detail="GitHub Models API request failed.",
        ) from error


# -----------------------------------------------------------------------------
# ヘルスチェック: APIが起動しているか確認する
# -----------------------------------------------------------------------------
@app.get("/")
def root():
    """APIの稼働確認用メッセージを返す。"""
    return {"message": "Hello World"}

@app.get("/api/health")
def health_check():
    return {"status": "ok"}

# -----------------------------------------------------------------------------
# Claudeエンドポイント: Claude用のAI生成を受け付ける
# -----------------------------------------------------------------------------
@app.post("/ai/claude/generate", response_model=GenerateResponse)
async def generate_claude(request: GenerateRequest):
    """受け取ったmessageをClaudeへ送り、結果を返す。"""
    return {"text": await generate_with_claude(request.message)}


# -----------------------------------------------------------------------------
# GitHub Modelsエンドポイント: GitHub Models用のAI生成を受け付ける
# -----------------------------------------------------------------------------
@app.post("/ai/github-models/generate", response_model=GenerateResponse)
def generate_github_models(request: GenerateRequest):
    """受け取ったmessageをGitHub Modelsへ送り、結果を返す。"""
    return {"text": generate_with_github_models(request.message)}
