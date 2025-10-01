import { useState } from 'react'


function App() {
  const [message, _setMessage] = useState('Hello Vite + React!')

  return (
    <>
      <h1 className='bg-red-500 text-white'>{message}</h1>
    </>
  )
}

export default App
