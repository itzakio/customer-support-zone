import React from 'react';
import bgImg1 from '../../assets/vector1.png'
import bgImg2 from '../../assets/vector2.png'

const CountBox = ({filteredTitle, resolved}) => {
    return (
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 my-10 md:my-20'>
            <div className='flex flex-col rounded-lg justify-center items-center relative h-44 text-center text-white bg-gradient-to-r from-purple-700 to-purple-400 space-y-3'>
                <img className='h-44 absolute -bottom-3 left-0' src={bgImg1} alt="" />
                <h3 className='text-2xl'>In-Progress</h3>         
                <p className='text-6xl font-semibold'>{filteredTitle.length}</p>
                <img className='h-44 absolute bottom-0 right-0' src={bgImg2} alt="" />
            </div>

            <div className='flex flex-col rounded-lg justify-center items-center relative h-44 text-center text-white bg-gradient-to-r from-green-400 to-green-800 space-y-3'>
                <img className='h-44 absolute -bottom-3 left-0' src={bgImg1} alt="" />
                <h3 className='text-2xl'>Resolved</h3>
                <p className='text-6xl font-semibold'>{resolved.length}</p>
                <img className='h-44 absolute bottom-0 right-0' src={bgImg2} alt="" />
            </div>
            
        </div>
    );
};

export default CountBox;