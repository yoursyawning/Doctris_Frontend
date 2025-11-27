import React from "react";
import heroimg from "../../assets/Heroimg.jpg";
import favicon from "../../assets/logo-favicon.png";
import { ArrowRight, HeartPulse, ClipboardPlus, Clock3 } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <>
      {/* HERO SECTION */}
      <div className="relative w-full h-[180vh] md:h-[125vh]">
        
        {/* Hero Image */}
        <img
          src={heroimg}
          alt="hero"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-[#3c4858b3]"></div>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col justify-center h-full px-6 md:pl-55 text-white">
          <img
            src={favicon}
            alt="icon"
            className="w-14 h-14 mb-3 md:w-16 md:h-16"
          />

          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-3">
            Meet The <br /> Best Doctor
          </h1>

          <p className="text-base md:text-lg text-[#FFFFFFB3] max-w-[600px] mb-6">
            Great doctor if you need your family member to get effective
            immediate assistance, emergency treatment or a simple consultation.
          </p>

         <Link to="/appointment"><button className="bg-[#396CF0] hover:bg-[#1f57e6] transition duration-300 text-white font-semibold rounded-md px-5 py-2 text-sm sm:px-6 sm:py-2.5 sm:text-base md:px-7 md:py-3 md:text-base max-w-[250px]">
            Make Appointment
          </button></Link>

          <h4 className="text-xs md:text-sm text-[#FFFFFF80] mt-3">
            T&C apply. Please read Terms and Conditions{" "}
            <ArrowRight className="inline" size={16} />
          </h4>
        </div>
      </div>

      {/* 3 BOXES - OUTSIDE HERO SECTION (perfect overlap) */}
      <div className="w-full flex flex-col md:flex-row items-center justify-center md:gap-0 px-4 md:px-0 
                      -mt-10 md:-mt-28 relative z-20">

        {/* Box 1 */}
        <div className="w-full md:w-[300px] h-[250px] p-7 bg-[#f8f9fa] rounded-l-lg md:rounded-l-md shadow-md">
          <HeartPulse className="text-[#396cf0] w-10 h-10" />
          <h5 className="mt-1 text-[#212529] text-[18px] font-semibold">
            Emergency Cases
          </h5>
          <p className="text-[#8492a6] mt-2 text-[15px]">
            This is required when, for example, the is not yet available.
            Dummy text is also known as 'fill text'.
          </p>
          <a
            href="#"
            className="text-[#396cf0] mt-2 text-[15px] inline-flex items-center"
          >
            Read More <ArrowRight className="ml-1" size={16} />
          </a>
        </div>

        {/* Box 2 */}
        <div className="w-full md:w-[300px] h-[250px] p-7 bg-white shadow-md">
          <ClipboardPlus className="text-[#396cf0] w-10 h-10" />
          <h5 className="mt-1 text-[#212529] text-[18px] font-semibold">
            Doctors Timetable
          </h5>
          <p className="text-[#8492a6] mt-2 text-[15px]">
            This is required when, for example, the is not yet available.
            Dummy text is also known as 'fill text'.
          </p>
          <a
            href="#"
            className="text-[#396cf0] mt-2 text-[15px] inline-flex items-center"
          >
            Read More <ArrowRight className="ml-1" size={16} />
          </a>
        </div>

        {/* Box 3 */}
        <div className="w-full md:w-[300px] h-[250px] p-7 bg-[#f8f9fa] rounded-r-lg md:rounded-r-md shadow-md">
          <Clock3 className="text-[#396cf0] w-10 h-10" />
          <h5 className="mt-1 text-[#212529] text-[18px] font-semibold">
            Opening Hours
          </h5>
          <ul className="mt-2 space-y-1">
            <li className="flex justify-between">
              <p className="text-[#8492a6]">Monday - Friday</p>
              <p className="text-[#396cf0]">8.00 - 20.00</p>
            </li>
            <li className="flex justify-between">
              <p className="text-[#8492a6]">Saturday</p>
              <p className="text-[#396cf0]">8.00 - 18.00</p>
            </li>
            <li className="flex justify-between">
              <p className="text-[#8492a6]">Sunday</p>
              <p className="text-[#396cf0]">8.00 - 14.00</p>
            </li>
          </ul>
          <a
            href="#"
            className="text-[#396cf0] mt-2 text-[15px] inline-flex items-center"
          >
            Read More <ArrowRight className="ml-1" size={16} />
          </a>
        </div>
      </div>
    </>
  );
};

export default HeroSection;
