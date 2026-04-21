import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: /^@mui\/icons-material\/(.+)/,
        replacement: '@mui/icons-material/esm/$1',
      },
    ],
  },
  optimizeDeps: {
    include: [
      '@mui/material',
      '@mui/icons-material',
      '@popperjs/core',
      '@emotion/react',
      '@emotion/styled',
      '@emotion/cache',
      '@mui/system/colorManipulator',
      '@mui/system/createStyled',
      '@mui/system/createTheme',
      '@mui/system/styleFunctionSx',
      '@mui/system/useThemeProps',
      '@mui/system/useThemeWithoutDefault',
      '@mui/utils/composeClasses',
      '@mui/utils/deepmerge',
      '@mui/utils/generateUtilityClass',
      '@mui/utils/generateUtilityClasses',
      '@mui/utils/HTMLElementType',
      '@mui/utils/refType',
      '@mui/utils/useSlotProps',
      '@mui/material/utils',
      'prop-types',
      'react-is',
      'react-transition-group',
      'hoist-non-react-statics',
    ],
  },
})
