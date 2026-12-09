/**
 * @file 文件头空行
 * @description 文件头和后面的代码贴在一起时，import 排序会把这块注释当成下一条 import 带走。
 */

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'layout',
    fixable: 'whitespace',
    docs: { description: '文件头 @file 注释与后面的代码之间留空行' },
    schema: [],
    messages: { blank: '文件头注释和代码之间要空一行。' },
  },
  create(context) {
    return {
      Program() {
        const source = context.sourceCode;
        const text = source.getText();
        const header = source
          .getAllComments()
          .find((comment) => comment.type === 'Block' && comment.value.includes('@file'));
        if (!header) {
          return;
        }
        if (text.slice(0, header.range[0]).trim() !== '') {
          return;
        }
        const tail = text.slice(header.range[1]);
        if (tail.trim() === '' || /^\r?\n[ \t]*\r?\n/.test(tail)) {
          return;
        }
        context.report({
          loc: header.loc,
          messageId: 'blank',
          fix(fixer) {
            return fixer.insertTextAfterRange(header.range, '\n');
          },
        });
      },
    };
  },
};
