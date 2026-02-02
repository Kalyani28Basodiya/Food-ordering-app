import React from 'react'
import FoodCard from './FoodCard';
import FoodData from "../data/FoodData.js"
import toast, { Toaster } from 'react-hot-toast';
import { useSelector } from 'react-redux';
const FoodItems = () => {
    const category = useSelector((state) => state.category.category)
    const search = useSelector((state) => state.search.search)
    console.log(search)
    const handleToast = (name) => toast.success(`${name} added to cart`);
    return (
        <>
            <Toaster
                position="top-center"
                reverseOrder={false}
            />
            <div className='flex flex-wrap gap-10 justify-center'>
                {
                    FoodData.filter(
                        (food) => {
                            if (category === "All") {
                                return food.name.toLowerCase().includes(search.toLowerCase())
                            } else {
                               return( category === food.category && food.name.toLowerCase().includes(search.toLowerCase()))
                            }
                        }
                    )
                        .map(({ id, name, img, price, desc, category, rating }) => (
                            <FoodCard
                                key={id}
                                id={id}
                                name={name}
                                img={img}
                                desc={desc}
                                price={price}
                                category={category}
                                rating={rating}
                                handleToast={handleToast}
                            />
                        ))
                }

            </div>
        </>
    )
}

export default FoodItems;