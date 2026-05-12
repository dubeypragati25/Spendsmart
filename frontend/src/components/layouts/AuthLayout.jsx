import React from 'react';
import card from "../../assets/image.png";

const AuthLayout = ({children}) => {
  return (
    <div className='flex'>
      <div className='flex flex-col w-screen h-screen md:w-[60vw] px-12 pt-8 pb-12'>
        <h2 className='text-lg font-medium text-black '>Expense Tracker</h2>
        {children}
      </div>

      <div className='hidden md:block w-[40vw] h-screen bg-violet-50 bg-auth-bg-img bg-cover bg-no-repeat bg-center overflow-hidden p-8 relative'>
        <div className='w-48 h-48 rounded-[40px] bg-purple-600 absolute -top-7 -left-7'></div>
        <div className='w-48 h-56 rounded-[40px] border-[20px] border-fuchsia-600 absolute top-[30vh] -right-10'></div>
        <div className='w-48 h-48 rounded-[40px] bg-purple-500 absolute -bottom-7 -left-7'></div>
        <img src={card} alt='graph' className=" w-100 lg:w-[100%] h-60 bg-white absolute bottom-50"></img>
      </div>
    </div>
  );
};

export default AuthLayout;