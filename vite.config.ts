import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
    devtools: {
        // Remove this `apply` property to enable devtools for build as well
        apply: 'serve',
    },
    plugins: [react()],
    server: {
        // Стартовый порт dev-сервера.
        port: 5173,
        // Если 5173 занят — Vite автоматически попробует 5174, 5175 и т.д.
        // strictPort: true заставил бы упасть с ошибкой вместо перехода на следующий порт.
        strictPort: false,
    },
})
