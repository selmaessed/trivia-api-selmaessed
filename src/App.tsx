import { useState } from "react"
import "./App.css" // tämä on tärkeä, luodaan sinne CSS

function App() {
  const [question, setQuestion] = useState(
    "Click the button to get a trivia question!"
  )

  const fetchTrivia = async () => {
    try {
      const response = await fetch("https://opentdb.com/api.php?amount=1")

      if (response.status === 429) {
        setQuestion("Please try again in a moment.")
        return
      }

      const data = await response.json()
      setQuestion(data.results[0].question)
    } catch (error) {
      setQuestion("Something went wrong.")
    }
  }

  return (
    <div className="container">
      <h1>Trivia Question</h1>
      <p dangerouslySetInnerHTML={{ __html: question }}></p>
      <button onClick={fetchTrivia}>Get Trivia Question</button>
    </div>
  )
}

export default App