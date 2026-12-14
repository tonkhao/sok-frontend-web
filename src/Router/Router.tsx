import { Route, Routes, type Location } from 'react-router'
import About from '../pages/About'
import Contacts from '../pages/Contacts'
import Form from '../pages/Form'
import Portfolio from '../pages/Portfolio'
import Services from '../pages/Services'

interface RouterProps {
    // Передаём location явно, чтобы exit-анимации показывали старый экран.
    location: Location
}

function Router({ location }: RouterProps) {
    return (
        <Routes location={location}>
            <Route path="/" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/form" element={<Form />} />
            <Route path="/contacts" element={<Contacts />} />
        </Routes>
    )
}

export default Router
