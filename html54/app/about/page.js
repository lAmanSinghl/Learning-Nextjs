"use client"
import React from 'react'

const About = () => {
    return (
        <div>
            <div className="container">
                <h1>THis is About page</h1>
                <p>I am Aman</p>
                <style jsx>
                    {`
                .container{
                 background-color:red;
                 color: green;
                }
                `}
                </style>
            </div>
            <div className="container">
                <h1>
                    I do not lie in styled jsx hence its not applied to me
                </h1>
            </div>
        </div>
    )
}

export default About