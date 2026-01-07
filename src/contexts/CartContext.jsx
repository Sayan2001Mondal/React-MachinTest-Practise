import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({children}) => {
    const [cart,setCart] = useState(() => {
        const cartData = localStorage.getItem("cart")
        return cartData ? JSON.parse(cartData) : []
    })


    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart))
    }, [cart])


    // add to cart 

    const addToCart = (product) => {
        setCart((prev) => {
            const prevItem = prev.find((item) => item.id === product.id)
            if(prevItem){
                return prev.map((item) => item.id === product.id ? {...item, quantity: item.quantity +1} : item)
            }
            return [...prev, {...product, quantity: 1}]
        })
    }

    // remove from cart
    const removeFromCart = (id) => {
        setCart(cart.filter((item) => item.id !== id))
    }

    //update from cart 
  const updateCart = (id, quantity) => {
    setCart((prev) => {
        return quantity === 0 ? 
        prev.filter((item) => item.id !== id) :
        prev.map((item) => item.id === id ? {...item, quantity} : item)
    })
  }

  //clear cart
  const clearCart = () => {
    setCart([])
  }
  return(
    <CartContext.Provider value={{cart, addToCart, removeFromCart, updateCart, clearCart}}>
        {children}
    </CartContext.Provider>
  )
}
export const useCart = () => useContext(CartContext)