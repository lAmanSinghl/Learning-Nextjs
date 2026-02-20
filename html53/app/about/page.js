"use client"
import React from 'react'

const About = async () => {
    //catched fetch
    let data=await fetch('https://api.vercel.app/blog')

    //No caching
    // let data=await fetch('https://api.vercel.app/blog', { cache: "no-store" })
    //In this
    //First request → data fetched + cached
    //Next hour → cached data served
    //After 1 hour → stale data served + background refresh
    // let data = await fetch('https://api.vercel.app/blog', { next: { revalidate: 3600 } })


    let posts = await data.json()
    return (
        <ul>
            {posts.map((post) => <li key={post.id}>{post.title}</li>)}
        </ul>
    )
}

export default About
//use this to make all fetch dynmaic-no caching
export const dynamic = 'force-dynamic' 