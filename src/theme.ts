// Дизайн-токены бренда С.О.К. (из docs/Brendbuk_SOK.html, версия 1.0).
// Оранжевый «Слой» — акцент, не больше ~10% площади носителя.

export interface AppFonts {
    /** Основной текст — Golos Text. */
    body: string
    /** Заголовки и цифры — Tektur (срезанные углы). */
    display: string
    /** Технические подписи, слоган, артикулы — JetBrains Mono. */
    mono: string
}

export interface AppColors {
    /** Фон страницы (светлый #EFEDE8 / тёмный #121211). */
    bg: string
    /** Поверхности: карточки, плитки, поля ввода. */
    surface: string
    /** Основной текст и заголовки (тушь). */
    ink: string
    /** Второстепенный текст, подписи. */
    muted: string
    /** Разделители и границы. */
    line: string
    /** Акцент — оранжевый «Слой» #F2661B. */
    accent: string
    /** Полупрозрачный акцент для фонов. */
    accentSoft: string
    /** Полупрозрачный акцент для рамок. */
    accentBorder: string
    /** Графит — фон тёмных носителей #0E0E0D. */
    graphite: string
    /** Бумага — светлый фон и знак на тёмном #F4F2EE. */
    paper: string
    /** Тень для приподнятых элементов. */
    shadow: string
}

export interface AppTheme {
    mode: 'light' | 'dark'
    fonts: AppFonts
    colors: AppColors
}

export const fonts: AppFonts = {
    body: "'Golos Text', 'Segoe UI', system-ui, sans-serif",
    display: "'Tektur', 'Arial Narrow', sans-serif",
    mono: "'JetBrains Mono', ui-monospace, Consolas, monospace",
}

export const lightColors: AppColors = {
    bg: '#EFEDE8',
    surface: '#F8F7F4',
    ink: '#151514',
    muted: '#5F5C56',
    line: '#D8D4CC',
    accent: '#F2661B',
    accentSoft: 'rgba(242, 102, 27, 0.1)',
    accentBorder: 'rgba(242, 102, 27, 0.5)',
    graphite: '#0E0E0D',
    paper: '#F4F2EE',
    shadow: 'rgba(21, 21, 20, 0.08) 0 10px 15px -3px, rgba(21, 21, 20, 0.04) 0 4px 6px -2px',
}

export const darkColors: AppColors = {
    bg: '#121211',
    surface: '#1B1B1A',
    ink: '#F1EEE8',
    muted: '#A8A49C',
    line: '#2E2D2B',
    accent: '#F2661B',
    accentSoft: 'rgba(242, 102, 27, 0.16)',
    accentBorder: 'rgba(242, 102, 27, 0.5)',
    graphite: '#0E0E0D',
    paper: '#F4F2EE',
    shadow: 'rgba(0, 0, 0, 0.45) 0 10px 15px -3px, rgba(0, 0, 0, 0.3) 0 4px 6px -2px',
}

export const lightTheme: AppTheme = {
    mode: 'light',
    fonts,
    colors: lightColors,
}

export const darkTheme: AppTheme = {
    mode: 'dark',
    fonts,
    colors: darkColors,
}
