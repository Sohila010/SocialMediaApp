import React, { useContext, useEffect } from 'react'
import style from './Home.module.css'
import { PostContext } from '../../Context/PostContext'
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import Comment from '../Comment/Comment';
import { Link } from 'react-router-dom';
import CreateCommentModal from '../CreateCommentModal/CreateCommentModal';
import CreatePosts from '../CreatePosts/CreatePosts';

export default function Home() {

  // let { getAllPosts } = useContext(PostContext)
  // const [posts, setposts] = useState([])
  // 
// 
  // async function getPosts() {
    // let res = await getAllPosts();
    // console.log(res);
    // if (res.length) {
      // setposts(res)
    // } 
  // 
    // 
// }
  // useEffect(() => { 
  //  getPosts()
// 
// 
  // },[])
  
  function getAllPosts() {
   return axios.get(`https://linked-posts.routemisr.com/posts?limit=50`, {
      headers: {
        token: localStorage.getItem("userToken")
      }
    })
  }
  
let {data,error ,isError,isLoading}=  useQuery({
    queryKey: ["getPosts"],
  queryFn: getAllPosts,//func call api,
  select: (data) => data?.data?.posts
    
  })
  
  // console.log(data);

  if (isLoading) {
    return <div className="spinner"></div>
  }
  
  if (isError) {
    return <h3>{error.message}</h3>
  }
  return <>
    <CreatePosts/>
    {data.map((post) => (
      
      <div key={post.id}
        className="w-full md:w-[80%] lg:w-[60%] my-8 rounded-md bg-slate-400 p-4 mx-auto">
         <Link to={`/postdetails/${post.id}`} >
      <div className='flex justify-between items-center mb-4'>
        <div className='flex items-center gap-4'>
          <img src={post.user.photo} className='size-[36px]' alt=''/>
          <p>{post.user.name}</p> 
        </div>
        <div>
          <p className='text-xs text-slate-400'>{post.createdAt}</p>
        </div>
      </div>
      {post.body && <h2 className='mb-4'>{post.body}</h2>}
      {post.image && <img src={post.image} alt={post.body} className='w-full rounded-md' /> }

      
        <Comment comment={post.comments[0]} />
        
      </Link>

        <CreateCommentModal postId={ post.id} />
      </div>
    
    
    ))}
    </>
  
}
