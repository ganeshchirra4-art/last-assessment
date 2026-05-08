import React from 'react'
import { Route, Routes } from "react-router-dom"
import Home from './pages/Home'
import PageNotFound from './pages/PageNotFound'
import Layout from './components/Layout'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Layout/>}>
      <Route index element={<Home/>}/>
      <Route path='*' element={<PageNotFound/>}/>
      </Route>
    </Routes>
  )
}

export default App
