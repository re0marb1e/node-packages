# node-packages

给其它 TypeScript 仓共用的 pnpm 包。工作区只挂 `packages/*`。

## 命令

| 命令 | 作用 |
| --- | --- |
| `pnpm install` | 安装依赖 |
| `pnpm lint` | ESLint 与 Prettier |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm test` | 各包测试 |
| `pnpm build` | 各包构建 |
