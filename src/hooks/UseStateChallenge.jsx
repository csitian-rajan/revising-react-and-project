import { useState } from "react";

export const UseStateChallenge=()=>{
    const user=[{name:"rajan",age:24},
                {name:"suman",age:20},
                {name:"ashish",age:24},
                {name:"ashish",age:24},
    ]
    const[users,setUsers]=useState(user)
    return(
        <div className="text-black">
         <h1 className="text-2xl">the name and age is below</h1>
         { users.map((curElem,index)=>{
            console.log(index);
            return(
            <li key={index}>{index}.{curElem.name} and age is {curElem.age} years old</li>
            
            ) })}
        </div>
    )
}