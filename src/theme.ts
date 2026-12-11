export interface AppFonts {
    sans: string
    heading: string
    mono: string
}

export interface AppColors {
    text: string
    textHeading: string
    bg: string
    border: string
    codeBg: string
    accent: string
    accentBg: string
    accentBorder: string
    socialBg: string
    shadow: string
}

export interface AppTheme {
    mode: 'light' | 'dark'
    fonts: AppFonts
    colors: AppColors
}

export const fonts: AppFonts = {
    sans: "system-ui, 'Segoe UI', Roboto, sans-serif",
    heading: "system-ui, 'Segoe UI', Roboto, sans-serif",
    mono: 'ui-monospace, Consolas, monospace',
}

export const lightColors: AppColors = {
    text: '#6b6375',
    textHeading: '#08060d',
    bg: '#fff',
    border: '#e5e4e7',
    codeBg: '#f4f3ec',
    accent: '#aa3bff',
    accentBg: 'rgba(170, 59, 255, 0.1)',
    accentBorder: 'rgba(170, 59, 255, 0.5)',
    socialBg: 'rgba(244, 243, 236, 0.5)',
    shadow: 'rgba(0, 0, 0, 0.1) 0 10px 15px -3px, rgba(0, 0, 0, 0.05) 0 4px 6px -2px',
}

export const darkColors: AppColors = {
    text: '#9ca3af',
    textHeading: '#f3f4f6',
    bg: '#16171d',
    border: '#2e303a',
    codeBg: '#1f2028',
    accent: '#c084fc',
    accentBg: 'rgba(192, 132, 252, 0.15)',
    accentBorder: 'rgba(192, 132, 252, 0.5)',
    socialBg: 'rgba(47, 48, 58, 0.5)',
    shadow: 'rgba(0, 0, 0, 0.4) 0 10px 15px -3px, rgba(0, 0, 0, 0.25) 0 4px 6px -2px',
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
