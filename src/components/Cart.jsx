import React, { useState } from 'react'
import { IoCloseSharp } from "react-icons/io5";
import ItemCard from './ItemCard';
import { FaShoppingCart } from "react-icons/fa";
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
const Cart = () => {
  const [activeCart, setActiveCart] = useState(false)
  const cartItem = useSelector((state) => state.cart.cart)
  const totalQty = cartItem.reduce((totalQty, item) => totalQty + item.qty, 0);
  const totalPrice = cartItem.reduce((totalQty, item) => totalQty + item.qty * item.price, 0);
  console.log(totalQty)

  const navigate = useNavigate()

  return (
    <>
      <div
        className={`fixed right-0 top-0 bg-white w-full lg:w-[20vw] h-full text-black p-5 
      transition-all duration-500 
      ${activeCart ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className='flex justify-between items-center my-5 '>
          <span className='text-xl font-bold text-gray-500'>My Order</span>
          <IoCloseSharp onClick={() => setActiveCart(!activeCart)}
            className='border-2 border-gray-600 text-grey-600 font-bold p-1 text-xl rounded-md hover:text-red-300 hover:border-red-500' />
        </div>
        {
          cartItem.length > 0 ? cartItem.map((food) => {
            const { name, id, img, price, desc, qty } = food;
            return <ItemCard key={id} id={id} img={img} name={name} price={price} qty={qty} desc={desc} />
          }) : <h2 className='text-center text-xl  font-bold text-grey-800'>Your Cart is empty</h2>
        }


        <div className='absolute bottom-0'>
          <h3 className='font-semibold text-grey-800'>Item :{totalQty}</h3>
          <h3 className='font-semibold text-grey-800'> Totle Amount:{totalPrice}</h3>
          <button onClick={() => navigate("/success")} className='bg-green-400 font-bold px-3 text-white py-2 w-[80vw] lg:w-[18vw]'>Check Out</button>
        </div>
      </div>
      <FaShoppingCart onClick={() => setActiveCart(!activeCart)} className={`rounded-full  bg-white shadow-md text-5xl p-3 fixed bottom-10 right-4 ${totalQty > 0 && 'animate-bounce delay-500 transition-all'}`} />
    </>
  )
}

export default Cart;