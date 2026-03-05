import { useState } from 'react'
import './App.css'

function App() {

  return (
    <>
     <div className='parent'>

        <div className='Card'>
            <div className="top">
              <img src="./amazon-logo.jpg" alt="amazon-logo" />
            </div> 

            <div className="center">
              <h2>Amazon</h2>
              <h1>Web Developer</h1>
              <p>Full-time</p>   <p>Full-time</p>
            </div>

            <div className="bottom">
              <h5>$150/hr</h5>
              <button>Apply Now</button>
            </div>
  
        </div>

          <div className='Card'>
            <div className="top">
              <img src="./amazon-logo.jpg" alt="amazon-logo" />
            </div> 

            <div className="center">
              <h2>Amazon</h2>
              <h1>Web Developer</h1>
              <p>Full-time</p>   <p>Full-time</p>
            </div>

            <div className="bottom">
              <h5>$150/hr</h5>
              <button>Apply Now</button>
            </div>
  
        </div>

     </div>
    </>
  )
}

export default App
