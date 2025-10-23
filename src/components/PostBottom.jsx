import React from 'react'
import { AiFillLike } from "react-icons/ai";

const PostBottom = ({like, comment, share}) => {
  return (
          <div className='flex items-center justify-between border border-[#efefef] mt-3'>
            <div className='flex items-center gap-1'>
              <div className='bg-[#3462fa] flex items-center justify-center w-5 h-5 rounded-full'>
                <AiFillLike className='text-[#ffffff] text-[12px]'  />
              </div>
              <p className='text-[#515151]'>{like}</p>
            </div>
    
            <div className='flex items-center gap-2'>
              <p className='text-[#515151]'>{comment} Comments</p>
              <p className='text-[#515151]'>{share} Share</p>
            </div>
          </div>
  )
}

export default PostBottom