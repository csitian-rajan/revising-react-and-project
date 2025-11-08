import { useState } from "react"

export const UseState=()=>{
   const[count,setCount]=useState(0);
    function handleButtonClick(){
    setCount(()=>count+1)
     console.log(count);
    }
    function handleButtonResetClick(){
        setCount(0);
        console.log(count);
    }
    return(
        
        <>
        <h1 className="text-5xl ml-50 mb-5">{count}</h1>
        <button className=" text-5xl border-yellow-950 bg-sky-500 text-black m-10" onClick={handleButtonClick}>Increament</button>
        <button className=" text-5xl border-yellow-950 bg-sky-500 text-black m-10" onClick={handleButtonResetClick}>Reset</button>
        </>
    )
}