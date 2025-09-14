import React from 'react'
import  style from './ContactHeader.module.css'
const ContactHeader = () => {
  return (
    <div className={`${style.contactsection} container`}>
        <h1>CONTACT US</h1>
        <p> let's connect:we're here to help, and we'd love to here from ypu!</p>
    </div>
  )
}

export default ContactHeader