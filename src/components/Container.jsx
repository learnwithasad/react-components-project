import React from 'react'
import Post from './Post'
import data from "../data.js"


const Container = () => {
    console.log(data)
  return (
    <div className="grid grid-cols-1 px-4 py-8 md:px-6 md:grid-cols-2 2xl:grid-cols-3 justify-between gap-10 ">
    {data.map((post, index) => (
        <Post key={index} data={post}></Post>
    ))}
     
    </div>
  )
}

export default Container