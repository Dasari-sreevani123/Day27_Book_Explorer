import { useState } from 'react'

import './App.css'
//import ProductList from './components/ProductList'
import BookExplorer from './components/BookExplorer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/*<ProductList />*/}
      <BookExplorer/>
    </>
  )
}

export default App
