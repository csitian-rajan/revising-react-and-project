import { useState } from "react";
import "./toggleswitch.css";
export const ToggleSwitch=()=>{
    const[isOn,setOn]=useState(false);
    function handleSwitch(){
        setOn(!isOn);
    }
    return(
        <div className="constainer rounded-full border border-indigo-600 w-70 h-30 pt-5.5 bg-gray-500" onClick={handleSwitch} style={{backgroundColor:isOn?"green":""}}> 
        <div className={ `switch ${isOn?"on":"off"} border rounded-full border-pink-500 h-20 w-25 pt-5 ml-2`}>
            <span className="text-3xl pl-4 ">{isOn?"ON":"Off"}</span>
        </div>
        </div>
    )
}