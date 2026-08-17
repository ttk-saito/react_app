export default function AboutReactPage() {
  return (
    <section className="guide-page">
      <p className="eyebrow">DEVELOPER GUIDE / REACT</p>
      <h1>About React</h1>
      <p className="guide-lead">
        このページでは、Next.js（React）でページを追加し、プロジェクト画像と表示テキストを更新する基本手順をまとめます。
      </p>

      <section className="guide-section">
        <p className="guide-number">01</p>
        <div>
          <h2>ページを追加する</h2>
          <p>
            このサイトのメンバーページは <code>app/projects</code>{" "}
            内にあります。メンバー名のフォルダを作り、その中へ{" "}
            <code>page.tsx</code> を置くと個別ページになります。
          </p>
          <pre className="guide-code">{`app/
└── projects/
    └── otagiri/
        └── page.tsx  →  /projects/otagiri`}</pre>
          <p>
            新しいメンバーを追加する場合は、同じ形でフォルダを作ります。続けて{" "}
            <code>app/page.tsx</code> の <code>projects</code> 配列と、
            <code>components/sidebar.tsx</code> の <code>projectItems</code>{" "}
            に同じURLを追加すると、ダッシュボードとサイドバーの両方から移動できます。
          </p>
        </div>
      </section>

      <section className="guide-section">
        <p className="guide-number">02</p>
        <div>
          <h2>PNGを入れ替える</h2>
          <p>
            画像は <code>public/images</code>{" "}
            に置きます。PNGへ変更する場合は、ファイルを配置して{" "}
            <code>app/page.tsx</code> の <code>image</code>{" "}
            を新しいパスに変更します。
          </p>
          <pre className="guide-code">{`// public/images/otagiri.png を置く
image: "/images/otagiri.png",`}</pre>
          <p>
            同じファイル名と拡張子で上書きすれば、コードを変更せず画像だけ差し替えられます。
          </p>
        </div>
      </section>

      <section className="guide-section">
        <p className="guide-number">03</p>
        <div>
          <h2>文字列を修正する</h2>
          <p>
            ダッシュボードのプロジェクト名、担当、タイトルは{" "}
            <code>app/page.tsx</code> の <code>projects</code>{" "}
            配列で変更します。
          </p>
          <pre className="guide-code">{`{
  name: "Otagiri",
  role: "Art Direction",
  title: "Luminous Objects",
}`}</pre>
          <p>
            ヘッダーのサイト名は <code>app/layout.tsx</code>、サイドバーの名前は{" "}
            <code>components/sidebar.tsx</code> で変更できます。
          </p>
        </div>
      </section>
    </section>
  );
}
