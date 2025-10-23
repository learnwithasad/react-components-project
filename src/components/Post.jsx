import React from 'react'
import PostHeader from './PostHeader';
import PostCaption from './PostCaption';
import PostImage from './PostImage';
import PostBottom from './PostBottom';
import PostFooter from './PostFooter';

const Post = ({data}) => {
  return (
    <div className='border border-[#efefef] p-4 shadow-xl shadow-[#dadada] rounded-md'>

      {/* post header */}
    <PostHeader profile={data.profile_image} name={data.profile_name} date={data.date}/>

      {/* Post Caption */}
  <PostCaption caption={data.caption} />

      {/* Post Image */}
 <PostImage image={data.image_post}/>

      {/* post bottom */}
<PostBottom like={data.like_number} comment={data.comment_number} share={data.share_number} />

      {/* Post Footer */}
<PostFooter />

    </div>
  )
}

export default Post