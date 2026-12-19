import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Course from '../components/Course'
import About from '../components/About'
import Results from '../components/Results'
import Contact from '../components/Contact'

const Home = () => {
  return (
    <div>
        <Navbar />
        <Hero   />
        <About  />
        <Course   />
        <Results   />
        <Contact   />
    </div>
  )
}

export default Home