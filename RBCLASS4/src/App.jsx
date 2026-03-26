import { useEffect, useState } from 'react'
import './App.css'

function App() {
const [text,setText] = useState('');

// VARIATION 1 => Every App.jsx Render pe ye wala code chalgea
// useEffect(()=>{
//   console.log("UI RENDERING DONE");
// })
 
// Variation 2 -> First render
// useEffect(() => {
// console.log("UI RENDERING DONE");
// },[]);

// Variation 3 => text change pe chalega , whenever dependecy changes
// useEffect(() => {
// console.log("Change OBserved");
// },[text]);


// Variation 4 => to handle unamounting of a component

useEffect(()=>{
  // add event listner

console.log("listner added");

  return ()=>{
    console.log("Listner remove");
    
  }
})

  function chagnehandler(event){
    console.log(text);
    setText(event.target.value);
    }
  return (
    <div className='App'>
      <input type="text" onChange={chagnehandler} />



    </div>
  )
}

export default App
