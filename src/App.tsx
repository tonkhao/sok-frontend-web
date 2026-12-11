import { NavLink, Route, Routes } from 'react-router'
import styled from 'styled-components'
import About from './pages/About'
import Contacts from './pages/Contacts'
import Form from './pages/Form'
import Portfolio from './pages/Portfolio'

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
                <Routes>
                    <Route path="/" element={<About />} />
                    <Route path="/portfolio" element={<Portfolio />} />
                    <Route path="/form" element={<Form />} />
                    <Route path="/contacts" element={<Contacts />} />
                </Routes>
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
