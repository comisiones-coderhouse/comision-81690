import { collection, addDoc, getDoc, getDocs/* , updateDoc, deleteDoc */ } from "firebase/firestore"
import { db } from "../../firebaseConfig"
import CartWidget from "../CartWidget/CartWidget"
import "./NavBar.css"
import { Link, NavLink } from "react-router-dom"


const NavBar = () => {

    function handleCrearProducto() {

        const misProductos = [
            { id: 1, nombre: "Yerba", precio: 500, img: "../public/img/yerba.jpg" },
            { id: 2, nombre: "Fideos", precio: 200, img: "../public/img/fideos.jpg" },
            { id: 3, nombre: "Arroz", precio: 300, img: "../public/img/arroz.jpg" },
            { id: 4, nombre: "Aceite", precio: 900, img: "../public/img/aceite.jpg" },
            { id: 5, nombre: "Leche", precio: 100, img: "../public/img/leche.jpg" },
            { id: 6, nombre: "Queso", precio: 150, img: "../public/img/queso.jpg" },
            { id: 7, nombre: "Yogurt", precio: 50, img: "../public/img/yogurt.jpg" },
            { id: 8, nombre: "Coca Cola", precio: 100, img: "../public/img/coca.jpg" },
        ]

        misProductos.forEach(producto => {

            /* const nuevoProducto = {
                id: 2,
                title: "Test 2",
                price: 2000,
                category: "test"
            }
            */
            //1) se necesita un acceso/referencia a la base de datos
            //const db = getFirestore(app);


            //2) se necesita un acceso/referencia a la coleccion
            const productosCollection = collection(db, "productos")


            //3) se hace la consulta en base a la coleccion
            addDoc(productosCollection, producto)
                .then((respuesta) => {
                    console.log(respuesta)
                })
                .catch((error) => {
                    console.log(error)
                })

        })

    }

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