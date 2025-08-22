import React from 'react'
import style from './Profile.module.css'
import { useQuery } from '@tanstack/react-query'
import axios, { Axios } from 'axios'
import UserPosts from '../UserPosts/UserPosts'
import ChangePassword from './../ChangePassword/ChangePassword';
import UploadPhoto from './../UploadPhoto/UploadPhoto';

export default function Profile() {

  function getUserData() {
    return axios.get(`https://linked-posts.routemisr.com/users/profile-data`, {
      headers: {
        token:localStorage.getItem("userToken")
      }
    })
  }

  let {data,error ,isError,isLoading }=useQuery({
    queryKey: ["userData"],
    queryFn: getUserData,
    select: (data) => data?.data?.user

  })
  console.log(data);
  


  return <>
    <div className="w-full md:w-[80%] lg:w-[60%] mx-auto text-center border-2 border-slate-800 bg-slate-400 rounded-lg p-4">

      <img src={data?.photo}  className="size-[50px] mx-auto p-1" alt='' />
      <p>Name: {data?.name }</p>
      <p>Gender: { data?.gender}</p>
      <p>Email:{data?.email }</p>
      <p>Birthday:{data?.dateOfBirth }</p>
    </div>


    <div className=" w-full md:w-[80%] lg:w-[60%] mx-auto text-center flex flex-col gap-3 justify-center border-2 border-slate-800 bg-slate-400 rounded-lg p-4">
      <ChangePassword />
      <UploadPhoto/>
    </div>
    {data && <UserPosts id={data?._id} />}
    
  </>



}
