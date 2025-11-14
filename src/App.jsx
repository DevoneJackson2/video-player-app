import { useState } from 'react'
import politicsVid from './assets/politics.mp4'
import tetoVid from './assets/teto family guy.mov'
import './App.css'

function App() {

  const [vid, setVid] = useState(0);
  const videos = [politicsVid, tetoVid];

  return (
    <>
      <form onChange={setVid}>

      </form>
      <video controls>
        <source src={politicsVid} type="video/mp4"></source>
      </video>
    </>
    
  )
}

export default App
