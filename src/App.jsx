import { useState } from 'react'
import './App.css'
import { EventHandling } from './EventHandling'
import { UseState } from './hooks/UseState'
import { ToggleSwitch } from './hooks/ToggleSwitch'
import { UseStateChallenge } from './hooks/UseStateChallenge'
import { UseStateCounterChallange } from './hooks/UseStateCounterChallange'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='flex flex-col justify-center align-middle'>
      {/* <h1 className='text-5xl font-bold underline'>hey now i revising react </h1>
      <h3 className='text-2xl m-10'>Its hard but i will do it</h3> */}

      {/* <EventHandling />
       */}
       {/* <UseState /> */}
        <h1 className='text-black'>hey</h1>
       {/* <ToggleSwitch /> */}
       {/* <UseStateChallenge /> */}
       <UseStateCounterChallange />
      
      
    </div>
  )
}

export default App
