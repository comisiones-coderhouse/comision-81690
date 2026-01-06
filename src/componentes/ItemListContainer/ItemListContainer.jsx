import { useState, useEffect } from "react"
import { getProductos , getProductosByCategory } from "../../asyncmock"
import ItemList from "../ItemList/ItemList"
import { useParams } from "react-router-dom"


const ItemListContainer = () => {

  const [productos, setProductos] = useState([])
  const params = useParams()
  console.log("🚀 ~ ItemListContainer ~ params:", params)

  useEffect(() => {
    //getProductos()
    getProductosByCategory("almacen")
      .then(respuesta => setProductos(respuesta))
      .catch(error => console.log(error))
  }, [])

  return (
    <>
      <h2 style={{ textAlign: "center" }}> Mis Productos</h2>
      <ItemList productos={productos} />
    </>
  )
}

export default ItemListContainer