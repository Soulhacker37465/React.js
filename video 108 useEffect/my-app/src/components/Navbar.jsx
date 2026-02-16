import {useEffect} from 'react'

const Navbar = ({color}) => {

  useEffect(() => {   // hamesha chalte hai Reload per
    alert("Hey Welcome to my page")

  })

  useEffect(() => { // run only on first render
    alert("Hey this is the first render ")
  }, [])
  
  useEffect(() => { // run only on certain values change 
    alert("Hey i am running because of color was change")
  }, [color])
  

  return (
    <div>
      I am navbar of {color} color hehe...
    </div>
  )
}

export default Navbar
