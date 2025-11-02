import { useState } from 'react';
import './App.css'

function App() {

  let [count, setCount] = useState(0);  //useState gives array to use that array we are destructuring it.

  function increment(){
    // count++;
    setCount(count + 1);
  }

  function decrement(){
    // count--;
    setCount(count - 1);
  }

  function reset(){
    setCount(0);
  }
  

  return (
    <>
    <h1>Counter App</h1>
    <p>Count: {count}</p>

  <div className='buttons'>
    <button onClick={increment}>➕ Increment</button>
    <button onClick={decrement}>➖ Decrement</button>
    <button onClick={reset}>🔄️ Reset</button>
  </div>
    </>
  )
}

export default App
