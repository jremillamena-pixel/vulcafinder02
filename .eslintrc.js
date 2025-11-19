module.exports = {
  root: true,
  extends: '@react-native',
  rules: {
    // Adjust rules as needed
    'react-native/no-unused-styles': 'warn',
    'react-native/split-platform-components': 'warn',
    'react-native/no-inline-styles': 'off', // Too many inline styles, turning off for now
    'react-native/no-color-literals': 'off',
    'react-native/no-raw-text': 'off',
    'import/no-extraneous-dependencies': 'off', // Disable this rule as it's not configured properly
    'react/no-unstable-nested-components': 'warn',
  },
};
