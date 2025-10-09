import React from 'react';

const Description = ({singleApp}) => {
 const { description } = singleApp;


    return (
        <div className='mx-20'>
            <h2 className='text-2xl font-bold mb-3'>Description</h2>
            <p className='text-[#627382]'>{description}</p>
        </div>
    );
};

export default Description;