import React, { useState } from 'react'
import style from './form.module.css'


export default function FROM() {

  // const [name, setName] = useState('');
  // const [password, setPassword] = useState('');
  // const [email, setEmail] = useState('');

  const [user, setUser] = useState({ name:"", password:"", email:"",});
  const { name, password, email} = user;

  const handleNameChange = (e) =>{
    // setName(e.target.value);
    setUser({ name:e.target.value,password,email});
  }
    const handlePasswordChange = (e) =>{
    //  setPassword(e.target.value);
    setUser({ name,password:e.target.value,email});
  }
    const handleEmailChange = (e) =>{
    //  setEmail(e.target.value);
    setUser({ name,password,email:e.target.value});
  }
    const handleSubmit = (e) =>{
    console.log("form is Submit");
    e.preventDefault();
    // let userInfo = {
    //   name: name,
    //   password: password,
    //   email: email,
    // };
    console.log(user);
  }
  return (
    <div>
      <h1>Registration</h1>
      <form active="" onSubmit={handleSubmit}>
        <div className={style.formGroup}>
          <label htmlFor="name">Name: </label>
          <input type="text" name="name" id="name" value={name} onChange={handleNameChange} required />
        </div>
        <div className={style.formGroup}>
          <label htmlFor="password">Password: </label>
          <input type="password" name="password" value={password} onChange={handlePasswordChange} id="password" required />
        </div>
        <div className={style.formGroup}>
          <label htmlFor="email">Email: </label>
          <input type="email" name="email" id="email" value={email} onChange={handleEmailChange} required />
        </div>
        <button type="submit">Register</button>
      </form>
    </div>
  )
}


