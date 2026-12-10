import About from './pages/About'
import Contacts from './pages/Contacts'
import Form from './pages/Form'
import Portfolio from './pages/Portfolio'
import './App.css'

function App() {

  return (
    <>
      <div className="ticks"></div>

      <About />
      <Portfolio />
      <Form />
      <Contacts />

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
