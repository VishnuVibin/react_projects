import React, { useEffect } from 'react'
import { useState } from 'react';
import './Register.css'
const Register = () => {
    const[name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[phno,setNo]=useState("");
    const store=()=>{
        const user={
          name:name,
          email:email,
          phone:phno
        };
        var users=JSON.parse(localStorage.getItem("users"));
        if (users === null) {
        users = [];
    }
        users.push(user);
        localStorage.setItem("users",JSON.stringify(users));
        alert("Registration successful ");

      }



      console.log(localStorage.getItem("users"));
      


  return (
    <>
    <form onSubmit={store}>
    <div className="container"><center><h1>REGISTER</h1></center>
    <label>Name</label>
    <input type="text" placeholder="enter your name" value={name} onChange={(e)=>setName(e.target.value)}  />
    <label>Email</label>
    <input type="email" placeholder="enter the mail id" value={email} onChange={(e)=>setEmail(e.target.value)}  />
    <label>PH NO</label>
    <input type="tel" placeholder="enter the phone number" value={phno} onChange={(e)=>setNo(e.target.value)}   />
    <input type="text"/>
    <button type='submit' >Submit</button></div>
    </form>
    </> 
  )
}

export default Register