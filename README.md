# void-minimal

[Void](https://void.cloud) の最小構成。`void init` を使わず手書きしたもの。

## 必要なもの

- [Vite+](https://viteplus.dev) (`vp`)
- Node.js 24.22 以上（`package.json` の `devEngines` で 24.22.3 に固定。`vp` が自動で用意する）

## 使い方

```sh
vp install
vp run dev    # http://localhost:5173（--host 付きで LAN / コンテナ外にも公開）
```

| URL            | 内容                                                  |
| -------------- | ----------------------------------------------------- |
| `/`            | ホーム。loader で取得したメッセージを表示             |
| `/about`       | 静的ページ                                            |
| `/users/1`     | パスパラメータ付きページ。存在しない id は 404 ページ |
| `/api/hello`   | `{"message":"Hello from Void"}`                       |
| `/api/users/1` | `{"id":"1","name":"Ada"}`。存在しない id は 404       |

```sh
vp check      # フォーマット・lint・型チェック
vp build
```

## 構成

| ファイル                              | 役割                                                                        |
| ------------------------------------- | --------------------------------------------------------------------------- |
| `routes/api/hello.ts`                 | `GET /api/hello`。ファイルパスがそのまま URL になる                         |
| `routes/api/users/[id].ts`            | `GET /api/users/:id`。パスパラメータは valibot のスキーマで検証して受け取る |
| `src/hello.ts` / `src/users.ts`       | API とページの両方から使うデータ取得関数                                    |
| `pages/layout.tsx`                    | 全ページ共通のナビゲーション（`Link` と `routeUrl()`）                      |
| `pages/index.tsx` / `index.server.ts` | `/` とその loader                                                           |
| `pages/about.tsx`                     | `/about`                                                                    |
| `pages/users/[id].tsx`                | `/users/:id`                                                                |
| `pages/users/[id].server.ts`          | 上のページの loader と `head`。loader の戻り値がページの props になる       |
| `pages/_not-found.tsx` / `_error.tsx` | 404 ページとエラーページ                                                    |
| `vite.config.ts`                      | `voidPlugin()` と `voidReact()`、`vp check` の型チェック有効化              |
| `void.config.ts`                      | `typedRoutes`、サイト共通の `<head>`、Workers の `compatibility_date`       |
| `tsconfig.json`                       | 自動生成される `.void/tsconfig.json` を継承                                 |
| `pnpm-workspace.yaml`                 | `esbuild` / `workerd` のビルドスクリプトを許可                              |

## 方針

- ページのデータは loader で直接取得する（自分の API を loader から `fetch` しない）
- 型付き `fetch`（`void/client`）は、ボタン操作などブラウザ側から API を呼ぶときに使う（このサンプルでは未使用）
- API の入力（`params` など）は `defineHandler.withValidator()` で検証する
- 動的なリンクは `routeUrl()` で組み立てる

## デプロイ

```sh
vpx void deploy --platform cloudflare
```

Cloudflare アカウントが必要（ローカル開発には不要）。
