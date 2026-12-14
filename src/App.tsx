import { NavLink } from 'react-router'
import styled from 'styled-components'
import Router from './Router/Router'

function App() {
    return (
        <>
            <Nav>
                <StyledNavLink to="/" end>
                    О нас
                </StyledNavLink>
                <StyledNavLink to="/portfolio">Услуги</StyledNavLink>
                <StyledNavLink to="/form">Заявка</StyledNavLink>
                <StyledNavLink to="/contacts">Контакты</StyledNavLink>
            </Nav>
            <ContentBlock>
                <Router />
            </ContentBlock>
        </>
    )
}

export default App

const Nav = styled.nav`
    display: flex;
    gap: 24px;
    padding: 20px 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.line};
`

const StyledNavLink = styled(NavLink)`
    color: ${({ theme }) => theme.colors.muted};
    text-decoration: none;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-weight: 600;
    font-size: 13px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    transition: color 0.15s ease;

    &:hover {
        color: ${({ theme }) => theme.colors.ink};
    }

    &.active {
        color: ${({ theme }) => theme.colors.accent};
    }
`

const ContentBlock = styled.main`
    display: grid;
    gap: 32px;
    padding: 32px 0;
`
