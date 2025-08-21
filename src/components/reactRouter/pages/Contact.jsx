import React from 'react'
import { useNavigate } from 'react-router-dom'

const Contact = () => {

   const navigate = useNavigate();

  return (
     <div>
        <h1>Contact Page</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Non nesciunt perferendis,
         adipisci dicta quisquam ullam suscipit tenetur eos beatae accusantium magni,
          placeat quam aut qui ratione ad ipsum id nemo, nulla exercitationem unde! Ut facilis, 
          veniam esse inventore, cupiditate animi ducimus deleniti suscipit molestiae 
          sint dolore quidem modi magni vero!</p>
           <p> consectetur adipisicing elit. Non nesciunt perferendis,
         adipisci dicta quisquam ullam suscipit tenetur eos beatae accusantium magni,
          placeat quam aut qui ratione ad ipsum id nemo, nulla exercitationem unde! Ut facilis, 
          veniam esse inventore, </p>
          <button onClick={() =>{
            navigate("/");
          }}>Go to Home page</button>
    </div>
  )
}

export default Contact