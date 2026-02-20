import React from 'react'
import Script from 'next/script'
const page= () => {
  return (
    <div>
    <Script>
        {
          `alert("Welcome to Contact page")`
        }
      </Script>
    This is Contact-Page</div>
  )
}

export default page

export const metadata = {
  title: "Contact-Facebook - Connect with the world",
  description: "This is facebook and we can connect you with the world using facebook",
};