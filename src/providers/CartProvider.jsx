import { createContext, useState } from "react"

//1) Crear el contexto con la funcion createContext.
export const miContexto = createContext()


//2) Separar el Provider del contexto
// miContexto === {...., Provider : ...}
//const Provider = miContexto.Provider
const { Provider } = miContexto


//3) Crear un componente nuevo, envoltorio del paso 2.
const CartProvider = ({ children }) => {

    const [cantidad,setCantidad] = useState(0)

    //4) Configurar el prop "value" del provider del paso 2 (esto seria darle un valor al contexto).
    const valorDelContexto = {
        cantidad: cantidad,
        items : [],
        setCantidad : setCantidad
    }

    return (
        <Provider value={valorDelContexto}>
            {children}
        </Provider>
    )
}
export default CartProvider