export  const EventHandling=()=>{

    function handlebuttonClick(){
       alert("hey iam on click event"); 
    }
    
    return(
    <>
    <button className="bg-yellow-500 text-white" onClick={handlebuttonClick}>Click me</button>
    </>
    )
}