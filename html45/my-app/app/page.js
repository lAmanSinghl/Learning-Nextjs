"use client"//clint side hogya
//default server side hota hai
import { useState,useEffect, useActionState } from "react";

export default function Home() {
  const [count, setcount] = useState(0)
  return (
    <div>
      I am a component {count}
      <button onClick={()=>setcount(count+1)}>Increment</button>
    </div>
  );
}
