import { BrowserRouter, Route, Routes } from "react-router-dom"
import Header from "./components/Header"
import About from "./pages/About"
import Contact from "./pages/contact"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"

const App = () => {
  return (
    <div>
    <BrowserRouter>
    <Header />
    <Routes>
      <Route path="/" element={<Home/>}/>

      <Route path="/login" element={<Login/>}/>
     <Route path="/about" element={<About/>}/>
     <Route path="/register" element={<Register/>}/>
     <Route path="/contact" element={<Contact/>}/>
    </Routes>
     </BrowserRouter>
    </div>
  )
}

export default App
