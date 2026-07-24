import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
// import './App.css'
// import Demo from './Demo.jsx'
import Calc from './Calc.jsx'
import Counter from './Counter.jsx'
import Register from './Register.jsx'
function App() {
  return (
    <>
    {/* <Demo /> */}
    <Calc />
    <Counter/>
    <Register/>

    </>
  )
}

export default App
