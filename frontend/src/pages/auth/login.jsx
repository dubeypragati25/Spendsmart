import React, { useContext, useState } from 'react';
import AuthLayout from "../../components/layouts/AuthLayout";
import Input from '../../components/Inputs/input';
import { Link, useNavigate } from 'react-router-dom';
import { validateEmail } from '../../utils/helper';
import axiosInstance from '../../utils/axiosinstance';
import { UserContext } from '../../context/userContext';
import { API_PATHS } from '../../utils/apiPaths';
//import { Navigate } from 'react-router-dom';

const Login = () => {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");
  const {updateUser} = useContext(UserContext);
  const navigate = useNavigate();
  const handleLogin =async(e) =>{
    e.preventDefault();
    if(!validateEmail(email)){
      setError("Please enter a valid email");
      return;
    }
    if(!password){
      setError("Please enter a valid password");
      return;
    }
    setError("");

    /// Login api
    try{
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN,{
        email,
        password,
      });
      const {token,user} = response.data;
      if(token){
        localStorage.setItem("token",token);
        updateUser(user);
        navigate("/dashboard");
      }
    }
    catch(err){
      if(err.response&&err.response.data.message){
        setError(err.response.data.message);
      }
      else{
        setError("Something went wrong .Plaese try again.");
      }
    }
  }
  return (
    <AuthLayout>
      <div className=' lg:w-[70%] h-full md:h-full flex flex-col justify-center'>
        <h3 className='text-xl font-semibold text-black'>Welcome Back</h3>
        <p className='text-xs text-slate-700 mt-[5px] mb-6'>Please enter your details to log in</p>
        <form onSubmit={handleLogin}>
          <Input
            value={email}
            onchange={({target})=>setEmail(target.value)}
            label = "Email Address"
            placeholder = "sachi@gmail.com"
            type = "text"
          />
          <Input
          value={password}
          onchange={({target})=>setPassword(target.value)}
          label="Password"
          placeholder="Min 8 characters"
          type = "password"
          />
          {error && <p className='text-red-500 text-xs pb-2.5' >{error}</p>}
          <button type='submit' className='btn-primary'>
            LOGIN
          </button>
          <p className='text-xs'>Don't have an account?{"  "} 
            <Link className='text-primary' to='/signup'>Signup</Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
};

export default Login;