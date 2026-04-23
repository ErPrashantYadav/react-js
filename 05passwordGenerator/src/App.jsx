import { useState, useCallback, useEffect, useRef } from 'react'


function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState('prashant')

  const passwordGenerator = useCallback(() => {
    let pass=''
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
    if(numberAllowed) str += '0123456789'
    if(charAllowed) str += '!@#$%^&*()_+'

    for(let i=0; i<length; i++){
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }

    setPassword(pass)

  }, [length, numberAllowed, charAllowed, setPassword])

  return (
    // i need one password input field, one length input field, two checkboxes for number and char, and a button to generate password
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
      <h1>Password Generator</h1>
      <div className="flex flex-col items-start space-y-4 mt-4">
        <div className="flex items-center space-x-2">
          <label htmlFor="length">Length:</label>
          <input
            type="number"
            id="length"
            value={length}
            onChange={(e) => setLength(e.target.value)}
            className="w-16 p-1 text-center bg-gray-800 rounded"
          />
        </div>
      </div> 
      <div className="flex items-center space-x-4 mt-4">
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={numberAllowed}
            onChange={(e) => setNumberAllowed(e.target.checked)}
          />
          <span>Include Numbers</span>
        </label>
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={charAllowed}
            onChange={(e) => setCharAllowed(e.target.checked)}
          />
          <span>Include Special Characters</span>
        </label>
      </div>
      <button
        onClick={passwordGenerator}
        className="mt-4 px-4 py-2 bg-blue-600 rounded hover:bg-blue-700 transition"
      >
        Generate Password
      </button>
      <div className="mt-4 p-4 bg-gray-800 rounded w-full text-center">
        <h2 className="text-lg font-bold mb-2">Generated Password:</h2>
        <p className="text-xl font-mono">{password}</p>
      </div>
    </div>
 
  )
}

export default App
