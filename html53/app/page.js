"use client"

import { usePathname,useSearchParams } from "next/navigation";

export default function Home() {
  const searchparams=useSearchParams()
  const pathname=usePathname()
  return (
   <>
    This is {pathname} Home page and blog is {searchparams.get("blog")} and utm source is {searchparams.get("utm_source")}
   </>
  );
}
