import { designSystemResolve } from '@gdg/design-system/vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defaultClientConditions, defineConfig } from 'vite'
import tsconfig from './tsconfig.app.json' with { type: 'json' }

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: designSystemResolve(defaultClientConditions, tsconfig.compilerOptions.customConditions),
})
