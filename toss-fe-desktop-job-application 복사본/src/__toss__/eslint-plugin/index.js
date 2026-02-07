module.exports = {
    rules: {
      'rules-of-hooks': require('./rule-of-hooks.rule.original.js')({
        /** hook 네이밍에 한글을 포함할 수 있도록 수정합니다 */
        isHookName: (s) => /^use[A-Z0-9ㄱ-ㅎ가-힣_].*$/.test(s),
        isComponentName: (node)  => {
          if (node.type === 'Identifier') {
            return /^[A-Zㄱ-ㅎ가-힣_]/.test(node.name);
          } else {
            return false;
          }
        }
      }).rule()
    }
};


