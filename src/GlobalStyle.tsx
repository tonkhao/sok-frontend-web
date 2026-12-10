import { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  :root {
    font: 18px/145% ${({ theme }) => theme.fonts.sans};
    letter-spacing: 0.18px;
    color-scheme: ${({ theme }) => theme.mode};
    color: ${({ theme }) => theme.colors.text};
    background: ${({ theme }) => theme.colors.bg};
    font-synthesis: none;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;

    @media (max-width: 1024px) {
      font-size: 16px;
    }
  }

  body {
    margin: 0;
  }

  #root {
    width: 1126px;
    max-width: 100%;
    margin: 0 auto;
    text-align: center;
    border-inline: 1px solid ${({ theme }) => theme.colors.border};
    min-height: 100svh;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
  }

  h1,
  h2 {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-weight: 500;
    color: ${({ theme }) => theme.colors.textHeading};
  }

  h1 {
    font-size: 56px;
    letter-spacing: -1.68px;
    margin: 32px 0;

    @media (max-width: 1024px) {
      font-size: 36px;
      margin: 20px 0;
    }
  }

  h2 {
    font-size: 24px;
    line-height: 118%;
    letter-spacing: -0.24px;
    margin: 0 0 8px;

    @media (max-width: 1024px) {
      font-size: 20px;
    }
  }

  p {
    margin: 0;
  }

  code {
    font-family: ${({ theme }) => theme.fonts.mono};
    display: inline-flex;
    border-radius: 4px;
    color: ${({ theme }) => theme.colors.textHeading};
    font-size: 15px;
    line-height: 135%;
    padding: 4px 8px;
    background: ${({ theme }) => theme.colors.codeBg};
  }
`
