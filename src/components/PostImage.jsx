import React from 'react'

const PostImage = ({image}) => {
  return (
    <div className='w-full border border-[#efefef] bg-[#f8f8f8] mt-5 rounded-md'>
        <img src={image} alt="" className='w-full object-cover rounded-md' />
      </div>
  )
}

export default PostImage