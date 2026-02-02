import React from 'react';
import FoodCard from './FoodCard';
import FoodData from "../data/FoodData.js";
import toast, { Toaster } from 'react-hot-toast';
import { useSelector } from 'react-redux';

const FoodItems = () => {
  const category = useSelector((state) => state.category.category);
  const search = useSelector((state) => state.search.search);

  const handleToast = (name) => toast.success(`${name} added to cart`);

  // ✅ STEP 1: Filtered data stored in variable
  const filteredFood = FoodData.filter((food) => {
    const foodName = food.name.toLowerCase();
    const searchText = search.toLowerCase();

    if (category === "All") {
      return foodName.includes(searchText);
    }

    return (
      food.category === category &&
      foodName.includes(searchText)
    );
  });

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />

      <div className="flex flex-wrap gap-10 justify-center">
        {/* ✅ STEP 2: map runs on filtered data */}
        {filteredFood.map(({ id, name, img, price, desc, category, rating }) => (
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
        ))}
      </div>
    </>
  );
};

export default FoodItems;
