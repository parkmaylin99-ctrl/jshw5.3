import { useState } from "react";
import "./style.css"



const Counter =()=>{
    const [count, setCount] = useState(0);

    const minus_fn = ()=> {
        if(count == -10){
            alert("no more counting")
            return
        }
        setCount(count - 1)
    }
    const plus_fn = ()=> {
        if(count == 10){
            alert("no more counting")
            return
        }
        setCount(count + 1)
    }

    

    return <div>
        <h3>Meka</h3>
        <div className="counter">
            <button onClick={minus_fn}>-</button>
            <p>{count}</p>
            <button onClick={plus_fn}>+</button>
        </div>
    </div>
}

export default Counter