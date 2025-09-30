import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './view/Home'
import Product from './view/Product/Product'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
           <Routes>
              <Route path='/' element={<Home/>}></Route>
              <Route path='/product' element={<Product/>}></Route>
              
           </Routes>
      </div>
    </>
  )
}

export default App
