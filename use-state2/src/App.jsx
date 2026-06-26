import './App.css'
import { useState } from 'react'

function App() {
  const [state, setState] = useState({ count: 0, log: [] })


  function handleClick() {
    setTimeout(() => {
      setState((prev) => {
        const newCount = prev.count + 1;
        return {
          count: newCount,
          log: [...prev.log, `Новое значение: ${newCount}`]
        }
      })
    }, 3000)
  }

  return (
    <>
      <p>{state.count}</p>
      <ul>
        {state.log.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
      <button onClick={handleClick}>+1</button>
    </>
  )
}

export default App