# ヘルプドキュメント

Backlog から取得したドキュメントを基にした多言語ヘルプサイトです。

## 🌐 対応言語

- 🇯🇵 日本語
- 🇨🇳 简体中文
- 🇬🇧 English

## 🚀 クイックスタート

### 依存関係のインストール

```bash
npm install
```

### Backlog からドキュメントをダウンロード

```bash
npm run download
```

> **注意**: 初回実行前に `.env` ファイルを設定してください。

### ローカルでプレビュー

```bash
npm run docs:dev
```

ブラウザで `http://localhost:5173` を開きます。

### プロダクションビルド

```bash
npm run docs:build
```

ビルド結果は `docs/.vitepress/dist` に出力されます。

## 📝 環境変数の設定

`.env` ファイルを作成し、以下の内容を設定してください:

```env
BACKLOG_API_KEY=your-api-key
BACKLOG_DOMAIN=your-space.backlog.com
```

## 🔄 ワークフロー

### ドキュメントの同期

Backlog から最新のドキュメントを取得します:

```bash
npm run download
```

これは以下を実行します:
1. Backlog API からドキュメントツリーを取得
2. 指定されたドキュメントとその子ドキュメントを再帰的にダウンロード
3. ドキュメント内の画像を自動ダウンロード
4. 画像リンクを相対パスに変換

### GitHub Pages へのデプロイ

main ブランチにプッシュすると、GitHub Actions が自動的にデプロイします:

```bash
git add .
git commit -m "Update docs"
git push origin main
```

## 📁 プロジェクト構造

```
help/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions ワークフロー
├── docs/
│   ├── .vitepress/
│   │   └── config.js           # VitePress 設定
│   ├── images/                 # 画像ディレクトリ(ドキュメントID別)
│   ├── index.md                # 日本語ホーム
│   ├── zh/
│   │   └── index.md            # 中国語ホーム
│   ├── en/
│   │   └── index.md            # 英語ホーム
│   ├── style-manager/          # スタイルマネージャー(日本語)
│   └── components/             # コンポーネント(日本語)
├── scripts/
│   └── download-from-backlog.js  # Backlog ダウンロードスクリプト
├── .env                        # 環境変数(Git 管理外)
└── package.json
```

## 🛠️ 技術スタック

- **[VitePress](https://vitepress.dev/)** - 静的サイトジェネレーター
- **[Backlog API](https://developer.nulab.com/ja/docs/backlog/)** - ドキュメント取得
- **GitHub Pages** - ホスティング
- **GitHub Actions** - CI/CD

## 📚 ドキュメント

- [VitePress 公式ドキュメント](https://vitepress.dev/)
- [Backlog API リファレンス](https://developer.nulab.com/ja/docs/backlog/)

## 🔧 カスタマイズ

### ダウンロード対象ドキュメントの変更

`scripts/download-from-backlog.js` の以下の部分を編集:

```javascript
const TARGET_DOCUMENT_IDS = [
    '019b97b557227b828087d1c03365045c',  // あなたのドキュメントID
    // 追加のドキュメントID...
];

const DOCUMENT_DIR_MAPPING = {
    '019b97b557227b828087d1c03365045c': 'style-manager',
    // ドキュメントIDと保存先ディレクトリのマッピング
};
```

## 📄 ライセンス

MIT
