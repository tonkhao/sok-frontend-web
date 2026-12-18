import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
    devtools: {
        // Remove this `apply` property to enable devtools for build as well
        apply: 'serve',
    },
    plugins: [react()],
    resolve: {
        alias: {
            // UI-кит разрабатывается рядом и подключается по path-алиасу без сборки.
            '@tonkhao/ui-kit': fileURLToPath(
                new URL('../ui-kit/src/index.ts', import.meta.url),
            ),
        },
    },
    server: {
        // Стартовый порт dev-сервера.
        port: 5173,
        // Если 5173 занят — Vite автоматически попробует 5174, 5175 и т.д.
        // strictPort: true заставил бы упасть с ошибкой вместо перехода на следующий порт.
        strictPort: false,
        fs: {
            // Разрешаем dev-серверу отдавать файлы из соседней папки ui-kit.
            allow: ['..'],
        },
    },
})
