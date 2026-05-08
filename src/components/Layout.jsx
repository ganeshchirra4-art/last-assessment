import React, { useState } from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router'

const Layout = () => {

  const [search, setSearch] = useState("");

  return (
    <div className='h-full'>

      <div className='top-0 sticky'>
        <Navbar search={search} setSearch={setSearch} />
      </div>

      <div>
        <Outlet context={{ search }} />
      </div>

    </div>
  )
}

export default Layout