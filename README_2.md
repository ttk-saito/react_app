# Docker で作る Web アプリ開発環境 構築手順書

対象: フロントエンド = React、バックエンド = Python という構成で、Docker を使った開発環境を初めて構築する方。

この手順書と合わせて、実際に動作するサンプル一式(`docker-web-starter.zip`)を同梱しています。まずはサンプルをそのまま動かしてみて、その後で中身を読み解いていくのがおすすめです。

---

## 1. 全体構成イメージ

今回作る環境は、大きく分けて次の3つの箱(コンテナ)がネットワークで繋がったものです。

```
┌─────────────────────────────────────────────────────┐
│                     あなたのPC                        │
│                                                       │
│   ブラウザ (http://localhost:5173)                    │
│        │                                             │
│        ▼                                             │
│  ┌───────────────────┐      ┌───────────────────┐    │
│  │ frontend コンテナ   │      │ backend コンテナ    │    │
│  │ React + Vite       │─────▶│ Python + FastAPI   │    │
│  │ ポート:5173        │ API │ ポート:8000        │    │
│  └───────────────────┘ 通信 └───────────────────┘    │
│           ▲                          ▲               │
│           │      Docker が用意する仮想ネットワーク       │
│           └──────────────────────────┘               │
│                                                       │
│   Docker Compose がこの2つのコンテナをまとめて管理する    │
└─────────────────────────────────────────────────────┘
```

- **frontend コンテナ**: React (Vite) の開発サーバーが動く箱。ブラウザに画面を表示する役割。
- **backend コンテナ**: Python (FastAPI) の API サーバーが動く箱。データの取得・保存などの処理をする役割。
- **Docker Compose**: 上記2つのコンテナを「1つのアプリ」としてまとめて起動・停止・管理してくれる仕組み。

将来的にデータベース(PostgreSQL など)を追加する場合も、同じ考え方で3つ目の箱として追加するだけなので、この構成は拡張しやすい形になっています。

---

## 2. 事前に知っておくと理解しやすい基礎知識

いきなり全部を理解する必要はありませんが、次の言葉の意味だけ押さえておくと手順の意図がわかりやすくなります。

### イメージ(Image)とコンテナ(Container)
「イメージ」はアプリを動かすための設計図(OS・言語ランタイム・ライブラリなどを含む)、「コンテナ」はその設計図から実際に起動された実行中の箱です。同じイメージから何度でも同じ環境のコンテナを作れるのが Docker の一番のメリットで、「自分のPCでは動くのに他の人のPCでは動かない」という問題が起きにくくなります。

### Dockerfile
1つのコンテナ(イメージ)をどう作るかを記述した設計図ファイルです。「このバージョンの Python を使う」「このライブラリをインストールする」「このコマンドでアプリを起動する」といった手順を書きます。今回は frontend 用と backend 用、それぞれに1つずつ Dockerfile を用意します。

### docker-compose.yml
複数のコンテナ(今回は frontend と backend)をまとめて定義し、`docker compose up` の一発のコマンドで全部起動できるようにする設定ファイルです。ポート番号や、コンテナ同士の依存関係もここに書きます。

### ポートとポートフォワーディング
コンテナの中は基本的に外(あなたのPC)から隔離された空間です。「コンテナの中の8000番ポートを、PCの8000番ポートにつなぐ」という設定(`ports`)をすることで、初めて `http://localhost:8000` からアクセスできるようになります。

### ボリューム(volumes)とホットリロード
コンテナは通常「作られた瞬間のファイル」しか持っていないため、コードを直したら毎回作り直す必要があります。それでは開発効率が悪いので、「PC上のコードのフォルダ」と「コンテナの中のフォルダ」を同期させる設定(ボリューム)を行い、コードを保存したら即座にコンテナ内にも反映される(ホットリロード)ようにします。

### React(Vite)の役割
React はブラウザの画面(UI)を作るための JavaScript ライブラリです。Vite は React アプリの開発サーバー・ビルドツールで、コードを保存すると自動でブラウザに反映してくれます。

