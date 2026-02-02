import React from 'react'
import { FaPlus } from "react-icons/fa6";
import { FiMinus } from "react-icons/fi";
import { MdDelete } from "react-icons/md";
import { useDispatch } from 'react-redux';
import { decrementQty, incrementQty, removeFromCart } from '../redux/slices/CartSlice';

const ItemCard = (food) => {
    const dispach = useDispatch()
    const { name, id, img, price, desc, qty } = food;

    const handleRemoveFromCart = () => {
        dispach(removeFromCart(id))
        toast(`${name} Removed!`, {
            icon: '👏 ',
        });
    }

    return (
        <div className='flex gap-2 shadow-md rounded-lg p-2'>
            <MdDelete onClick={handleRemoveFromCart} className='absolute right-7 text-grey-600 cursor-pointer' />
            <img src={img} alt="" className='w-[50px] h-[50px] ' />
            <div className='leading-5'>
                <h2 className='text-grey-600 font-bold'>{name}</h2>
                <div className='flex justify-between '>
                    <span className='text-green-600 font-bold'>₹{price}</span>
                    <div className='flex justify-center items-center gap-2 absolute right-7'>
                        <FiMinus onClick={() => qty > 1 ? dispach(decrementQty({ id })) : qty = 1} className='border-2 border-grey-600 text-grey-600 hover:text-white hover:bg-green-500 rounded-md p-1 text-xl transition-all cursor-pointer' />
                        <span>{qty}</span>
                        <FaPlus onClick={() => qty >= 1 ? dispach(incrementQty({ id })) : (qty = 1)} className='border-2 border-grey-600 text-grey-600 hover:text-white hover:bg-green-500 rounded-md p-1 text-xl transition-all cursor-pointer' />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ItemCard;