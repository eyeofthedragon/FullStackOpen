import { useState } from 'react'


const Button = ({ onClick, text}) => <button onClick={onClick}> {text} </button>

const StatisticLine = ({ text, value }) => {
  return (
    <tr>
      <td>{text}:</td>
      <td>{value}</td>
    </tr>
  )
}

const Statistics = (props) => {
  if (props.total === 0) {
    return (
      <div>No feedback available. Please click the buttons to leave your feedback.</div>
    )
  }

  return (
    <div>
      <h2>Statistics</h2>
      <table>
        <tbody>
          <StatisticLine text="Good" value={props.good} />
          <StatisticLine text="Neutral" value={props.neutral} />
          <StatisticLine text="Bad" value={props.bad} />
          <StatisticLine text="Total" value={props.total} />
          <StatisticLine text="Average" value={props.average} />
          <StatisticLine text="Positive (%)" value={props.percPositive} />
        </tbody>
      </table>
    </div>
  )
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  //statistics
  const [total, setTotal] = useState(0)
  const [average, setAverage] = useState(0)
  const [percPositive, setPercPositive] = useState(0)

  const handleGoodClick = () => {
    const updatedGood = good + 1
    setGood(updatedGood)
    
    const updatedTotal = total+1
    setTotal(updatedTotal)
    
    const updatedAvg = (updatedGood * 1 + neutral * 0 + bad * -1) / (updatedTotal)
    setAverage(updatedAvg)

    const newPercPositive = (updatedGood / updatedTotal) * 100
    setPercPositive(newPercPositive)
  }

  const handleNeutralClick = () => {
    const updatedNeutral = neutral + 1
    setNeutral(updatedNeutral)
    
    const updatedTotal = total + 1
    setTotal(updatedTotal)
    
    const updatedAvg = (good * 1 + updatedNeutral * 0 + bad * -1) / (updatedTotal) 
    setAverage(updatedAvg)

    const newPercPositive = (good / updatedTotal) * 100
    setPercPositive(newPercPositive)
  }

  const handleBadClick = () => {
    const updatedBad = bad + 1
    setBad(updatedBad)
    
    const updatedTotal = total+1
    setTotal(updatedTotal)
    
    const updatedAvg = (good * 1 + neutral * 0 + updatedBad * -1) / (updatedTotal)
    setAverage(updatedAvg)

    const newPercPositive = (good / updatedTotal) * 100
    setPercPositive(newPercPositive)
  }

  return (
    <div>
      <h1>Unicafe Feedback</h1>
      <Button onClick={handleGoodClick} text="Good" />
      <Button onClick={handleNeutralClick} text="Neutral" />
      <Button onClick={handleBadClick} text="Bad" />
      <p> </p>
      <Statistics good={good} neutral={neutral} bad={bad} total={total} average={average} percPositive={percPositive} />
    </div>
  )
}

export default App