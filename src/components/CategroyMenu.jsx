import React from 'react'
import { useState, useEffect } from 'react'
import FoodData from "../data/FoodData"
import { useDispatch, useSelector } from "react-redux"
import { setCategroy } from '../redux/slices/CategorySlice'

const CategroyMenu = () => {
    const [categories, setcategories] = useState([])
    console.log("categories", categories)
    const dispatch = useDispatch()
    const selectedCategory = useSelector((state) => state.category.category)

    const listUniqueCategories = () => {
        const uniqueCategory = [...new Set(FoodData.map((food) => food.category))]
        setcategories(uniqueCategory)
        console.log(uniqueCategory)
    }
    useEffect(() => {
        listUniqueCategories()
    }, [])
    return (
        <>
            <div className='mx-6'>
                <h3>Find The best Food
                </h3>
                <div className='my-5 flex gap-3 overflow-x-scroll scroll-smooth lg:overflow-x-hidden'>
                    <button onClick={() => dispatch(setCategroy("All"))} className={`px-3 py-2 bg-gray-200 font-bold  rounded-lg hover:bg-green-400 hover:text-white  ${selectedCategory === "All"
                        ? "bg-green-500 text-white"
                        : "bg-gray-200 hover:bg-green-400 hover:text-white"
                        }`}>All</button>
                    {
                        categories.map((category, index) => {
                            return (
                                <button onClick={() => dispatch(setCategroy(category))} key={index} className={`px-3 py-2 bg-gray-200 font-bold  rounded-lg hover:bg-green-400 hover:text-white ${selectedCategory === category
                                    ? "bg-green-500 text-white"
                                    : "bg-gray-200 hover:bg-green-400 hover:text-white"
                                    }`}>{category}</button>
                            )
                        })
                    }
                </div>
            </div>
        </>
    )
}

export default CategroyMenu;