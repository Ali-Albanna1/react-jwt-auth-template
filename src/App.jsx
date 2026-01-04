import { useState } from 'react'
import NavBar from './components/NavBar/NavBar'
import './App.css'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       <NavBar />
        <h1>Hello, friend!</h1>
    </>
  )
}

export default App
