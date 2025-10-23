import React from 'react'
import { BsThreeDots } from "react-icons/bs";

const PostHeader = ({profile, name, date}) => {
  return (
    <div className='flex items-center justify-between'>
        <div className='flex items-center gap-2.5'>
          <img src={profile} alt="" className='w-10 rounded-full border border-[#efefef]' />
          <div className=''>
            <h3 className='font-bold'>{name}</h3>
            <p className='-mt-1 text-[#515151] text-ms'>{date}</p>
          </div>
        </div>
        <BsThreeDots className='text-2xl text-[#515151]' />
      </div>
  )
}

export default PostHeader