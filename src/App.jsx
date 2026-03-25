import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import AddTodo1 from './components/AddTodo1'
import Todos1 from './components/Todos1'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Learn about redux toolkit</h1>
      <AddTodo1/>
      <Todos1></Todos1>
      
    </>
  )
}

export default App
