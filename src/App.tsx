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

const Nav = styled.div`
    display: flex;
    gap: 16px;
    background: silver;
    padding: 20px;
    border: 1px solid red;
`

const StyledNavLink = styled(NavLink)`
    color: inherit;
    text-decoration: none;

    &.active {
        font-weight: 700;
        text-decoration: underline;
    }
`

const ContentBlock = styled.div`
    background: gray;
    padding: 20px;
`
