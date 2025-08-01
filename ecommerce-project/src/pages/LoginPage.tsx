import React, { useState } from "react";
import { Link } from "react-router";
import { useNavigate } from "react-router";
import { useLoginMutation } from "../services/LoginService";
const LoginPage:React.FC=()=>{
  const [username, setUsername] = useState(''); 
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const [login] = useLoginMutation();    
  
  const handleSubmit = async(e: React.FormEvent)=>{
    e.preventDefault();
    try{
      const response = await login({username, password}).unwrap();
      console.log("successful login", response);
      localStorage.setItem('token', response.token);
      navigate('/home');
    }catch(error){
      console.log("failed login", error);
      alert("Login failed. Please try again.");
    }
  }
  return(
    <>
    <div className="flex justify-center items-center h-screen">
      <div className="border border-gray-400 rounded-lg px-3 py-5">
        <h3 className="flex justify-center text-xl mb-2">Login Page</h3>
        <div className="m-5">
          <label className="mr-12 text-xl" htmlFor="text">Name:</label>
          <input className="border border-gray-400 rounded-lg px-2 h-9 w-60" type="text" placeholder="Enter your name" value={username} onChange={(e)=>setUsername(e.target.value)}/>
        </div>
        <div className="m-5">
          <label className="mr-5 text-xl" htmlFor="password">Password:</label>
          <input className="border border-gray-400 rounded-lg px-2 h-9 w-60" type="password" placeholder="Enter password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
        </div>
        <div className="flex justify-center mb-2">
          <button className="bg-blue-400 cursor-pointer rounded-lg px-2 h-8 w-20 text-lg" onClick={handleSubmit}>Login</button>
        </div>
       <p className="md:flex-row flex justify-center">Do you have an account? <Link className="text-blue-400 font-bold" to = "/">Signup</Link></p>
      </div>
    </div>
    </>
  )
}
export default LoginPage;