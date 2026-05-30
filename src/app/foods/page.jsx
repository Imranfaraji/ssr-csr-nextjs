import React from 'react';
// 1. Fixed the import name to use Capital Case
import FoodCard from '@/component/FoodCard'; 
import CartItem from '@/component/CartItem';


const findFoods = async () => {
    // Added a try/catch block to handle network errors gracefully
    try {
        const res = await fetch('https://taxi-kitchen-api.vercel.app/api/v1/foods/random', {
            cache: 'no-store' // Ensures you get fresh random data on every request
        });
        const data = await res.json();
        await new Promise((resolve)=>setTimeout(resolve,3000))
        return data.foods || [];
    } catch (error) {
        console.error("Failed to fetch foods:", error);
        return [];
    }
}

const FoodPage = async () => {
    const foods = await findFoods();
    
    return (
        // 2. Adjusted grid response for better mobile views (grid-cols-1 to grid-cols-4)
       <div className='flex  gap-2'>
         <div className='w-11/12 flex-1 mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-5 py-8'>
             {
                foods.map((food) => (
                    // 3. Fixed the component tag here to match the capitalized import
                    <FoodCard key={food.id} food={food} />
                ))
             }
        </div>

        <div className="min-h-screen p-3 w-[250px] rounded-xl border-2">
            <h1 className='text-2xl font-bold'>cart item</h1>
            <hr />
            <CartItem ></CartItem>
        </div>
       </div>
    );
};

export default FoodPage;