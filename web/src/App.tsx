import { useEffect, useState } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <main
      style={{
        maxWidth: 720,
        margin: '0 auto',
        padding: 24,
        display: 'grid',
        gap: 16,
      }}
    >
      <h1 style={{ margin: 0 }}>Olá, Netlify + React + TS</h1>
      <p style={{ margin: 0, opacity: 0.8 }}>
        Página simples em TSX pronta para publicar no Netlify.
      </p>

      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <button onClick={() => setCount((c) => c + 1)}>Contagem: {count}</button>
        <span>
          Hora atual: <code>{time.toLocaleTimeString()}</code>
        </span>
      </div>
    </main>
  )
}

export default App
