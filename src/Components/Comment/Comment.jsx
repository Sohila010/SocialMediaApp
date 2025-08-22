import React from 'react'
import style from './Comment.module.css'
import UpdateComment from '../UpdateComment/UpdateComment'
import DeleteComment from './../DeleteComment/DeleteComment';

export default function Comment({ comment }) {
  let { commentCreator, content, createdAt,_id }=comment

  return <>
    <div className='w-full my-2 p-2 rounded-md border-slate-900 bg-gray-500 border-2 text-white'>
      <div className='flex justify-between items-center'>
        <div className='flex gap-2 items-center'>
          <img src={commentCreator?.photo} className='size-[36px]' alt='' />
          <p>{ commentCreator?.name}</p>
        </div>
        <span>{ createdAt}</span>
      </div>
      <div className="content px-12 flex justify-between ">
        <div className='flex items-center p-2'> <i className="fa fa-comment mx-1.5"></i>{content}</div>
        <div className='flex gap-2'>
          {/* <button className='bg-yellow-500 p-2 rounded-3xl cursor-pointer'> */}
            <UpdateComment commentid={_id } />
          {/* </button> */}
          {/* <button className='bg-red-700 p-2 rounded-3xl cursor-pointer'> */}
            <DeleteComment commentid={ _id} />
          {/* </button> */}
        </div>
      </div>
  </div>
  
  
  </>



}
