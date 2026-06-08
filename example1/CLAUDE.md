# CLAUDE.md — example1

Next.js 16 サンプルプロジェクト。Claude Codeのハンズオン演習用。

## 技術スタック

- **Next.js 16** — App Router、Turbopack（dev/build 両方でデフォルト有効）
- **React 19** — Server Components / Client Components
- **TypeScript 5**
- **ESLint 9** — `eslint-config-next` ベース
- **Vitest 4** — `happy-dom` 環境、カバレッジは `@vitest/coverage-v8`

## ディレクトリ構成

```
src/
├── app/
│   ├── api/
│   │   └── health/
│   │       ├── route.ts        # GET /api/health
│   │       └── route.test.ts   # Vitestテスト
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
└── lib/
    └── types.ts                # 共通型定義（ApiResponse, HealthCheckResponse 等）
```

## 開発コマンド

```bash
npm run dev          # 開発サーバー（http://localhost:3000）
npm run build        # プロダクションビルド
npm start            # プロダクションサーバー
npm run lint         # ESLint
npm test             # Vitest（一回実行）
npm run test:watch   # Vitest（ウォッチモード）
npm run test:ui      # Vitest UI
npm run test:coverage # カバレッジレポート生成
```

## アーキテクチャ上の注意点

- **Server Components がデフォルト**。クライアント側の状態やイベントが必要な場合のみ `"use client"` を先頭に追加する。
- **パスエイリアス**: `@/` は `src/` に解決される（`tsconfig.json` および `vitest.config.ts` で設定済み）。
- **API ルート**: `src/app/api/<name>/route.ts` に配置し、HTTP メソッド名（`GET`, `POST` 等）をエクスポートする。
- **型定義**: 共通の API 型は `src/lib/types.ts` に集約する。

## テスト方針

- テストファイルは対象ファイルと同じディレクトリに `*.test.ts` / `*.test.tsx` で配置する。
- UI コンポーネントのテストには `@testing-library/react` を使う（`render` + `screen.getBy*`）。
- 新しいページを追加したら `vitest.config.ts` の `coverage.include` も更新する。
- `globals: true` のため `describe` / `it` / `expect` のインポート不要。vitest グローバル型と `@testing-library/jest-dom` の型は `src/vitest.d.ts` で宣言済み。

## UI実装方針

- ページ固有の文言・定数は `src/lib/<ページ名>-data.ts` に集約し、コンポーネント内にハードコードしない。
- ページ固有のコンポーネントは `src/app/<route>/_components/` に配置する（複数ページ共有の場合のみ `src/components/` に置く）。
- 外部リンクには必ず `target="_blank" rel="noopener noreferrer"` を付ける。

## 出力言語

**日本語で出力すること**
