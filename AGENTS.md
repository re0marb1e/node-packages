# AGENTS.md

本文件为在本仓库工作的 AI 代理提供项目指引。

## 项目速览

给其它 TypeScript 仓共用的 pnpm 包。工作区只挂 `packages/*`。

- `@node-packages/logger`：`createLogger` 不读 env。调用方传入 `level`、`nodeEnv`、`service`、`env`、`release`。`development` 时 pretty，base 只有 `module: app`。其余 JSON，带 `service` / `env` / `release` / `module`。`child({ module })` 只改这条子 logger 的 `module`
- 使用方自己持有进程单例、`LOG_SERVICE` 和 `LOG_MODULES`

## 项目结构

```text
node-packages/
└── packages/logger/          # @node-packages/logger
    └── src/index.ts          # createLogger；不读 env
```

## 常用命令

| 命令 | 作用 |
| --- | --- |
| `pnpm install` | 装依赖 |
| `pnpm typecheck` / `pnpm lint` | 静态检查 |
| `pnpm test` | 递归跑各包测试 |
| `pnpm --filter @node-packages/logger build` | 产出 `packages/logger/dist` |

## 关键约定

- **logger 不读 env**：`packages/logger` 不读 `process.env`。进程单例和 `LOG_SERVICE` 留在使用方。
- **提交说明**：Conventional Commits。`commitlint` 使用 `@commitlint/config-conventional`。
- **内容改动分级**：说明书要你明确同意才改，底座先想清楚，业务可直接改。名单见 [`.claude/rules/edit-policy.md`](.claude/rules/edit-policy.md)。
