# node-packages

给其它 TypeScript 仓共用的 pnpm 包。工作区只挂 `packages/*`。

## packages/logger

`@re0marb1e/logger`。进程 logger 工厂，不读 env。调用方传入 `level`、`nodeEnv`、`service`、`env`、`release`。

`nodeEnv` 为 `development` 时彩色 pretty，base 只有 `module: app`。其余环境单行 JSON，带 `service`、`env`、`release`、`module`。`child({ module })` 只改这条子 logger 的 `module`。

```ts
import { createLogger } from '@re0marb1e/logger';

const logger = createLogger({
  level: config.LOG_LEVEL,
  nodeEnv: config.NODE_ENV,
  service: LOG_SERVICE,
  env: config.APP_ENV,
  release: config.VERSION,
});
```

各仓的进程单例、`LOG_SERVICE`、`LOG_MODULES` 留在使用方。

## 命令

| 命令 | 作用 |
| --- | --- |
| `pnpm install` | 安装依赖 |
| `pnpm lint` | ESLint 与 Prettier |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm test` | `@re0marb1e/logger` 的 vitest |
| `pnpm --filter @re0marb1e/logger build` | 产出 `packages/logger/dist` |
