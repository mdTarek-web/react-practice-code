import React, { useState } from 'react'

const Toggle = () => {
    const [toggle, setToggle] = useState(true);
  return (
    <div style={{ margin: "1rem", backgroundColor: "pink", padding: "1rem"}}>
        {toggle && (<p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit, vel ipsam consequatur deleniti doloremque non dolorum quam optio officiis molestiae?</p>)}
        <div style={{textAlign:"center",}}>
            <button style={{margin:"1rem"}} onClick={()=>{setToggle(!toggle)}}>
                {toggle ? "Hide" : "Show"}
            </button>
           
        </div>
    </div>
  )
}

export default Toggle