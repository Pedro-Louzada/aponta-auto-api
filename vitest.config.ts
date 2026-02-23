import swc from 'unplugin-swc'
import { defineConfig } from 'vitest/config'
import tsConfigPaths from 'vite-tsconfig-paths'

export default defineConfig({
  test: {
    globals: true, // This is for call Vitest methods without importing.
    root: './', // This setting will be apply since the root directory.
  },
  plugins: [
    tsConfigPaths(), // It become possible to use relative paths in our tests files.
    // This is required to build the test files with SWC
    swc.vite({
      // Explicitly set the module type to avoid inheriting this value from a `.swcrc` config file
      module: { type: 'es6' },
    }),
  ],
})
