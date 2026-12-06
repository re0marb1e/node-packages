# @libraries/logger

进程 logger 工厂。不读 env。`level`、`nodeEnv`、`service`、`env`、`release` 由调用方传入。

## 安装

```json
"@libraries/logger": "github:re0marb1e/node-packages#logger@0.1.5&path:/packages/logger"
```

安装时会跑 `prepare` 编译出 `dist`。pnpm 10.26 起要在使用方的 `pnpm-workspace.yaml` 里按仓库地址允许：

```yaml
allowBuilds:
  '@libraries/logger@git+https://github.com/re0marb1e/node-packages.git': true
```

## 用法

```ts
import { createLogger } from '@libraries/logger';

export const logger = createLogger({
  level: config.LOG_LEVEL,
  nodeEnv: config.NODE_ENV,
  service: LOG_SERVICE,
  env: config.APP_ENV,
  release: config.VERSION,
});

logger.info('listening');
logger.child({ module: 'http' }).info('request');
```

进程单例、`LOG_SERVICE` 放在使用方。直接使用返回的 logger 时，`module` 是 `app`。`child({ module })` 只改这条子 logger 的 `module`。

## 输出

`nodeEnv` 为 `development` 时彩色 pretty，时间格式 `HH:MM:ss`。base 只有 `module`。

其余环境单行 JSON，base 带 `service`、`env`、`release`、`module`。`base` 换掉 pino 默认的 `pid` 和 `hostname`。

`level` 原样传给 pino。
