import React from 'react'
import styles from './ContactForm.module.css'
import Button from '../Button/Button'
import { MdOutlineMessage } from "react-icons/md";
import { IoMdCall } from "react-icons/io";
import { CiMail } from "react-icons/ci";
const ContactForm = () => {
     const onsubmit=(e)=>{
         e.preventDefault();
         console.log(e.target[2].value);
     }


     const oncall=()=>{
     console.log("call me");
 };
  return (
    <div className={`${styles.container} container`}>
        <div className={`${styles.fromholder}`}>
        <div className={`${styles.contactform}`}>
            <div className={`${styles.topbtn}`}>
            <Button text="VIA SUPPORT CHAT" icon={<MdOutlineMessage fontSize="25px"/>}/>
            <Button onClick={oncall}  text="VIa call" icon={<IoMdCall fontSize="25px"/>}/>
            
            </div>
            
        </div>
        <Button isoutline={true} text="VIA EMAIL" icon={<ciMail fontSize="25px"/>}/>
        <form >
          <div className={`${styles.formgroup}`}>
              <label htmlFor="name" >Name</label>
            <input type="text" name='name' />
            
          </div>
            <div className={`${styles.formgroup}`}>
            <label htmlFor="email" >EMAIL</label>
            <input type="email" name='email' />
            </div>
              
            <div className={`${styles.formgroup}`}>
            <label htmlFor="message" >text</label>
            <textarea name="message" rows={5}></textarea>
            </div>
            <div style={{display:"flex",justifyContent:"flex-end", width:"150px",}}>
            <Button onClick={onsubmit} isoutline={false} text="Submit" />
            </div>

             
        </form>
        </div>
        <div className={`${styles.image}`}>
            <div className="imgsection">
                <img src="../../../public/service.svg" alt="service" />
            </div>
        </div>
        </div>
  )
}

export default ContactForm