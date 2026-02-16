import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {


  return (
    <div>
      <nav>
        <ul>
          <Link to="/"><li>Home</li></Link>
          <Link to="/About"><li>about</li></Link>
          <Link to="/Login"><li>contact us</li></Link>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
