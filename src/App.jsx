import { useState } from 'react'
import './App.css'

function App() {
  const choices = ['Rock', 'Paper', 'Scissors']
  const [rounds, setRounds] = useState(0)
  const [message, setMessage] = useState('Make your move!')
  const [history, setHistory] = useState([])

  function play(player) {
    const comp = choices[Math.floor(Math.random() * choices.length)]
    let result
    if (player === comp) result = 'Draw'
    else if (
      (player === 'Rock' && comp === 'Scissors') ||
      (player === 'Scissors' && comp === 'Paper') ||
      (player === 'Paper' && comp === 'Rock')
    ) {
      result = 'You win'
    } else {
      result = 'Computer wins'
    }

    const round = rounds + 1
    setRounds(round)
    const entry = { round, player, comp, result }
    setHistory(prev => [entry, ...prev].slice(0, 100))

    if (result === 'Draw') {
      setMessage(`Round ${round}: It's a draw.`)
    } else if (result === 'You win') {
      setMessage(`Round ${round}: You win! ${player} beats ${comp}.`)
    } else {
      setMessage(`Round ${round}: Computer wins. ${comp} beats ${player}.`)
    }
  }

  function reset() {
    setRounds(0)
    setHistory([])
    setMessage('Make your move!')
  }

  return (
    <div style={{ fontFamily: 'Inter, system-ui, Arial, sans-serif', padding: 24, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
      <h1 style={{ margin: 0 }}>Rock Paper Scissors</h1>

      <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
        {choices.map(c => (
          <button key={c} onClick={() => play(c)} style={{ padding: '10px 18px', fontSize: 16, cursor: 'pointer' }}>
            {c}
          </button>
        ))}
      </div>

      <div style={{ marginTop: 8 }}>
        <strong>Rounds played:</strong> {rounds}
      </div>

      <div style={{ marginTop: 6 }}>
        <strong>Result:</strong> {message}
      </div>

      <div style={{ marginTop: 10 }}>
        <button onClick={reset} style={{ padding: '8px 14px', cursor: 'pointer' }}>Reset</button>
      </div>

      <div style={{ width: '100%', maxWidth: 680, marginTop: 18 }}>
        <h3 style={{ marginBottom: 8 }}>Move history</h3>
        {history.length === 0 ? (
          <div>No moves yet</div>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, maxHeight: 300, overflowY: 'auto', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 6 }}>
            {history.map(h => (
              <li key={h.round} style={{ padding: 10, borderBottom: '1px solid rgba(0,0,0,0.04)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: 14 }}>
                  <div style={{ fontWeight: 600 }}>Round {h.round}</div>
                  <div style={{ color: 'gray' }}>You: {h.player} — Computer: {h.comp}</div>
                </div>
                <div style={{ fontWeight: 700 }}>{h.result}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default App
