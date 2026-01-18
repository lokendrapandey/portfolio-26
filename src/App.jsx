import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Footer from './Components/Footer/Footer'
import Hero from './Components/Hero/Hero'
import Header from './Components/Header/Header'
import Counter from './Components/Counter/Counter'
import Projects from './Components/Projects/Projects'
import Services from './Components/Service/Service'
import Contact from './Components/Contact/Contact'
import Hiring from './Components/Hiring/Hiring'



function App() {
  

  return (
    <>
      <div>
     <div className="min-h-[130px] md:min-h-[160px] bg-black">
      <Header />
      </div>

      <Hero/>
      <Counter/>
      {/* <Hiring/> */}
      <Projects/>
      <Services/>
      <Contact/>
      <Footer/>
      </div>

    </>
  )
}

export default App
