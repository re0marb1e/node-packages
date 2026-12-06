# node-packages

pnpm workspace，只有 `packages/*`。

- `@libraries/logger` 的 `createLogger` 不读 env。调用方传入 `level`、`nodeEnv`、`service`、`env`、`release`。
- 使用方自己持有进程单例、`LOG_SERVICE` 和 `LOG_MODULES`。
