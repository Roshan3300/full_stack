import { useState, useEffect } from 'react'

import './App.css'

function App() {
  const [message, setMessage] = useState("")
  
  useEffect(() => {
   fetch("http://localhost:4000/api/message")
    .then ((res) => res.json())
    .then ((data) => setMessage(data.message))
    .catch((err)=>{
        console.error("error",err);
    });
  }, [])

  return (
    <>
     <h1> Hello Roshan</h1>
     <h2> From Backend - {message}</h2>
     <h1> Full Stack Application is working complectly </h1>
    
    </>
  )
}

export default App
