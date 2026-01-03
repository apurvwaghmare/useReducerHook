import './App.css'
import { useReducer } from 'react'

const initialstate = 0;
const reducer = (state, action) => {
  switch(action) {
    case "increment":
      return state + 1;

    case "decrement":
      return state - 1;

    default:
      return state;
  }
};

function App() {

  const [state, dispatch] = useReducer(reducer, initialstate);
  return (
    <>
      <div className="app flex flex-col items-center justify-center min-h-screen gap-4">
        <h2 className="text-4xl font-bold">{state}</h2>
        <div className="flex gap-4">
          <button onClick={() => {dispatch("increment")}} className='border-2 border-gray-800 px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600 transition cursor-pointer'>Plus</button>
          <button onClick={() => {dispatch("decrement")}} className='border-2 border-gray-800 px-6 py-3 bg-red-500 text-white rounded hover:bg-red-600 transition cursor-pointer'>Minus</button>
        </div>
      </div>
    </>
  )
}

export default App
