import { useState } from 'react'
import './App.css'

const App = () => {
  const [count, setcount] = useState(0)
  return (
    <>
      <div> The count is {count}</div>
      <button onClick={()=> {setcount(count + 1)}}>Click Me</button>
    </>
  )
}

export default App
