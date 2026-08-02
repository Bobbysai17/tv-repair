module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-enum': [2, 'always', [
      'jobs', 'inventory', 'billing', 'notify', 'ai', 'gateway',
      'web', 'mobile', 'infra', 'ci', 'docs',
    ]],
  },
};
