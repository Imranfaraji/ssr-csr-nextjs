
"use client"
import { CartContext } from '@/context/CartProvider';
import React, { use, useState } from 'react';

const CartButton = (food) => {
    const [inCart,setInCart]=useState(false)
    const {addToCart}=use(CartContext)

    const handlleAddToCart=()=>{
        
        addToCart(food)
        setInCart(true)
    }
    return (
       <button
       disabled={inCart}
       onClick={handlleAddToCart} className="bg-emerald-500 disabled:bg-gray-300 disabled:text-gray-900 hover:bg-emerald-600 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors duration-200 shadow-md shadow-emerald-100 active:scale-95">
            {
                inCart?"Added":"Add To Cart"
            }
          </button>
    );
}

export default CartButton;
