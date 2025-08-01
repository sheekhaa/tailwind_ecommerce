import React, { useState } from "react";
import { Link } from "react-router";
import { useNavigate } from "react-router";
import { useAddDataMutation } from "../services/SignupService";
const SignupPage:React.FC=()=>{
  const [username, setUserName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const [addData] = useAddDataMutation();

    const handleSubmit = async(e: React.FormEvent)=>{
      e.preventDefault();

      try{
        const response = await addData({username, email, password}).unwrap();
        console.log("sucessfull signup", response);
        localStorage.setItem('token', response.token);
        navigate('/login');
      } catch(error){
        console.log("signup failed", error);
        alert ("signup failed. please try again.");
      }
    }

    
  return(
    <>
    <div className="flex justify-center items-center h-screen">
      <div className="border border-gray-500 px-3 py-5 rounded-lg " >
        <h2 className="flex justify-center text-xl mb-2 ">Signup Page</h2>
      <div className="m-5">  
        <label className="mr-13 text-xl" htmlFor="text">Name:</label>
        <input className="border border-gray-400 rounded-md px-2 h-9 w-60" value={username} onChange={(e)=>setUserName(e.target.value)} type="text" placeholder="Enter your name" />


      </div>

      <div className="m-5">
        <label className="mr-14 text-xl" htmlFor="email">Email:</label>
        <input className="border border-gray-400 rounded-md px-2 h-9 w-60" value={email} onChange={(e)=> setEmail(e.target.value)} type="email" placeholder="Enter your email" />
      </div>

      <div className="m-5">
        <label className="mr-5 text-xl" htmlFor="password">Password:</label>
        <input className="border border-gray-400 rounded-md px-2 h-9 w-60" type="password" value={password} onChange={(e)=> setPassword(e.target.value)} placeholder="Enter password" />
      </div>
      <div className="flex justify-center mb-2"><button className="bg-blue-400 cursor-pointer hover:bg-blue-500 w-20 h-8 rounded-lg text-lg" onClick={handleSubmit}>SignUp</button></div>
      <p className="md:flex-row flex justify-center">Already have an account? <Link className="text-blue-400 font-bold" to = "/login">Login</Link></p>
    </div>
    </div>
    </>
  )
}
export default SignupPage;


