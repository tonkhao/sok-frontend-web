import { useEffect, useState, type ReactNode } from 'react'
import { ThemeProvider } from 'styled-components'
import { GlobalStyle } from './GlobalStyle'
import { darkTheme, lightTheme } from './theme'

const darkModeQuery = '(prefers-color-scheme: dark)'

function AppThemeProvider({ children }: { children: ReactNode }) {
    const [isDark, setIsDark] = useState(
        () => window.matchMedia(darkModeQuery).matches,
    )

    useEffect(() => {
        const mediaQuery = window.matchMedia(darkModeQuery)
        const handleChange = (event: MediaQueryListEvent) =>
            setIsDark(event.matches)

        mediaQuery.addEventListener('change', handleChange)
        return () => mediaQuery.removeEventListener('change', handleChange)
    }, [])

    return (
        <ThemeProvider theme={isDark ? darkTheme : lightTheme}>
            <GlobalStyle />
            {children}
        </ThemeProvider>
    )
}

export default AppThemeProvider
