import React from 'react'
import style from './UserPosts.module.css'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { Link } from 'react-router-dom'
import Comment from '../Comment/Comment'
import CreateCommentModal from '../CreateCommentModal/CreateCommentModal'
import UpdatePost from '../UpdatePost/UpdatePost'
import toast from 'react-hot-toast'

export default function UserPosts({ id }) {
let queryClient=useQueryClient()


  function userPosts() {
    return axios.get(`https://linked-posts.routemisr.com/users/${id}/posts?limit=2`, {
      headers: {
        token: localStorage.getItem("userToken")
      }
    })
  }

  let { data, isError, error, isLoading } = useQuery({
    queryKey: ['getUserPosts'],
    queryFn: userPosts,
    // select:(data)=>data?.data?.posts
  })
  console.log(data);

  //method of delete post
  function deletePost(postid) {
    console.log(postid);
    axios.delete(`https://linked-posts.routemisr.com/posts/${postid}`, {
      headers: {
      token:localStorage.getItem("userToken")
      }
    }).then((res) => {
      console.log(res);
      if (res.data.message == "success") {
        toast.success("Post deleted successfully")
        queryClient.invalidateQueries({ queryKey: ["getUserPosts"]})
      }
      
    }).catch((err) => {
      console.log(err);
      toast.error(err.response.data.error)
      
    })
    
  }



  return <>
    {data?.data?.posts.map((post) => (

      <div key={post.id}
        className="w-full md:w-[80%] lg:w-[60%] my-8 rounded-md bg-slate-400 p-4 mx-auto">
        <Link to={`/postdetails/${post?.id}`} >
          <div className='flex justify-between items-center mb-4'>
            <div className='flex items-center gap-4'>
              <img src={post?.user.photo} className='size-[36px]' alt='' />
              <p>{post?.user.name}</p>
            </div>
            <div>
              <p className='text-xs text-slate-400'>{post?.createdAt}</p>
            </div>
          </div>
          {post?.body && <h2 className='mb-4'>{post?.body}</h2>}
          {post?.image && <img src={post?.image} alt={post?.body} className='w-full rounded-md' />}

          {/* //the erroor here as it try to map on comments on posts that doesn`t have comments bec it is just created */}


        </Link>
          {post.comments.length > 0 && <Comment comment={post?.comments[0]} />}

        <div className='w-full p-1.5'>
          {data?.data?.posts && <CreateCommentModal postId={post?.id} />}
         
          <UpdatePost id={post?.id}  />
          <button onClick={() => deletePost(post.id)} className='w-full my-2 p-2 text-white cursor-pointer bg-red-700 rounded-2xl '>
            <i class="fa fa-trash"></i>Delete</button>
        </div>

      </div>


    ))}


  </>




}
