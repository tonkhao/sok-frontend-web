import { Link } from 'react-router'
import About from './pages/About'
import Contacts from './pages/Contacts'
import Form from './pages/Form'
import Portfolio from './pages/Portfolio'
import styled from 'styled-components'

function App() {
    return (
        <>
            <Nav>
                <Link to="/">О нас</Link>
                <Link to="/portfolio">Услуги</Link>
                <Link to="/form">Контакты</Link>
                <Link to="/contacts">Контакты</Link>
            </Nav>
            <ContentBlock>
                <About />
                <Portfolio />
                <Form />
                <Contacts />
            </ContentBlock>
        </>
    )
}

export default App

const Nav = styled('div')`
    background: silver;
    padding: 20px;
    border: 1px solid red;
`

const ContentBlock = styled.div`
    background: gray;
    padding: 20px;
`
