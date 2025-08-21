import React, { useState } from 'react'
import style from './form.module.css'


export default function FROM2() {

  const [user, setUser] = useState({ name:"", password:"", email:"",});
  const { name, password, email} = user;

  const handleChange = (e) =>{
    setUser({ ...user, [e.target.name]: e.target.value });

    // const filedName = e.target.name;
    // if(filedName === "name"){
    //      setUser({ name:e.target.value,password,email})
    // }else if(filedName === "password"){
    //     setUser({ name,password:e.target.value,email});
    // }else if(filedName === "email"){
    //      setUser({ name,password,email:e.target.value});
    // }
  }
   
    const handleSubmit = (e) =>{
    console.log("form is Submit");
    e.preventDefault();
    console.log(user);
  }
  return (
    <div>
      <h1>Registration</h1>
      <form active="" onSubmit={handleSubmit}>
        <div className={style.formGroup}>
          <label htmlFor="name">Name: </label>
          <input type="text" name="name" id="name" value={name} onChange={handleChange} required />
        </div>
        <div className={style.formGroup}>
          <label htmlFor="password">Password: </label>
          <input type="password" name="password" value={password} onChange={handleChange} id="password" required />
        </div>
        <div className={style.formGroup}>
          <label htmlFor="email">Email: </label>
          <input type="email" name="email" id="email" value={email} onChange={handleChange} required />
        </div>
        <button type="submit">Register</button>
      </form>
    </div>
  )
}


