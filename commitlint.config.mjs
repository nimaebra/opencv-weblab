export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'header-max-length': [2, 'always', 100],
    'scope-enum': [
      1,
      'always',
      ['web', 'ui', 'engine', 'pipeline', 'dx', 'deps', 'design', 'a11y', 'docs', 'ci', 'tests'],
    ],
  },
};
