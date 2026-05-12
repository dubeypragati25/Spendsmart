import React, { useState } from 'react';
import { FaRegEye , FaRegEyeSlash } from 'react-icons/fa';

const Input = ({value,onchange,placeholder,label,type}) => {
    const [showPassword,setShowpassword] = useState(false);

    const togglepassword=()=>{
        setShowpassword(!showPassword);
    };
  return (
    <div>
        <label className='text-[13px] text-slate-800'>{label}</label>
        <div className='input-box'>
            <input
            className='w-full bg-transparent outline-none'
            type={type=='password'?showPassword?'text':'password':type}
            placeholder={placeholder}
            value={value}
            onChange={(e)=>onchange(e)}
           />
           {type==="password" && (
            <>
            {showPassword?(
                <FaRegEye
                size={22}
                className='text-primary cursor-pointer'
                onClick={()=>togglepassword()}
                />
            ):(
                <FaRegEyeSlash
                size={22}
                className='text-slate-400 cursor-pointer'
                onClick={()=>togglepassword()}
                />
            )}
           </>)}
        </div>
    </div>
  );
};

export default Input;