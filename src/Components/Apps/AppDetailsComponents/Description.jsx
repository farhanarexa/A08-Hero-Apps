import React from 'react';

const Description = ({singleApp}) => {
 const { description } = singleApp;


    return (
        <div className='mx-4 sm:mx-10 md:mx-20'>
            <h2 className='text-xl sm:text-2xl font-bold mb-3'>Description</h2>
            <p className='text-[#627382] text-sm sm:text-base'>{description}</p>
        </div>
    );
};

export default Description;