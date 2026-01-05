import React from 'react'
import Header from './segments/Header'
import Routing from './utils/Routing'
import Footer from './segments/Footer'
const App = () => {
  return (
    <div className='w-full min-h-screen h-screen overflow-x-hidden bg-black' >
        <Header />
        <Routing />
        <Footer />
    </div>
  )
}

export default App