import React from 'react'
import style from './PostDetails.module.css'

import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import Comment from '../Comment/Comment';
export default function PostDetails() {
  let {id} = useParams()
  // console.log();

  function getSinglep() {
    return axios.get(`https://linked-posts.routemisr.com/posts/${id}`, {
      headers: {
        token:localStorage.getItem("userToken")
      }
    })
  }
  
  let { data ,error,isLoading,isError}=useQuery({
    queryKey: ["getsinglePost"],
    queryFn: getSinglep,
    select:(data)=>data?.data?.post
  })
  console.log(data);
  

  return <>
  
    <div key={data?.id} className="w-full md:w-[80%] lg:w-[60%] my-8 rounded-md
   bg-slate-400 p-4 mx-auto">
      <div className='flex justify-between items-center mb-4'>
        <div className='flex items-center gap-4'>
          <img src={data?.user.photo} className='size-[36px]' alt='' />
          <p>{data?.user.name}</p>
        </div>
        <div>
          <p className='text-xs text-slate-400'>{data?.createdAt}</p>
        </div>
      </div>
      {data?.body && <h2 className='mb-4'>{data?.body}</h2>}
      {data?.image && <img src={data?.image} alt={data?.body} className='w-full rounded-md' />}

      {/* <Comment comment={data.comments[0]} /> */}
      {data?.comments.map((comment) => <Comment key={comment.id}  comment={comment} />)}
    </div>

  
  </>
  
}
