/**
 * @file 进程 logger 工厂
 * @description 不读 env。`development`：pretty，base 只有 `module: app`。
 * 其余 JSON，带 `service` / `env` / `release` / `module`。
 * `child({ module })` 盖掉 base 里的 `module`。
 */

import { pino, type Logger as PinoLogger, type LoggerOptions } from 'pino';

/** 调用方传入的 logger。形状按 pino 对齐，pino 实例可以直接传入。 */
export interface Logger {
  trace(obj: object, msg?: string): void;
  debug(obj: object, msg?: string): void;
  info(obj: object, msg?: string): void;
  warn(obj: object, msg?: string): void;
  error(obj: object, msg?: string): void;
  child(bindings: Record<string, unknown>): Logger;
}

export type CreateLoggerOptions = {
  level: string;
  nodeEnv: 'development' | 'production' | 'test';
  service: string;
  env: string;
  release: string;
};

/** 直接使用返回的 logger 时的 `module`。 */
const DEFAULT_MODULE = 'app';

/** development 给人看，其余给采集。`base` 换掉 pino 默认的 pid / hostname。 */
export function loggerOptions(options: CreateLoggerOptions): LoggerOptions {
  const isDevelopment = options.nodeEnv === 'development';
  return {
    level: options.level,
    base: {
      ...(isDevelopment
        ? {}
        : {
            service: options.service,
            env: options.env,
            release: options.release,
          }),
      module: DEFAULT_MODULE,
    },
    transport: isDevelopment
      ? {
          target: 'pino-pretty',
          options: { colorize: true, translateTime: 'SYS:HH:MM:ss' },
        }
      : undefined,
  };
}

export function createLogger(options: CreateLoggerOptions): PinoLogger {
  return pino(loggerOptions(options));
}
