import React, { useRef } from 'react'

const UserForm = () => {
        
    const userNameRef = useRef();
    const PasswordRef = useRef();

    const handleSubmit = (event) =>{
        event.preventDefault();
        const userName = userNameRef.current.value;
        const password = PasswordRef.current.value;
        userNameRef.current.style.color = "red";
        console.log({userName, password});
    }
  return (
     <form onSubmit={handleSubmit}>
        <div>
            <label htmlFor="userName">UserName:</label>
            <input type="text" id='userName' ref={userNameRef} />
        </div>
        <div>
            <label htmlFor="password">Password:</label>
            <input type="password" id='password' ref={PasswordRef}/>
        </div>
        <button type='submit'>Register</button>
     </form>
  )
}

export default UserForm

//52