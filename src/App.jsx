import React, { useState } from 'react'
import Home from './pages/Home'
import Udatevariable from './pages/Udatevariable'
import Header from './components/Header'
import Footer from './components/Footer'
import UseState1 from './pages/UseState1'
import UseState2 from './pages/UseState2'
import Student from './pages/Student'
import UseEffect1 from './pages/Hooks/UseEffect1'
import UseEffect2 from './pages/Hooks/UseEffect2'
import HideShowandToggle from './HiddenShowandToggle'
import ConditionalRendering from './ConditionalRendering'
import DigitalClock from './DigitalClock'

function App() {
  const [data ,setData] =useState("Kumar")
  return (
    <>
     {/* <Header/>
     <Home/> */}
     {/* <Udatevariable/> */}
     {/* <UseState1/> */}
     {/* <UseState2/> */}
     {/* <UseEffect1/> */}
      <UseEffect2/> 
     {/* <HideShowandToggle/> */}
     
     {/* <ConditionalRendering/> */}
     <DigitalClock/>
     {/* <Student name={"ram"} fname={data} setData={setData}/> */}
     {/* <Footer/>  */}
    </>  
  )
}

export default App
