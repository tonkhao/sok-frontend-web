import type { ReactNode } from 'react'
import { ThemeProvider } from 'styled-components'
import { GlobalStyle } from './GlobalStyle'
import { lightTheme } from './theme'

// Сайт всегда в светлой теме: системную тёмную схему (prefers-color-scheme)
// намеренно не подхватываем, сохраняя корпоративные цвета и типографику
// бренда. Палитра тёмной темы остаётся в theme.ts как задел на будущее.
function AppThemeProvider({ children }: { children: ReactNode }) {
    return (
        <ThemeProvider theme={lightTheme}>
            <GlobalStyle />
            {children}
        </ThemeProvider>
    )
}

export default AppThemeProvider
