import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Grid from './components/Grid';
import Contact from './components/People'

function App() {
  const [count, setCount] = useState(0)
  return (
    <>
      <div>
        <h1>Conozca el equipo apasionado</h1>
      </div>
      <div>
       <Header>
       <Grid/>
       <People/>
       <Contact/>
      <div/>
      
    </>
  )
}

export default App
