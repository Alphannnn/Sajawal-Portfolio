import React from 'react'
import Header from './components/Header'
import HeroSection from './components/Hero'
import AboutSection from './components/AboutSection'
import ServicesSection from './components/ServiceSection'
import Contact from './components/Contact'
import Projects from './components/Porjects'

function page() {
  return (
    <>
      <Header/>
      <HeroSection/>
      <AboutSection/>
      <Projects/>
      <ServicesSection/>
      <Contact/>
    </>
  )
}

export default page
