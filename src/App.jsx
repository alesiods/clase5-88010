import { BrowserRouter, Routes, Route } from "react-router-dom"
import Computadoras from "./components/Computadoras/Computadoras"
import Sillas from "./components/Sillas/Sillas"
import Celulares from "./components/Celulares/Celulares"
import Menu from "./components/Menu/Menu"
import Error from "./components/Error/Error"


const App = () => {

  return (
    <div>
      <BrowserRouter>
      <Menu/>
      <Routes>
      <Route path="/computadoras" element={<Computadoras/>}/>
      <Route path="/sillas/:id" element={<Sillas/>}/>
      <Route path="/celulares" element={<Celulares/>}/>
      <Route path="*" element={<Error/>}/>
      </Routes>
      </BrowserRouter>





      {/* <h1>Etiqeutas de Elances</h1>
      <h2>Enlaces Absolutos y relativos</h2>
      <a href="https://www.infobae.com" target="_blank"> Infobae</a>
      <a href="">Contacto</a> */}
    </div>
  )
}

export default App