import React from 'react'

const Header = () => {
  return (
    <div className='w-full flex justify-between items-center h-20 bg-black text-red-500'>
        <div className="logo text-2xl font-bold ">The Movie App</div>
        <ul className="ul flex gap-5 ">
                <li>Home</li>
                <li>TV Shows</li>
                <li>Movies</li>
                <li>Originals</li>
                <li>My List</li>
            </ul>
        
    </div>
  )
}

export default Header