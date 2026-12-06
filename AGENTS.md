# AGENTS.md

本文件为在本仓库工作的 AI 代理提供项目指引。

## 项目速览

给其它 TypeScript 仓共用的 pnpm 包。工作区只挂 `packages/*`。

- `@libraries/logger`：`createLogger` 不读 env。调用方传入 `level`、`nodeEnv`、`service`、`env`、`release`。`nodeEnv` 为 `development` 时 pretty，base 只有 `module: app`。其余 JSON，带 `service` / `env` / `release` / `module`。`child({ module })` 只改这条子 logger 的 `module`。安装结果带 `dist` 和 `src`。`development` 入口指向 `src/index.ts`
- 使用方自己持有进程单例、`LOG_SERVICE` 和 `LOG_MODULES`

## 项目结构

```text
node-packages/
└── packages/logger/          # @libraries/logger
    └── src/index.ts          # createLogger；不读 env
```

## 常用命令

| 命令 | 作用 |
| --- | --- |
| `pnpm install` | 装依赖 |
| `pnpm typecheck` / `pnpm lint` | 静态检查 |
| `pnpm test` | 递归跑各包测试 |
| `pnpm --filter @libraries/logger build` | 产出 `packages/logger/dist` |

## 关键约定

- **logger 不读 env**：`packages/logger` 不读 `process.env`。进程单例和 `LOG_SERVICE` 留在使用方。
- **安装时编译**：`packages/logger` 的 tsconfig 自带编译选项，不引用仓库根。`prepare` 跑 `tsc -p tsconfig.build.json`，产出 `dist`。git 依赖只取出这个目录。
- **版本**：每个包单独打 tag，前缀是包目录名。`packages/logger` 的 `0.1.2` 对应 `logger@0.1.2`。tag 打出后不移动。
- **提交说明**：Conventional Commits。`commitlint` 使用 `@commitlint/config-conventional`。
- **内容改动分级**：说明书要你明确同意才改，底座先想清楚，业务可直接改。名单见 [`.claude/rules/edit-policy.md`](.claude/rules/edit-policy.md)。
