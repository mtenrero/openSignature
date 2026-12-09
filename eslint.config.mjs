import nextVitals from 'eslint-config-next/core-web-vitals'

const config = [
  ...nextVitals,
  {
    // Next 16 replaced `next lint` with the ESLint CLI. eslint-config-next 16 ships
    // eslint-plugin-react-hooks 7, whose React Compiler rules flag patterns that
    // predate them; they stay visible as warnings until that code is refactored.
    rules: {
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/immutability': 'warn',
      'react-hooks/static-components': 'warn',
    },
  },
  {
    // Playwright fixtures receive a `use` callback that is not a React hook.
    files: ['e2e/**'],
    rules: { 'react-hooks/rules-of-hooks': 'off' },
  },
  {
    ignores: ['.next/**', 'node_modules/**', 'coverage/**', 'playwright-report/**', 'test-results/**', 'public/**', 'next-env.d.ts'],
  },
]

export default config
