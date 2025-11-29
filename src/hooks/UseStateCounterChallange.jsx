import { useState } from "react"

export const UseStateCounterChallange=()=>{
    const[count,setCount]=useState(0);
    const[number,setNumber]=useState("");
    const handleChange=(e)=>{
        setNumber(Number(e.target.value));

      
    }
      const handleIncrement=()=>{
            setCount(prev=>{
                if(prev+number>100) return 100;
               return prev+number
            })
        }
         const handleDecrement=()=>{
            setCount(prev=>{
                if(prev-number<0) return 0;
               return prev-number;
            })
        }
         const Reset=()=>{
            setCount(0);
        }
    return(
        <div className="text-black border grid grid-rows-3 gap-5 w-100">
        <h1>Counter challenge</h1>
        <div>
            <p>Count:{count}</p>
        </div>
        <div>
             <label> enter number</label>
        <input type="number" name="" id="" value={number} onChange={handleChange} className="border-2 w-50"/>
        </div>
       <div className="grid grid-cols-3 gap-4">
        <button className="bg-black text-white" onClick={handleIncrement}>increament</button>
        <button className="bg-black text-white" onClick={handleDecrement}>Decreament</button>
        <button className="bg-black text-white" onClick={Reset}>Reset</button>
        
        </div>
        </div>
        
      
    )
}