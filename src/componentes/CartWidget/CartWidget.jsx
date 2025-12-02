import React, { useContext } from 'react'
import "./CartWindget.css"
import { Link } from 'react-router-dom'
import { miContexto } from '../../providers/CartProvider'


const CartWidget = () => {
  
  const valorActual = useContext(miContexto)

  const imgCarrito = "https://w7.pngwing.com/pngs/225/984/png-transparent-computer-icons-shopping-cart-encapsulated-postscript-shopping-cart-angle-black-shopping.png"

  return (
    <Link to="/carrito">
      <img className='imgCarrito' src={imgCarrito} alt="Imagen de un carrito de compras" />
      <strong>
        {valorActual.cantidad}
      </strong>
    </Link>
  )
}

export default CartWidget