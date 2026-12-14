import styled from 'styled-components'
import Header from './components/Header'
import Router from './Router/Router'

function App() {
    return (
        <>
            <Header />
            <ContentBlock>
                <Router />
            </ContentBlock>
        </>
    )
}

export default App

const ContentBlock = styled.main`
    display: grid;
    gap: 32px;
    padding: 32px 0;
`
