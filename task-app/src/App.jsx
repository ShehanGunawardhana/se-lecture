import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [input,setInput ] = useState('')
  const [tasks,setTasks]=useState([])
  function handelTask(){
	if(input.trim()==='')return;
	setTasks([...tasks,input]);
        setInput('');
  }
  

  return (
    <>
    <input
      type="text"
      value={input}
      placeholder="Enter a task"
      onChange={(e)=>setInput(e.target.value)}
    />
    <button onClick={handelTask}>Add task</button>
    {tasks.length===0?(
	<p>No tasks added yet</p>
    ):(
      <ul>
       {tasks.map((tasks,index)=>(
		<li key={index}>{tasks}</li>
	)
	)}
      </ul>
     )}
      
    </>
  )
}

export default App
