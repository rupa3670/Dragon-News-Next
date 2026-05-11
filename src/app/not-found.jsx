import Link from 'next/link';
import React from 'react';

const NotFound = () => {
    return (
        <div className='h-[100vh] flex justify-center items-center flex-col bg-purple-100 '>
            <h2 className='font-bold text-5xl mb-4 text-purple-600'>404</h2>
            <p className='text-xl font-medium text-purple-600 mb-3'>This page is not found</p>
            <Link href={"/"}><button className='btn btn-primary'>Back to home</button></Link>
            
        </div>
    );
};

export default NotFound ;