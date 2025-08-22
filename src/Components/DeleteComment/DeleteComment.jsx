import React, { useState } from 'react'
import style from './DeleteComment.module.css'
import { useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

export default function DeleteComment({ commentid }) {
  let queryClient = useQueryClient()
  // const [isShow, setisShow] = useState(false)
  // function changeToggle() {
    // setisShow(!isShow)
  // }
  // const form = useForm({
    // defaultValues: {
      // content: "",
// 
    // }
  // })
  // let { register, handleSubmit } = form
  async function handleDeleteComment(values) {
    console.log(values);
    axios.delete(`https://linked-posts.routemisr.com/comments/${commentid}`, {
      headers: {
        token:localStorage.getItem("userToken")
      }
    }).then((res) => {
      console.log(res);
      if (res.data.message == "success") {
        toast.success("Comment deleted successfully")
        queryClient.invalidateQueries({ queryKey: ["getUserPosts"]})
        queryClient.invalidateQueries({ queryKey: ["getsinglePost"]})
      }
      
    }).catch((err) => {
      console.log(err);
      toast.error("Can`t delete this comment")
      
    })
  }
  return <>
    <button onClick={handleDeleteComment}
      className="bg-red-700 p-2 rounded-3xl cursor-pointer" type="button">
      <i className="fas fa-trash-alt  text-white"></i>
    </button>
  
  </>
}
