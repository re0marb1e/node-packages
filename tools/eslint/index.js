/**
 * @file 本仓 ESLint 规则
 * @description 只登记本仓自己的规则。每条一个文件。
 */

import fileHeaderBlankLine from './file-header-blank-line.js';

export default {
  rules: {
    'file-header-blank-line': fileHeaderBlankLine,
  },
};
