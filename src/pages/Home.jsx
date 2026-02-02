import React from 'react'
import Navbar from '../components/Navbar'
import CategroyMenu from '../components/CategroyMenu'
import FoodItems from '../components/FoodItems'
import Cart from '../components/Cart'

const Home = () => {
    return (
        <>
            <Navbar />
            <CategroyMenu />
            <FoodItems />
            <Cart />
        </>
    )
}

export default Home