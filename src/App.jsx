import "./App.css"
import "bootstrap"
import 'bootstrap/dist/css/bootstrap.min.css';
import NavBar from './componentes/NavBar/NavBar';
import ItemListContainer from './componentes/ItemListContainer/ItemListContainer';
import ItemDetailContainer from './componentes/ItemDetailContainer/ItemDetailContainer';
import { Routes, Route } from "react-router-dom"
import Padre from './componentes/ejemplo-state-uplifting/Padre';

const App = () => {

  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<ItemListContainer />} />
        <Route path="/categorias/:id" element={<ItemListContainer />} />
        <Route path="/detalle/:id" element={<ItemDetailContainer />} />
        <Route path="/carrito" element={<p>Soy la pagina de carrito</p>} />
        <Route path="/uplifting" element={<Padre />} />
      </Routes>
    </>
  )
}

export default App