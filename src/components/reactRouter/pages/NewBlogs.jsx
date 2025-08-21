import React, { useState } from 'react'
import { newBlogsData } from '../data'
import { Link } from 'react-router-dom';

const NewBlogs = () => {

    const [newBlogs, setNewBlogs] = useState(newBlogsData);
    
    
    const truncateString = (str, num) => {
        if(str.length > num){
            return str.slice(0, num) + "..."
        }else{
            return str;
        }
    }

  return (
    <div>
        <h1>NewBlogs page</h1>
        <section>
            {newBlogs.map((newBlog) =>{
                const { id, title, body } = newBlog;
                return (
                    <article key={id}>
                        <h3>{title}</h3>
                        <p>{truncateString(body, 100)}</p>
                        <Link to={title}>learn more</Link>
                    </article>
                )
            })}
        </section>
    </div>
  )
}

export default NewBlogs