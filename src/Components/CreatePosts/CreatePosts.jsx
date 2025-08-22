import React from 'react'
import style from './CreatePosts.module.css'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import toast from 'react-hot-toast'
export default function CreatePosts() {

  let form = useForm({
    defaultValues: {
      body: "",
      image:""
  }
  })
  let { register, handleSubmit } = form
  
 async  function handleCreatePosts(values) {
    let myData = new FormData()
    myData.append("body", values.body)
    myData.append("image", values.image[0])
   try {
     let response = await axios.post(`https://linked-posts.routemisr.com/posts`, myData, {
       headers: {
         token: localStorage.getItem("userToken")
       }
     })
     console.log(response);
     if (response.data.message == "success") {
       toast.success("post added successfully")
     }

   } catch (err) {
     //  console.log(err);
     toast.error(err.response.data.error)
     
  }


  }


  return <>
    <div className='w-full md:w-[80%] lg:w-[60%] rounded-md bg-slate-200 p-4 mx-auto rounded-lg my-12'>
      <form onSubmit={handleSubmit(handleCreatePosts)}>
        <div className='mb-3'>
          <input type="text"{...register("body")}
            className='w-full border-4 bg-slate-400 rounded-lg p-4' placeholder='Post Details'
          />
        </div>
        <div className='mb-3'>
          <label htmlFor="photo"
            className="bg-slate-500 p-3 flex justify-center ">
            <i className="fa-solid fa-image text-5xl "></i>
          </label>
          <input type='file'{...register("image")}
            className='hidden' id='photo' />
        </div>
        <div>
          <button className='bg-blue-600 text-white w-full p-3 rounded-lg cursor-pointer'>Add Posts</button>
        </div>
      </form>
  </div>
  
  
  </>
}
