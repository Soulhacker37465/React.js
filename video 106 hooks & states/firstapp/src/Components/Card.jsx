
import "./Card.css"

const Card = (props) => {
  return (
    <div className='card'>
      <img src="https://thumbs.dreamstime.com/b/concept-thinking-background-brain-cpu-mind-series-technology-symbols-subject-computer-science-artificial-concept-117062986.jpg?w=768" alt="" width={333} style={{border:"2px solid black"}} />
      <h1>{props.title}</h1>
      <h2>{props.description}</h2>
    </div>
  )
}

export default Card
