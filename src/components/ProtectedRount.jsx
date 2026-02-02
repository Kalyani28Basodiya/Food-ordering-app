import React from 'react'
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

const ProtectedRount = ({ elemet }) => {
    const cartItem = useSelector((state) => state.cart.cart)
    return cartItem.length >0 ? elemet :<Navigate to='/'/>
}

export default ProtectedRount;