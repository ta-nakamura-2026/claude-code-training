---
description: example1（Next.js 16）プロジェクトのコードレビューを実行する
argument-hint: "[ファイルまたはディレクトリのパス（省略時は未コミット変更を対象）]"
allowed-tools:
  - Read
  - Glob
  - Grep
  - Bash
---

# example1 コードレビュー Skill

example1（Next.js 16）プロジェクトのコードをレビューし、以下の観点でチェックします。

## レビュー観点

1. **コード品質** — 可読性・構造・重複・命名
2. **ベストプラクティス** — Next.js 16 / React 19 の推奨パターン（App Router, Server/Client Components, `"use cache"` 等）
3. **セキュリティ** — 機密情報の露出・XSS・インジェクション・不適切な権限
4. **TypeScript型定義** — `any` の乱用・型の欠落・unsafe な型アサーション
5. **テスト** — カバレッジの欠落・テストの品質（Vitest）
6. **ドキュメント** — JSDoc・コメントの適切さ

## 出力フォーマット

結果は以下の4区分で**日本語**で報告します：

- ✅ **良い点** — 適切に実装されている箇所
- ⚠️ **改善提案** — 品質向上のための提案（必須ではない）
- 🚨 **重大な問題** — バグ・セキュリティリスク・型エラーなど修正が必要な箇所
- 💡 **オプション提案** — やってもやらなくてもよい追加改善案

ファイルや行番号は `[ファイル名:行番号](相対パス#L行番号)` 形式でリンクして示します。

## 手順

$ARGUMENTS が指定された場合はそのパス、指定がない場合は未コミットの変更（`git diff HEAD`）を対象とします。

### ステップ 1: 対象ファイルを特定する

引数がある場合:
```
Read または Glob で対象パスのファイル一覧を取得
```

引数がない場合:
```bash
git -C example1 diff HEAD --name-only
git -C example1 diff --cached --name-only
```

### ステップ 2: ファイルを読み込む

`Read` ツールで対象ファイルの内容を取得する。
プロジェクト構成の理解のため、必要に応じて以下も参照:
- `example1/package.json` — 依存関係・スクリプト
- `example1/tsconfig.json` — TypeScript設定
- `example1/vitest.config.ts` — テスト設定
- `example1/src/lib/types.ts` — 共有型定義

### ステップ 3: Next.js 16 固有のチェック

- **Server Components** — `"use client"` が不要な場所に付いていないか
- **App Router** — `page.tsx` / `layout.tsx` / `route.ts` の責務が正しいか
- **ルートハンドラ** — `NextResponse` を使っているか、エラーハンドリングがあるか
- **型安全** — `HealthCheckResponse` 等の共有型を活用しているか
- **`next/image`** — `width`/`height` または `fill` が指定されているか
- **`next/link`** — `<a>` タグを直接使っていないか

### ステップ 4: テストのチェック（Vitest）

- 各 API ルートに対応するテストファイルがあるか
- ハッピーパス・エラーパス両方をカバーしているか
- `describe` / `it` の命名が意図を明確に表しているか

### ステップ 5: レポートを出力する

4区分フォーマットで日本語レポートを出力する。
重大な問題がない場合はその旨を明示する。
