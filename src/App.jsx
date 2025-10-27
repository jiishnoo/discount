import React from 'react'
import './App.css'
import Discount from './Discount'

function App() {
 

  return (
    <>
    <div className='app'>
      <h1 className='heading'>DISCOUNT CALCULATOR</h1>
      <p className='paragraph'>"Quickly see how much you save! Enter the details and get your discounted price in seconds."</p>
      <Discount/>
    </div>
    
     
    </>
  )
}

export default App
