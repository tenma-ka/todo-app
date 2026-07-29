# ToDo App

Next.js (App Router) で作られた、シンプルなToDo管理アプリです。

## 機能

- タスクの追加
- タスクの完了チェック
- タスクの削除

タスクはブラウザの `localStorage` に保存されるため、サーバーやデータベースなしで動作します。

## セットアップ

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000) を開いてください。

## Vercelへのデプロイ

1. このリポジトリを GitHub 等にプッシュします。
2. [Vercel](https://vercel.com/new) でリポジトリをインポートします。
3. フレームワークは自動的に Next.js として検出されるため、設定変更は不要です。
4. 「Deploy」をクリックすればデプロイ完了です。

## 技術スタック

- [Next.js](https://nextjs.org)（App Router）
- TypeScript
- Tailwind CSS
