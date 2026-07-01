// import React from 'react';


// Navbar component with Tailwind CSS styling
const Navbar = () => {
  return (
    <div className='w-full flex justify-between items-center h-20'>
        <div className='w-[15%] flex items-center h-full bg-[#62a68f] text-white px-4'>
            <h1 className='text-xl font-bold cursor-pointer'>LOGO</h1>
        </div>
        <div className='w-[85%] h-full bg-[#f0f0f0] text-black px-4'>
            <ul className='flex justify-end items-center h-full gap-4'>
                <li className='hover:bg-gray-200 p-2 cursor-pointer'>Home</li>
                <li className='hover:bg-gray-200 p-2 cursor-pointer'>About</li>
                <li className='hover:bg-gray-200 p-2 cursor-pointer'>Services</li>
                <li className='hover:bg-gray-200 p-2 cursor-pointer'>Contact</li>
            </ul>
        </div>
    </div>
  )
}

export default Navbar;