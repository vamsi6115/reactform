import React from 'react'
import  style from './Navigation.module.css'
const Navigation = () => {
  return (
    <nav className={`${style.navigation} container`}>
        <div className="logo">
            <img src="" alt="contact us" />
        </div>
        <ul>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
        </ul>
    </nav>
  )
}

export default Navigation