  "use server"
  import fs from "fs/promises"
  export const submitAction=async(e)=>{
    "use server"
    console.log(e.get("name"),e.get("add"))
    let a=await fs.writeFile("aman.txt",`Hey I am ${e.get("name")},I live in ${e.get("add")}`)
    console.log(a)
  }