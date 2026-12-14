import { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  :root {
    font: 400 16px/1.6 ${({ theme }) => theme.fonts.body};
    color-scheme: ${({ theme }) => theme.mode};
    color: ${({ theme }) => theme.colors.ink};
    background: ${({ theme }) => theme.colors.bg};
    font-synthesis: none;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    min-width: 320px;
    background: ${({ theme }) => theme.colors.bg};
    color: ${({ theme }) => theme.colors.ink};
    font-family: ${({ theme }) => theme.fonts.body};
  }

  #root {
    width: 1126px;
    max-width: 100%;
    margin: 0 auto;
    padding-left: max(16px, env(safe-area-inset-left, 0px));
    padding-right: max(16px, env(safe-area-inset-right, 0px));
    min-height: 100svh;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
  }

  h1,
  h2,
  h3 {
    font-family: ${({ theme }) => theme.fonts.display};
    font-weight: 800;
    color: ${({ theme }) => theme.colors.ink};
    letter-spacing: 0.02em;
    text-wrap: balance;
  }

  h1 {
    font-size: clamp(44px, 8vw, 84px);
    line-height: 1;
    margin: 0 0 16px;
  }

  h2 {
    font-size: clamp(24px, 3.4vw, 32px);
    line-height: 1.15;
    margin: 0 0 8px;
    padding-top: 16px;
    border-top: 1px solid ${({ theme }) => theme.colors.line};
  }

  h3 {
    font-size: 20px;
    line-height: 1.2;
    margin: 0 0 8px;
  }

  p {
    max-width: 66ch;
    margin: 0;
  }

  a {
    color: ${({ theme }) => theme.colors.accent};
    text-underline-offset: 3px;
  }

  ul,
  ol {
    padding-left: 1.2em;
    margin: 0;
  }

  figure {
    margin: 0;
  }

  ::selection {
    background: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.graphite};
  }

  code {
    font-family: ${({ theme }) => theme.fonts.mono};
    display: inline-flex;
    border-radius: 4px;
    color: ${({ theme }) => theme.colors.ink};
    font-size: 15px;
    line-height: 135%;
    padding: 4px 8px;
    background: ${({ theme }) => theme.colors.surface};
  }
`