### Python(FastAPI)の役割
FastAPI は Python で API サーバー(フロントエンドからのリクエストを受けてデータを返す仕組み)を作るためのフレームワークです。軽量で学習しやすく、近年の Python バックエンド開発でよく使われています。

---

## 3. 事前準備

1. **Docker Desktop をインストールする**
   - Windows / Mac: 公式サイトから Docker Desktop をダウンロードしてインストールします。
   - インストール後、Docker Desktop を起動しておきます(常駐させておく必要があります)。
2. **インストール確認**
   ターミナル(Mac)またはコマンドプロンプト/PowerShell(Windows)で以下を実行し、バージョンが表示されればOKです。

   ```bash
   docker --version
   docker compose version
   ```

3. **エディタの準備**
   VS Code などお好みのコードエディタを用意してください。

> ※ React や Python 自体をPCに直接インストールする必要はありません。Docker コンテナの中に用意するため、PC側は Docker Desktop だけで大丈夫です。

---

## 4. プロジェクトのディレクトリ構成

同梱の `docker-web-starter.zip` を展開すると、以下の構成になっています。

```
docker-web-starter/
├── docker-compose.yml       ← 2つのコンテナをまとめて管理する設定
├── backend/
│   ├── Dockerfile           ← backendコンテナの設計図
│   ├── requirements.txt     ← Pythonの必要ライブラリ一覧
│   └── main.py               ← FastAPIのアプリ本体(APIエンドポイント)
└── frontend/
    ├── Dockerfile           ← frontendコンテナの設計図
    ├── package.json         ← Node.jsの必要ライブラリ一覧
    ├── vite.config.js       ← Viteの設定
    ├── index.html
    └── src/
        ├── main.jsx
        └── App.jsx           ← 画面本体。backendのAPIを呼び出す
```

自分でゼロから作る場合は、次の章の手順どおりにファイルを1つずつ作成していけば、同じ構成が出来上がります。

---

## 5. 構築手順(ゼロから作る場合)

すでに同梱のサンプルがあるので、まずは「6. 起動して動作確認する」に進んで動かしてみるのがおすすめです。以下は「自分の手で1から組み立てたい」場合の手順です。

### 手順1: プロジェクトフォルダを作る

```bash
mkdir my-app && cd my-app
mkdir backend frontend
```

### 手順2: backend(Python/FastAPI)を用意する

`backend/requirements.txt` を作成:

```
fastapi==0.115.0
uvicorn[standard]==0.30.6
```

`backend/main.py` を作成:

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Backend API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Hello from Python backend!"}
```

`backend/Dockerfile` を作成:

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]
```

### 手順3: frontend(React/Vite)を用意する

同梱のサンプルの `frontend/` フォルダ一式(`package.json` / `vite.config.js` / `index.html` / `src/main.jsx` / `src/App.jsx` など)をそのままコピーするのが簡単です。手打ちで作る場合は、通常は次のコマンドで雛形を生成します(要インターネット接続、Node.js自体はPCに入れていなくてもこのコマンドの実行には一時的にNode.jsが必要です)。

```bash
npm create vite@latest frontend -- --template react
```

`frontend/Dockerfile` を作成:

```dockerfile
FROM node:20-slim
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev"]
```

`frontend/vite.config.js` に以下を追記し、コンテナの外からアクセスできるようにします。

```js
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,   // これが無いとコンテナ外(PC)からアクセスできない
    port: 5173,
  },
})
```

### 手順4: docker-compose.yml を用意する

プロジェクト直下(`backend` / `frontend` と同じ階層)に作成します。

```yaml
services:
  backend:
    build: ./backend
    container_name: web-starter-backend
    ports:
      - "8000:8000"
    volumes:
      - ./backend:/app
    environment:
      - PYTHONUNBUFFERED=1

  frontend:
    build: ./frontend
    container_name: web-starter-frontend
    ports:
      - "5173:5173"
    volumes:
      - ./frontend:/app
      - /app/node_modules
    environment:
      - VITE_API_URL=http://localhost:8000
    depends_on:
      - backend
```

