import React,{useState} from "react"

export default function Counter(){
    const [count,setCount] = useState(0);
        function incrment(){
            setCount(count+1);
        }

        function decrment(){
            setCount(count-1);
        }
    return (
       
        <div>
            <h2>Counter App</h2>
            <h3>{count}</h3>
            <button onClick={incrment}>Increment</button>
            <button onClick={decrment}>Decrement</button>
            <button onClick={() => setCount(0)}>Reset</button>
        </div>
    )
}
