import { useState } from 'react'

import './App.css'

function App() {
  const [bgColor, setBgColor] = useState('olive')
  return (
    <div className="w-full h-screen duration-300" 
        style={{ backgroundColor: bgColor }}>
      <div className="flex flex-col items-center justify-center gap-4 h-full ">
        <h1 className="text-2xl font-bold text-olive-500 ">Change Background Color</h1>
        <div className="flex gap-4">
          <button 
          className="bg-red-500 text-white px-4 py-2 rounded-3xl" 
          onClick={() => setBgColor('red')}
          >
            Red
          </button>
          <button 
          className="bg-blue-500 text-white px-4 py-2 rounded-3xl" 
          onClick={() => setBgColor('blue')}
          >
            Blue
          </button>
          <button 
          className="bg-green-500 text-white px-4 py-2 rounded-3xl" 
          onClick={() => setBgColor('green')}
          >
            Green
          </button>
          <button 
          className="bg-yellow-500 text-white px-4 py-2 rounded-3xl" 
          onClick={() => setBgColor('yellow')}
          >
            Yellow
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
