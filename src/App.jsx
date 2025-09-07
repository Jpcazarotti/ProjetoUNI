import { BrowserRouter, Route, Routes } from "react-router-dom";
import { NavBar } from "./components/NavBar";
import Home from "./pages/Home";
import Eventos from "./pages/Eventos";
import Guia from "./pages/Guia";
import { Footer } from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      <header>
        <NavBar />
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/eventos" element={<Eventos />} />
        <Route path="/guia" element={<Guia />} />
      </Routes>

      <footer>
        <Footer />
      </footer>
    </BrowserRouter>
  );
}

export default App;
