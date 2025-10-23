import React from 'react'
import { AiFillLike } from "react-icons/ai";
import { LuMessageCircle } from "react-icons/lu";
import { IoMdShareAlt } from "react-icons/io";

const PostFooter = () => {
  return (
         <div className='flex items-center justify-around pt-3'>
        <div className='text-[#515151] flex items-center gap-2'><AiFillLike className='text-xl' /> Like</div>

        <div className='text-[#515151] flex items-center gap-2'><LuMessageCircle  className='text-xl' /> Comment</div>

        <div className='text-[#515151] flex items-center gap-2'><IoMdShareAlt  className='text-xl' /> Share</div>
      </div>
  )
}

export default PostFooter