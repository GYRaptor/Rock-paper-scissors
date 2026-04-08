import { useState } from 'react'

function App() {
  const [computerScore, setComputerScore] = useState(0)
  const [userScore, setUserScore] = useState(0)
  const [computerMove, setComputerMove] = useState("")
  const [userMove, setUserMove] = useState("")
  const [round, setRound] = useState(0)
  const [userStreak, setUserStreak] = useState(0)
  const [computerStreak, setComputerStreak] = useState(0)
  const [maxUserStreak, setMaxUserStreak] = useState(0)
  const [maxComputerStreak, setMaxComputerStreak] = useState(0)
  const [lastWinner, setLastWinner] = useState("")

  function reset() {
    setComputerScore(0)
    setUserScore(0)
    setComputerMove("")
    setUserMove("")
    setRound(0)
    setUserStreak(0)
    setComputerStreak(0)
    setMaxUserStreak(0)
    setMaxComputerStreak(0)
    setLastWinner("")
  }

  function handleClick(userMove) {
    return () => {
      let _computerMove = ""
      let _userScore = userScore
      let _computerScore = computerScore
      let _round = round
      let _userStreak = userStreak
      let _computerStreak = computerStreak

      _round++
      setRound(_round)

      let randomNumber = Math.random()
      if (randomNumber < 0.33) {
        _computerMove = "rock"
      } else if (randomNumber < 0.66) {
        _computerMove = "paper"
      } else {
        _computerMove = "scissors"
      }

      if (userMove === _computerMove) {
        setLastWinner("Tie")
      } else if (
        (userMove === "rock" && _computerMove === "scissors") ||
        (userMove === "paper" && _computerMove === "rock") ||
        (userMove === "scissors" && _computerMove === "paper")
      ) {
        _userScore++
        _userStreak++
        _computerStreak = 0
        setLastWinner("User")
      } else {
        _computerScore++
        _computerStreak++
        _userStreak = 0
        setLastWinner("Computer")
      }

      setUserScore(_userScore)
      setComputerScore(_computerScore)
      setComputerMove(_computerMove)
      setUserMove(userMove)
      setUserStreak(_userStreak)
      setComputerStreak(_computerStreak)

      if (_userStreak > maxUserStreak) {
        setMaxUserStreak(_userStreak)
      }
      if (_computerStreak > maxComputerStreak) {
        setMaxComputerStreak(_computerStreak)
      }

      if (_userScore === 5 || _computerScore === 5) {
        setTimeout(() => {
          alert(`${_userScore === 5 ? "User" : "Computer"} wins the game!`)
          reset()
        }, 100)
      }
    }
  }

  return (
    <div style={{ textAlign: "center", fontFamily: "Arial" }}>
      <h1>Rock Paper Scissors</h1>

      <h2>Round: {round}</h2>

      <h2>Score (Computer : User)</h2>
      <h2>{computerScore} : {userScore}</h2>

      <h3>Current Streak: {computerStreak} : {userStreak}</h3>
      <h3>Max Streak: {maxComputerStreak} : {maxUserStreak}</h3>

      <h3>Moves: {computerMove} : {userMove}</h3>

      <h3>Last Round Winner: {lastWinner}</h3>

      <h3>
        Overall Winner: {
          computerScore > userScore
            ? "Computer"
            : userScore > computerScore
            ? "User"
            : "Tie"
        }
      </h3>

      <div style={{ margin: "20px" }}>
        <button onClick={handleClick("rock")}>🪨</button>
        <button onClick={handleClick("paper")}>📄</button>
        <button onClick={handleClick("scissors")}>✂️</button>
      </div>

      <button onClick={reset}>🔄 Reset</button>
    </div>
  )
}

export default App