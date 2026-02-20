"use client"

import React from 'react'
import { useParams,useRouter } from 'next/navigation'

const blogs = () => {
    const params=useParams()
    const router=useRouter()
  return (<>
    <div>blogs of {params.slug}</div>
    <button className='border-white border' type='button' onClick={()=>{
        router.push("/dashboard")
    }}>Dashboard</button>
  </>
  )
}

export default blogs