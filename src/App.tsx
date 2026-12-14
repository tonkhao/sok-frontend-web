import { useLocation } from 'react-router'
import styled from 'styled-components'
import Header from './components/Header'
import PageTransition from './components/PageTransition'
import Router from './Router/Router'

function App() {
    const location = useLocation()

    return (
        <>
            <Header />
            <ContentBlock>
                <PageTransition>
                    <Router location={location} />
                </PageTransition>
            </ContentBlock>
        </>
    )
}

export default App

const ContentBlock = styled.main`
    padding: 32px 0;
`
