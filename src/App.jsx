import { useEffect, useState } from 'react'
import './App.css'
import Products from './components/products/Products'
import Carts from './components/carts/Carts'
import { addToCartToLocalStore, getCartFromLocalStore, removeCart } from './utils/storage'
import Swal from 'sweetalert2'

function App() {
  const [products, setProducts] = useState([])
  const [carts, setCarts] = useState([])

  const handleRemove = (id) => {
    const remainingCart = carts.filter(cart => cart.id !== id);
    setCarts(remainingCart);
    removeCart(id);
  }

  useEffect(() => {
    const cartId = getCartFromLocalStore()

    const latestCarts = []
    for (const id of cartId) {
      const updateCart = products.find(pro => pro.id === id);
      if (updateCart) latestCarts.push(updateCart)
    }
    setCarts(latestCarts)
  }, [products])

  const handleAddToCart = (cart) => {
    Swal.fire({
      title: "Save Add To Cart",
    });
    addToCartToLocalStore(cart.id)
    const newCart = [...carts, cart]
    setCarts(newCart);

  }

  useEffect(() => {
    fetch("fakeData.json")
      .then(res => res.json())
      .then(data => setProducts(data))
  }, [])

  return (
    <>
      <div className='main-container flex gap-5'>
        <div className='card-container w-[60%] border p-5'>
          <h2>Products :{products.length} </h2>
          <Products
            carts={carts}
            handleAddToCart={handleAddToCart}
            products={products}></Products>
        </div>
        <div className='cart-container w-[40%] border p-5'>
          <h3>Add to Carts : {carts.length}</h3>

          <Carts
            handleRemove={handleRemove}
            carts={carts}></Carts>

        </div>


      </div>
    </>
  )
}

export default App
