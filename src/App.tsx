import './App.css'
import { ALtCard } from './components/molecules/altCard'
import { Card } from './components/molecules/card'
import { Item } from './components/molecules/item'
import { Product } from './components/molecules/product'
import { Banner } from './components/organisms/banner'
import { ItemPage } from './components/pages/itemPage'
import { List } from './components/pages/list'
import { useState } from 'react'

function App() {

  const [isPageOpen, setIsPageOpen] = useState(false)
  const [isListOpen, setIsListOpen] = useState(false)

  function openPage(){
    setIsPageOpen(true)
  }
  function openList(){
    setIsListOpen(true)
  }

  return (
    <>
      {!isListOpen &&(
        <>
        {!isPageOpen &&(
        <>
          <Banner />
          <Card openList={openList}/>
          <ALtCard openList={openList}/>
          <h1 className='rowtitle'>Best Sellers</h1>
          <div className='page'>
            <Item />
            <div className='section'>
              <Product margin_left='50px' openPage={openPage}/>
              <Product margin_left='50px' openPage={openPage}/>
            </div>
          </div>
        </>
      )}
      {isPageOpen &&(
        <ItemPage />
      )}
        </>
      )}
      {isListOpen &&(
        <List />
      )}
    </>
  )
}

export default App