import React from 'react'
import Script from 'next/script'
const page = () => {
  return (
    <div>
      <Script>
        {
         `alert("Welcome to About page")`
        }
      </Script>
      This is About-Page</div>
  )
}

export default page
export const metadata = {
  title: "About-Facebook - Connect with the world",
  description: "This is About-facebook and we can connect you with the world using facebook",
};