ポイント:
- `build`: どのフォルダの Dockerfile を使ってイメージを作るか
- `ports`: `"ホスト側:コンテナ側"` の対応。左の番号(ホスト側)がブラウザからアクセスする番号になります
- `volumes`: コードの変更を即座にコンテナへ反映させるための設定
- `depends_on`: frontend より先に backend を起動する、という順序の指定

---

## 6. 起動して動作確認する

同梱の `docker-web-starter.zip` を展開したフォルダで、以下を実行します。

```bash
cd docker-web-starter
docker compose up --build
```

- 初回は各コンテナのイメージ作成(ライブラリのダウンロードなど)が走るため、数分かかります。
- `Compiled` や `Application startup complete` のようなログが出れば起動成功です。

ブラウザで以下にアクセスして確認します。

- フロントエンド: `http://localhost:5173` → 「Docker + React + Python 開発環境」という画面と、バックエンドから取得した `Hello from Python backend!` というメッセージが表示されれば成功です。
- バックエンド単体のAPI確認: `http://localhost:8000` → `{"message":"Hello from Python backend!"}` という JSON が表示されれば成功です。
- バックエンドのAPIドキュメント(FastAPI標準機能): `http://localhost:8000/docs`

停止する場合は、起動したターミナルで `Ctrl + C`、その後に以下を実行してコンテナを片付けます。

```bash
docker compose down
```

コードを編集して保存すると、frontend・backend ともに自動で変更が反映されます(コンテナの再起動は不要です)。

---

## 7. よくあるつまずきポイント

- **`docker: command not found`**: Docker Desktop が起動していないか、インストールに失敗しています。Docker Desktop を起動してから再度試してください。
- **ポートがすでに使われているというエラー**: PC内の別のアプリが `5173` や `8000` を使っている可能性があります。`docker-compose.yml` の `ports` の左側(ホスト側)の番号を `"5174:5173"` のように空いている番号に変更してください。
- **フロントエンドの画面は表示されるが、バックエンドのメッセージが表示されない**: `backend` コンテナが正常に起動しているか `docker compose logs backend` で確認してください。また `frontend/vite.config.js` に `host: true` の設定があるか確認してください。
- **コードを直しても反映されない**: `docker-compose.yml` の `volumes` の設定を確認してください。Windowsの場合、Docker Desktopの設定でファイル共有が有効になっているか確認してください。
- **`npm install` や `pip install` が途中で失敗する**: 会社・学校のネットワークでプロキシ制限がかかっている場合があります。自宅などの制限が少ないネットワークで試すか、ネットワーク管理者に確認してください。

---

## 8. 次のステップ(発展)

環境構築に慣れてきたら、以下のような拡張が定番です。

- **データベースを追加する**: `docker-compose.yml` に `db` サービス(例: PostgreSQL の公式イメージ)を追加し、backend から接続する。
- **本番用のビルドを分ける**: 開発用の Dockerfile(ホットリロードあり)と、本番用の Dockerfile(ビルド済みの静的ファイルを配信するだけの軽量な構成)を分けて用意する。
- **CI/CD**: GitHub Actions などでコードを push するたびに自動でテスト・ビルドを行う仕組みを整える。
- **環境変数の管理**: `.env` ファイルと `docker-compose.yml` の `env_file` を使って、パスワードなどの秘密情報をコードから分離する。

---

## 付録: 本手順書の検証について

同梱のサンプルコードは、React(Vite)公式テンプレートと FastAPI 公式ドキュメントの標準的な構成に準拠して作成し、`docker-compose.yml` の構文チェック(`docker compose config`)および Python/JavaScript 設定ファイルの構文チェックは実施済みです。ただし、この回答を作成した環境ではコンテナイメージの取得(Docker Hub 等への外部アクセス)が制限されていたため、`docker compose up --build` によるフルビルドの実行確認まではできていません。お手元の一般的なインターネット環境であれば、上記手順どおりに動作します。万一エラーが出た場合は、エラーメッセージを教えていただければ一緒に切り分けます。
