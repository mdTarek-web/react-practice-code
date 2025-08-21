import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { newBlogsData } from '../data';

const Blog = () => {
    const {title} = useParams();
    const [bodyData, setBodyData] = useState("");

    useEffect(() => {
       const blogData = newBlogsData.filter((blog) => blog.title == title);
       setBodyData(blogData[0].body);
    }, [])
  return (
    <div>
        <h1>{title}</h1>
        <p>{bodyData.slice(0, 500)}</p>
        <p>{bodyData.slice(501, 5800)}</p>
    </div>
  )
}

export default Blog