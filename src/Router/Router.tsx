import { Route, Routes } from 'react-router'
import About from '../pages/About'
import Contacts from '../pages/Contacts'
import Form from '../pages/Form'
import Portfolio from '../pages/Portfolio'

function Router() {
    return (
        <Routes>
            <Route path="/" element={<About />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/form" element={<Form />} />
            <Route path="/contacts" element={<Contacts />} />
        </Routes>
    )
}

export default Router
