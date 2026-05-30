import FoodCardSkeleton from '@/skeletons/FoodCardSkeleton';
import React from 'react';

const loading = () => {
    return (
        <div className='w-11/12 mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-5 py-8'>
            {
                [...Array(12)].map((_,index)=><FoodCardSkeleton key={index}></FoodCardSkeleton>)
            }
        </div>
    );
};

export default loading;