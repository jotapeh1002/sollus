"use client";

import Auth from "./login/page";

function Home() {
  return (
    <div className=" w-screen flex ">
      <div>
      </div>
      <div className=" w-full absolute">
        <Auth />
      </div>
    </div>
  )
}

export default Home

