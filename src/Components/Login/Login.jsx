import React, { useState } from 'react'
import style from './Login.module.css'
import { useForm } from 'react-hook-form'
import z, { email } from 'zod';

import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { UserContext } from '../../Context/UserContext';

export default function Login() {
  const [apiError, setapiError] = useState("");//if error is happen show to me the error in ui
  const [isLoading, setisLoading] = useState(false)


  let { isLogin, setisLogin }=useContext(UserContext)

  const navigate = useNavigate();

  const schema = z.object({
    email: z.email("invalid email"),
    password: z.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#-]).{8,}$/,
      "password must be one upper case one lower case one special char and numbers"),
    
  });



  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(schema)
  });
  let { register, handleSubmit, formState } = form;




  function handleLogin(values) {
    setisLoading(true);
    //call api
    axios.post(`https://linked-posts.routemisr.com/users/signin`, values)
      .then((res) => {
        console.log(res);

        if (res.data.message == "success") {
          setisLoading(false);
          localStorage.setItem("userToken",res.data.token)
          setisLogin(res.data.token)

          navigate("/")
        }
      })
      .catch((err) => {
        setisLoading(false);

        setapiError(err.response.data.error)
      })
  }



  return <>



    <form onSubmit={handleSubmit(handleLogin)} className="max-w-md mx-auto my-5 h-screen  mt-14">

      {apiError && <h1 className='bg-red-500 text-center text-white rounded-md my-4 p-2 font-bold'>{apiError}</h1>}

      <div className="relative z-0 w-full mb-5 group">
        <label htmlFor="email" className="peer-focus:font-medium   
   absolute text-2xl text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6
   scale-75 top-3 -z-10 origin-[0] 
    peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0
    peer-focus:scale-75 peer-focus:-translate-y-6">Enter Your Email</label>
        
        <input type="email" {...register("email")}
          id="email" className="block py-2 px-0 w-full text-sm  text-white
     bg-transparent border-0 border-b-2 appearance-none
      dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0
      focus:border-blue-600 peer" placeholder=" " />
      
  
        {formState.errors.email && formState.touchedFields.email ? (<p
          className='text-red-500 font-semibold text-center my-2'>
          {formState.errors.email.message}</p>) : ("")}
      </div>

      <div className="relative z-0 w-full mb-5 group">

        <label htmlFor="password" className="peer-focus:font-medium 
  absolute text-2xl text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6
  scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto
   peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0
   peer-focus:scale-75 peer-focus:-translate-y-6">Enter Your Password</label>
        <input type="password" {...register("password")} id="password" className="block py-2.5 px-0 w-full text-sm
   text-white bg-transparent border-0 border-b-2 border-gray-300 appearance-none
  dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0
     focus:border-blue-600 peer" placeholder=" " />
    
        {formState.errors.password && formState.touchedFields.password ? (<p
          className='text-red-500 font-semibold text-center my-2'>
          {formState.errors.password.message}</p>) : ("")}
      </div>


      <button type="submit"
        disabled={isLoading}//if it is loading it will be disabled 
        className="text-white
       bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none
        focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center
         dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
        {isLoading ? <i className='fas fa-spinner fa-spin text-white'></i> : "Login"}
      </button>
    </form>


  </>
}
