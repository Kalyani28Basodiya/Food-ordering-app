import React from 'react'
import { useDispatch } from "react-redux"
import { addToCart } from '../redux/slices/CartSlice';
import { FaStar } from "react-icons/fa";
const FoodCard = ({ id, name, img, price, desc, category, rating, handleToast }) => {
  const dispatch = useDispatch()
  const handleAddToCart = () => {
    dispatch(addToCart({
      id, name, price, img, rating, qty: 1
    }));
    handleToast(name);
  };
  return (
    <div className='font-bold w-[250px] bg-white p-5 flex flex-col rounded-lg'>
      <img src={img} alt="" className='w-auto h-[130px] hover:scale-110 cursor-grab transition-all duration-500 ease-in-out' />
      <div className='text-sm flex justify-between'>
        <h2>{name}</h2>
        <span className='text-green-500'>₹{price}</span>
      </div>
      <p className='text-sm font-normal'>{desc.slice(0, 50)}</p>
      <div className='flex justify-between'>
        <span className='flex justify-center items-center '><FaStar />{rating}</span>
        <button onClick={handleAddToCart} className='p-1 text-white bg-green-500 hover:bg-green-600 text-sm'> Add to card</button>
      </div>
    </div>
  )
}

export default FoodCard;