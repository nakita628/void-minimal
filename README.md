# void-minimal

[Void](https://void.cloud) の最小構成。`void init` を使わず手書きしたもの。

## 必要なもの

- [Vite+](https://viteplus.dev) (`vp`)
- Node.js 24.22 以上（`package.json` の `devEngines` で 24.22.3 に固定。`vp` が自動で用意する）

## 使い方

```sh
vp install
vp dev            # http://localhost:5173
vp run dev:host   # LAN / コンテナ外にも公開（--host）
```

| URL            | 内容                                                           |
| -------------- | -------------------------------------------------------------- |
| `/`            | ホーム。loader から `/api/hello` を呼んで表示                  |
| `/about`       | 静的ページ                                                     |
| `/users/1`     | パスパラメータ付きページ。loader から `/api/users/[id]` を呼ぶ |
| `/api/hello`   | `{"message":"Hello from Void"}`                                |
| `/api/users/1` | `{"id":"1","name":"Ada"}`。存在しない id は 404                |

## 構成

| ファイル                        | 役割                                                                         |
| ------------------------------- | ---------------------------------------------------------------------------- |
| `routes/api/hello.ts`           | `GET /api/hello`。ファイルパスがそのまま URL になる                          |
| `routes/api/users/[id].ts`      | `GET /api/users/:id`。`c.req.param("id")` でパスパラメータを読む             |
| `pages/layout.tsx`              | 全ページ共通のナビゲーション（`Link` でクライアント遷移）                    |
| `pages/index.tsx` / `about.tsx` | `/` と `/about`                                                              |
| `pages/users/[id].tsx`          | `/users/:id`                                                                 |
| `pages/*.server.ts`             | 同名ページの loader。戻り値がページの props になる                           |
| `pages/_not-found.tsx`          | 404 ページ                                                                   |
| `vite.config.ts`                | `voidPlugin()` と `voidReact()`                                              |
| `void.config.ts`                | `typedRoutes`（リンク先 URL の型チェック）と Workers の `compatibility_date` |
| `tsconfig.json`                 | 自動生成される `.void/tsconfig.json` を継承                                  |
| `pnpm-workspace.yaml`           | `esbuild` / `workerd` のビルドスクリプトを許可                               |

## デプロイ

```sh
vpx void deploy --platform cloudflare
```

Cloudflare アカウントが必要（ローカル開発には不要）。
