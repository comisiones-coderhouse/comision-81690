import CartWidget from "../CartWidget/CartWidget"
import "./NavBar.css"
import { Link, NavLink } from "react-router-dom"


const NavBar = () => {


    return (
        <header>
            <NavLink to="/">
                <h1>Marolio Online</h1>
            </NavLink>
            <nav>
                <ul>
                    <li>
                        {/* <a href="/lacteos">Lacteos</a> */}
                        <NavLink to="/categorias/lacteos">Lacteos</NavLink>
                    </li>
                    <li>
                        {/* <a href="/bebidas">Bebidas</a> */}
                        <NavLink to="/categorias/bebidas">Bebidas</NavLink>
                    </li>
                    <li>
                        {/* <a href="/almacen">Almacen</a> */}
                        <NavLink to="/categorias/almacen">Almacen</NavLink>
                    </li>
                </ul>
            </nav>
            <CartWidget />
        </header>
    )
}

export default NavBar