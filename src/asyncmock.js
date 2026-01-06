import { collection, getDocs , query , where  } from "firebase/firestore"
import { db } from "./firebaseConfig"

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

export const getProductos = () => {

    const productosCollection = collection(db, "productos")

    return getDocs(productosCollection)
        .then((respuesta) => {
            const productosConFormato = []

            respuesta.docs.forEach(doc => {
                productosConFormato.push(doc.data())
            })

            return productosConFormato
        })
        .catch((error) => {
            console.log(error)
        })
}

export const getProductosByCategory = (categoria) => {

    const productosCollection = collection(db, "productos")

    //const filtro = query(productosCollection,where("precio",">",100))
    const filtro = query(
        productosCollection,
        where("categoria","==",categoria),
        where("precio",">",600)
    )

    //return getDocs(productosCollection)
    return getDocs(filtro)
        .then((respuesta) => {
            const productosConFormato = []

            respuesta.docs.forEach(doc => {
                productosConFormato.push(doc.data())
            })

            return productosConFormato
        })
        .catch((error) => {
            console.log(error)
        })
}

export const getUnProducto = (id) => {
    return new Promise(resolve => {
        setTimeout(() => {
            const producto = misProductos.find(item => item.id == id)
            resolve(producto)
        }, 2000)
    })
}
