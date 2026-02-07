const getCartFromLocalStore = () => {
    const cart = localStorage.getItem("cart")
    if (cart) {
        return JSON.parse(cart)
        
    }
    return [];
}

const addToCartToLocalStore = (cartId) => {
    const localCart = getCartFromLocalStore()
    const newCart = [...localCart, cartId]
    const cartString = JSON.stringify(newCart)
    localStorage.setItem("cart",cartString)
}

const removeCart = (id) =>{
   const allCart = getCartFromLocalStore()
   const remaining = allCart.filter(cart => cart !== id)
   localStorage.setItem("cart",JSON.stringify(remaining))

}

export { getCartFromLocalStore, addToCartToLocalStore,removeCart}