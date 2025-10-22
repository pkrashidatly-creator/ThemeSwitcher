import "./Themes.css"
import React, { useEffect, useState } from 'react'

function Theme() {
  const[isLight,setLight]=useState("white")
  const [dark,setDark]=useState("black")
  const toggletheme=()=>{
    setLight(isLight==="white" ? 'black':'white')
    setDark(dark==="black"?'white':'black')
  }
  useEffect(()=>{
document.body.style.background = isLight
document.body.style.color = dark

  },[dark,isLight])
  return (
    <div >
      <h1>Theme Switcher</h1>
      <button onClick={toggletheme} className='theme-btn'>Click me</button>
    </div>
  )
}

export default Theme
