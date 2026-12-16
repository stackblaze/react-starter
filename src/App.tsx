import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <main>
      <h1>Your React app is live</h1>
      <p>Built with React and Vite, served by StackBlaze.</p>
      <p>
        Edit <code>src/App.tsx</code>, push to GitHub, and it redeploys.
      </p>
      <button type="button" onClick={() => setCount((c) => c + 1)}>
        Clicked {count} times
      </button>
    </main>
  )
}
