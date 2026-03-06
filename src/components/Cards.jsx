import React from "react";

const Card = (props) => {
    return (
        <div className='Card'>
            <div className="top">
              <img src="{props.logo}" alt="amazon-logo" />
            </div> 

            <div className="center">
              <h2>{props.company}</h2>
              <h1>{props.position}</h1>
              <p>{props.tag1}</p>   <p>{props.tag2}</p>
            </div>

            <div className="bottom">
              <h5>{props.pay}</h5>
              <button>Apply Now</button>
            </div>
  
        </div>
    )
}

export default Card