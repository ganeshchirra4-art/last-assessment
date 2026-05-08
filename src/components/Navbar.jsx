import React from 'react'
import { FaSearch } from "react-icons/fa";

const Navbar = ({ search, setSearch }) => {
  return (
    <div className='flex items-center justify-between bg-green-900 py-5 text-yellow-500 px-3'>

      <div className='text-2xl font-bold'>
        Swapped
      </div>

      <div>
        <div className='flex items-center gap-3 w-100 rounded-xl bg-white px-5 py-2 text-gray-500'>

          <FaSearch />

          <input
            type="search"
            name="search"
            id="search"
            placeholder='Search your product here...'
            className='outline-none w-100 text-black'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>
      </div>

    </div>
  )
}

export default Navbar