export default function AboutAiPage() {
  return (
    <section className="guide-page">
      <p className="eyebrow">DEVELOPER GUIDE / AI</p>
      <h1>About AI</h1>
      <p className="guide-lead">
        このアプリでは、Next.jsからFastAPIを経由してAIを呼び出します。APIキーはブラウザへ渡さず、バックエンドの環境変数だけで管理します。
      </p>

      <section className="guide-section">
        <p className="guide-number">01</p>
        <div>
          <h2>APIキーを設定する</h2>
          <p>
            <code>backend/.env</code>{" "}
            を開き、各AIサービスのモデルとキーを設定します。このファイルはGitに含めません。
          </p>
          <pre className="guide-code">{`# Claudeを使う場合
CLAUDE_MODEL=claude-sonnet-4-6
ANTHROPIC_API_KEY=あなたのAPIキー

# GitHub Modelsを使う場合
GITHUB_MODEL=openai/gpt-4.1
GITHUB_TOKEN=あなたのPAT`}</pre>
        </div>
      </section>

      <section className="guide-section">
        <p className="guide-number">02</p>
        <div>
          <h2>FastAPIのAIエンドポイント</h2>
          <p>
            AIサービスごとに入口を分けています。どちらも同じ{" "}
            <code>message</code>{" "}
            形式を受け、FastAPI内部の関数へ文字列を渡して結果を返します。
          </p>
          <pre className="guide-code">{`POST /ai/claude/generate
POST /ai/github-models/generate

// 両方ともリクエストはこの形式
{ "message": "アイデアを3つ提案して" }`}</pre>
          <p>
            モデル名は <code>CLAUDE_MODEL</code> または{" "}
            <code>GITHUB_MODEL</code> から取得します。内部関数は{" "}
            <code>message: str</code> を受け取り、結果の文字列を返します。
          </p>
        </div>
      </section>

      <section className="guide-section">
        <p className="guide-number">03</p>
        <div>
          <h2>フロントエンドから呼び出す</h2>
          <p>
            Next.js側からFastAPIのエンドポイントへPOSTします。キーをフロントエンドへ書かないことが重要です。
          </p>
          <pre className="guide-code">{`const response = await fetch(
  "http://localhost:8080/ai/claude/generate",
  {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: "アイデアを3つ提案して" }),
  },
);

const { text } = await response.json();`}</pre>
        </div>
      </section>
    </section>
  );
}
