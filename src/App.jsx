 import { useState } from "react";
import './App.css'

function App(){

  let [counter, setCounter] = useState(1);

  function AddValue(){
 let num = Math.round(Math.random() * 100);

  setCounter(counter + num);
  console.log("Value Added", counter)
  }

  function RemoveValue(){
  let num = Math.round(Math.random() * 100);
  setCounter(counter - num);
  console.log("Value Removed", counter)
  }

  return(
    <div>
       <div style={{ backgroundColor: counter === 0 ? "lightgreen" : "white" }}></div>
      <h1>Counter Game</h1>
      <h3>Challenge : Settle the Counter Value to 0</h3>
      <h2 style = {{backgroundColor : "red", padding : "10px"}}>Counter Value = {counter}</h2>
      <button onClick={AddValue}>Add Value</button> <br /><br />
      <button onClick={RemoveValue}>Remove Value</button>

      {counter === 0 ? <h2>Congratulations you won 🥳</h2> : null}
    </div>
  );
  if(counter < 0){
    return(
      <body style={{backgroundColor : "red"}}></body>
    );
  }
}

export default App;