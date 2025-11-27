import React from "react";
import image6 from "../../assets/footer_images/image-1.png";
import image5 from "../../assets/footer_images/image-2.png";
import image4 from "../../assets/footer_images/image-3.png";
import image3 from "../../assets/footer_images/image-4.png";
import image2 from "../../assets/footer_images/image-5.png";
import image1 from "../../assets/footer_images/image-6.png";
import social1 from "../../assets/footer_images/image-7.svg";
import social2 from "../../assets/footer_images/image-8.svg";
import social3 from "../../assets/footer_images/image-9.svg";
import social4 from "../../assets/footer_images/image-10.svg";
import logoimg from "../../assets/logoDoctris.png"
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <>
      <div className="w-full py-16 bg-[#202942]">

        {/* container */}
        <div className="container max-w-[1300px] mx-auto px-6">

          {/* GRID – unchanged for desktop, stacked for mobile */}
          <div className="
            grid 
            grid-cols-1 
            sm:grid-cols-2 
            lg:grid-cols-12 
            gap-y-10 gap-x-8
          ">

            {/* BRAND SECTION */}
            <div className="
              col-span-1 
              sm:col-span-2 
              lg:col-span-4 
              max-w-[520px]
              max-sm:text-center
            ">
              <img src={logoimg} alt="logo" className="max-sm:mx-auto" />
              <p className="mt-4 text-[15px] leading-7 text-[#ADB5BD] max-sm:text-center">
                Great doctor if you need your family member to get effective immediate assistance.
              </p>
            </div>

            {/* COMPANY SECTION */}
            <div className="col-span-1 lg:col-span-2 max-sm:text-center">
              <h5 className="text-[18px] font-semibold text-white">Company</h5>

              <ul className="mt-4 space-y-2 max-sm:flex max-sm:flex-col max-sm:items-center">
                <li><a className="text-[15px] text-[#ADB5BD] hover:text-white transition"><ChevronRight className="inline" size={15}/> About us</a></li>
                <li><a className="text-[15px] text-[#ADB5BD] hover:text-white transition"><ChevronRight className="inline" size={15}/> Services</a></li>
                <li><a className="text-[15px] text-[#ADB5BD] hover:text-white transition"><ChevronRight className="inline" size={15}/> Team</a></li>
                <li><a className="text-[15px] text-[#ADB5BD] hover:text-white transition"><ChevronRight className="inline" size={15}/> Project</a></li>
                <li><a className="text-[15px] text-[#ADB5BD] hover:text-white transition"><ChevronRight className="inline" size={15}/> Blog</a></li>
                <Link to="/sign-in"><li><a className="text-[15px] text-[#ADB5BD] hover:text-white transition"><ChevronRight className="inline" size={15}/> Login</a></li></Link>
              </ul>
            </div>

            {/* DEPARTMENTS SECTION */}
            <div className="col-span-1 lg:col-span-2 max-sm:text-center">
              <h5 className="text-[18px] font-semibold text-white">Departments</h5>

              <ul className="mt-4 space-y-2 max-sm:flex max-sm:flex-col max-sm:items-center ">
                <li><a className="text-[15px] text-[#ADB5BD] hover:text-white transition"><ChevronRight className="inline" size={15}/> Eye Care</a></li>
                <li><a className="text-[15px] text-[#ADB5BD] hover:text-white transition"><ChevronRight className="inline" size={15}/> Psychotherapy</a></li>
                <li><a className="text-[15px] text-[#ADB5BD] hover:text-white transition"><ChevronRight className="inline" size={15}/> Dental Care</a></li>
                <li><a className="text-[15px] text-[#ADB5BD] hover:text-white transition"><ChevronRight className="inline" size={15}/> Orthopedic</a></li>
                <li><a className="text-[15px] text-[#ADB5BD] hover:text-white transition"><ChevronRight className="inline" size={15}/> Cardiology</a></li>
                <li><a className="text-[15px] text-[#ADB5BD] hover:text-white transition"><ChevronRight className="inline" size={15}/> Gynecology</a></li>
                <li><a className="text-[15px] text-[#ADB5BD] hover:text-white transition"><ChevronRight className="inline" size={15}/> Neurology</a></li>
              </ul>
            </div>

            {/* CONTACT SECTION */}
            <div className="
              col-span-1 
              sm:col-span-2 
              lg:col-span-2
              max-sm:text-center
            ">
              <h5 className="text-[18px] font-semibold text-white">Contact us</h5>

              <ul className="mt-4 space-y-3 max-sm:flex max-sm:flex-col max-sm:items-center">

                <li className="flex items-start gap-3 text-[#ADB5BD] max-sm:flex-col max-sm:text-center">
                  <span className="mt-0.5" aria-hidden>
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 fill-current" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5L4 8V6l8 5 8-5v2Z"/></svg>
                  </span>
                  <a className="text-[15px] hover:text-white">contact@example.com</a>
                </li>

                <li className="flex items-start gap-3 text-[#ADB5BD] max-sm:flex-col max-sm:text-center">
                  <span className="mt-0.5" aria-hidden>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 fill-current" viewBox="0 0 24 24"><path d="M6.6 10.79a15.05 15.05 0 0 0 6.61 6.61l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C11.3 21 3 12.7 3 2a1 1 0 0 1 1-1h3.47a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.24 1.02l-2.2 2.2Z"/></svg>
                  </span>
                  <a className="text-[15px] hover:text-white">+152 534-468-854</a>
                </li>

                <li className="flex items-start gap-3 text-[#ADB5BD] max-sm:flex-col max-sm:text-center">
                  <span className="mt-0.5" aria-hidden>
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 fill-current" viewBox="0 0 24 24"><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8Zm0 10a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z"/></svg>
                  </span>
                  <a className="text-[15px] hover:text-white">View on Google map</a>
                </li>

              </ul>

              {/* SOCIAL ICONS */}
              <div className="flex items-center gap-3 mt-4 max-sm:justify-center">
                <a className="inline-flex h-9 w-9 items-center justify-center bg-[#27324d] rounded-full">
                  <img src={social1} className="h-4 w-4"/>
                </a>
                <a className="inline-flex h-9 w-9 items-center justify-center bg-[#27324d] rounded-full">
                  <img src={social2} className="h-4 w-4"/>
                </a>
                <a className="inline-flex h-9 w-9 items-center justify-center bg-[#27324d] rounded-full">
                  <img src={social3} className="h-4 w-4"/>
                </a>
                <a className="inline-flex h-9 w-9 items-center justify-center bg-[#27324d] rounded-full">
                  <img src={social4} className="h-4 w-4"/>
                </a>
              </div>

            </div>
          </div>

          {/* COPYRIGHT SECTION */}
          <div className="
            border-t border-[#2c3757] mt-8 pt-6 
            flex flex-wrap items-center justify-between 
            text-[#ADB5BD] text-[14px]
            max-sm:flex-col max-sm:text-center max-sm:gap-4
          ">
            <p>2025 © Doctris. Design with ❤️ by Shreethemes.</p>

            <div className="
              flex items-center gap-6 
              max-sm:flex-col max-sm:gap-2
            ">
              <a className="hover:text-white">Terms</a>
              <a className="hover:text-white">Privacy</a>
              <a className="hover:text-white">About</a>
              <Link to="/contact-us"><a className="hover:text-white">Contact</a></Link>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Footer;
