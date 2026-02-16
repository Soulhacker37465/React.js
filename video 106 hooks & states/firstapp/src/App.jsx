import Navbar from "./Components/Navbar"
import Footer from "./Components/footer"
import Card from "./Components/Card"

const App = () => {
  return (
    <>
    <Navbar/>
      <div className="Cards">
        <Card title="card 1" description="this is 1 number" />
        <Card title="card 2" description="this is 2 number" />
        <Card title="card 3" description="this is 3 number" />
        <Card title="card 4" description="this is 4 number" />
      </div>
      <Footer/>
    </>
  )
}

export default App
