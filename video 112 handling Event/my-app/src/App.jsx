import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const [name, setname] = useState("Gaurav")

  const [Form, setForm] = useState({Email: "", phone: ""})

  const handleclick = () => {
    alert("Hey, I am clicked")
  }

  const handleMouseOver = () => {
    alert("Hey, I am Mouse over")
  }

  const handleChange = (e)=>{
    // setname(e.target.value)
    setForm({...App.Form, [e.target.name]:e.target.value})
    console.log(Form)
  }

  return (
    <>
      <div className="button">
        <button onClick={handleclick} >click me </button>
      </div>
      {/* <div className="red" onMouseOver={handleMouseOver} >
        I am a red
      </div> */}
      <input type="text" placeholder='Email' name='Email' value={Form.Email?Form.Email:""} onChange={handleChange} />
      <input type="text" placeholder='Phone' name='phone' value={Form.phone?Form.phone:""} onChange={handleChange} />
    </>
  )
}

export default App
