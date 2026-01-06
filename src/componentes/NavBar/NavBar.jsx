import CartWidget from "../CartWidget/CartWidget"
import "./NavBar.css"
import { NavLink } from "react-router-dom"


const NavBar = () => {
    return (
        <header>
            <NavLink to="/">
                <h1>Marolio Online</h1>
            </NavLink>
            <nav>
                <ul>
                    <li>
                        <NavLink to="/categorias/lacteos">Lacteos</NavLink>
                    </li>
                    <li>
                        <NavLink to="/categorias/bebidas">Bebidas</NavLink>
                    </li>
                    <li>
                        <NavLink to="/categorias/almacen">Almacen</NavLink>
                    </li>
                </ul>
            </nav>
            <CartWidget />
        </header>
    )
}

export default NavBar