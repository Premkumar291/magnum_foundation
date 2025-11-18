import React from 'react'
import Home from '../components/Home';
import Projects from '../components/Projects';
import AboutUs from '../components/AboutUs'
import Financials from '../components/Financials'
import ContactUs from '../components/ContactUs'
import Testimonials from '../components/Testimonials'

const Header = () => {
  return (
    <div>
        <Home />
        <Projects />
        <AboutUs />
        <Financials />
        <Testimonials />
        <ContactUs />
        
    </div>
  )
}

export default Header