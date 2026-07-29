# todo-app

シンプルなToDo管理アプリ

Next.js (App Router) + TypeScript + Tailwind CSS で作られた、タスクの追加・完了チェック・削除だけができるシンプルなToDoアプリです。日本語UIで、データはブラウザの localStorage に保存されます。

## 機能

- タスクの追加
- タスクの完了チェック（オン/オフ）
- タスクの削除

## セットアップ

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000) を開いて確認できます。

## ビルド

```bash
npm run build
npm run start
```

## Vercelへのデプロイ

このリポジトリはNext.jsの標準構成のため、追加設定なしでVercelにデプロイできます。

1. [Vercel](https://vercel.com) にログインし、「New Project」からこのリポジトリをインポート
2. Framework Preset は `Next.js` が自動選択されます
3. そのまま「Deploy」をクリック

Vercel CLIを使う場合:

```bash
npm i -g vercel
vercel
```
