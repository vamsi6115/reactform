import React from 'react'
import Navigation from './Components/Navigation/Navigation.jsx'
import ContactHeader from './Components/ContactHeader/ContactHeader.jsx'
import ContactForm from './Components/ContactForm/ContactForm.jsx'


export const App = () => {
  return (
    <div>
      <Navigation />
      <main className='main'>
        <ContactHeader />
      <ContactForm />
      </main>
    </div>
  )
}

export default App
