/**
 * @file createLogger 的 base
 * @description development 只有 module。其余带 service / env / release / module。
 */

import { describe, expect, it } from 'vitest';
import { createLogger, loggerOptions } from './index.js';

const options = {
  level: 'info',
  service: 'node-packages',
  env: 'dev',
  release: 'untagged',
} as const;

describe('createLogger', () => {
  it('development 的 base 只有 module', () => {
    expect(loggerOptions({ ...options, nodeEnv: 'development' }).base).toEqual({ module: 'app' });
  });

  it('test 带 service / env / release / module', () => {
    const logger = createLogger({ ...options, nodeEnv: 'test', env: 'test', level: 'warn' });
    expect(logger.bindings()).toEqual({
      service: 'node-packages',
      env: 'test',
      release: 'untagged',
      module: 'app',
    });
    expect(logger.level).toBe('warn');
  });

  it('child 盖掉 module', () => {
    const logger = createLogger({
      ...options,
      nodeEnv: 'production',
      env: 'sit',
      release: '26.12.01',
    });
    expect(logger.child({ module: 'http' }).bindings()).toEqual({
      service: 'node-packages',
      env: 'sit',
      release: '26.12.01',
      module: 'http',
    });
  });
});
