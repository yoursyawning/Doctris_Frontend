import React from 'react'
import Footer from "../footer/Footer.jsx"
import HeroSection from "../Herosection/HeroSection.jsx"
import AboutTreatments from "../NavBar/AboutTreatments";
import NavBar from "../NavBar/NavBar.jsx"
import Department from "../departments/Department.jsx"
import FeedBack from "../feedback/FeedBack.jsx"
import Testimonial from "../testimonial/Testimonials.jsx"
import Blogs from "../blogs/Blogs.jsx"
import TimeTableDoc from "../timetable doctor/TimeTableDoc.jsx"
import DoctorCard from "../timetable doctor/DoctorCard.jsx"

const Home = () => {
  return (
    <div>
        <NavBar />
        <HeroSection />
        <AboutTreatments />
        <Department />
         <TimeTableDoc/>
         <DoctorCard/>
        <FeedBack/>
        <Testimonial/>
        <Blogs/>
        <Footer />
    </div>
  )
}

export default Home