import contactusbg from "../../assets/contact-us_img.jpg";
import { Link } from "react-router-dom";
import { ChevronRight, Phone, Mail, MapPin } from "lucide-react";
import DocVid from "../../assets/DOCVID1.png";
import Footer from "../footer/Footer";

const Contact_us = () => {
  return (
    <>
      {/* HERO SECTION */}
      <div className="relative w-full h-[170vh] md:h-[85vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${contactusbg})` }}
        ></div>

        <div className="absolute inset-0 bg-[#3c4858b3]"></div>

        <div className="relative z-10 flex flex-col items-center justify-center text-center text-white h-full mt-10 px-4">
          <h1 className="text-[28px] md:text-[32px] font-semibold mb-3">Contact Us</h1>

          <p className="text-[15px] max-w-[600px] text-[#FFFFFFB3]">
            Great doctor if you need your family member to get effective immediate assistance,
            emergency treatment or a simple consultation.
          </p>

          <div className="inline-flex items-center bg-white rounded-[5px] h-[30px] mt-[20px] px-3 w-full md:w-auto justify-center">
            <ul className="flex items-center space-x-2 text-[#212529] text-[12px]">
              <li className="flex items-center">
                <Link to="/" className="flex items-center font-medium tracking-wider">
                  DOCTRIS
                  <ChevronRight className="ml-1 inline" size={12} />
                </Link>
              </li>

              <li className="text-[#396cf0] font-medium tracking-wide">CONTACT US</li>
            </ul>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 z-0">
    <svg
      viewBox="0 0 1440 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-[40px] md:h-[90px]"
      preserveAspectRatio="none"
    >
      <path
        d="M0,0 Q720,100 1440,0 L1440,100 L0,100 Z"
        fill="rgb(249, 250, 251)"
      />
    </svg>
  </div>
</div>

      {/* 3 BOXES SECTION */}
      <div className="w-full mt-10 px-4">
        <div className="flex flex-col md:flex-row items-start justify-center gap-10 max-w-[1200px] mx-auto">

          {/* BOX 1 */}
          <div className="flex flex-col items-center text-center max-w-[300px] w-full mx-auto">
            <div className="bg-[#396cf00d] h-[60px] w-[60px] rounded-md flex items-center justify-center mb-4">
              <Phone className="stroke-[#396cf0]" size={22} />
            </div>
            <h1 className="text-[18px] font-semibold mb-3">Phone</h1>
            <p className="text-[15px] text-[#8492A6]">
              Great doctor if you need your family member to get effective assistance.
            </p>
            <a className="text-[#396cf0] font-medium text-[15px] mt-4">+152 534-468-854</a>
          </div>

          {/* BOX 2 */}
          <div className="flex flex-col items-center text-center max-w-[300px] w-full mx-auto">
            <div className="bg-[#396cf00d] h-[60px] w-[60px] rounded-md flex items-center justify-center mb-4">
              <Mail className="stroke-[#396cf0]" size={22} />
            </div>
            <h1 className="text-[18px] font-semibold mb-3">Email</h1>
            <p className="text-[15px] text-[#8492A6]">
              Great doctor if you need your family member to get effective assistance.
            </p>
            <a className="text-[#396cf0] font-medium text-[15px] mt-4">contact@example.com</a>
          </div>

          {/* BOX 3 */}
          <div className="flex flex-col items-center text-center max-w-[300px] w-full mx-auto">
            <div className="bg-[#396cf00d] h-[60px] w-[60px] rounded-md flex items-center justify-center mb-4">
              <MapPin className="stroke-[#396cf0]" size={22} />
            </div>
            <h1 className="text-[18px] font-semibold mb-3">Location</h1>
            <p className="text-[15px] text-[#8492A6]">
              C/54 Northwest Freeway, Suite 558, Houston, USA 485
            </p>
            <a className="text-[#396cf0] font-medium text-[15px] mt-4">View on Google Map</a>
          </div>
        </div>
      </div>

      {/* FORM + IMAGE SECTION */}
      <div className="w-full flex flex-col lg:flex-row items-center justify-center py-20 px-4 lg:px-16 gap-10">

        {/* IMAGE */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <img
            src={DocVid}
            alt="doctor"
            className="w-full max-w-[450px] h-auto rounded-md object-cover"
          />
        </div>

        {/* FORM */}
        <div className="w-full lg:w-1/2 bg-white rounded-[5px] shadow-lg p-6 md:p-10">
          <h2 className="text-[22px] font-semibold mb-6">Get in touch!</h2>

          {/* Two inputs row */}
          <div className="flex flex-col md:flex-row gap-5 mb-5">

            <div className="w-full">
              <label className="text-sm font-medium">
                Your Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="First Name :"
                className="w-full mt-1 px-4 py-3 border rounded-lg text-sm"
              />
            </div>

            <div className="w-full">
              <label className="text-sm font-medium">
                Your Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                placeholder="Your email :"
                className="w-full mt-1 px-4 py-3 border rounded-lg text-sm"
              />
            </div>
          </div>

          {/* Subject */}
          <div className="mb-5">
            <label className="text-sm font-medium">Subject</label>
            <input
              type="text"
              placeholder="Your subject :"
              className="w-full mt-1 px-4 py-3 border rounded-lg text-sm"
            />
          </div>

          {/* Message */}
          <div className="mb-6">
            <label className="text-sm font-medium">
              Comments <span className="text-red-500">*</span>
            </label>
            <textarea
              rows="4"
              placeholder="Your Message :"
              className="w-full mt-1 px-4 py-3 border rounded-lg text-sm resize-none"
            ></textarea>
          </div>

          <button className="w-full md:w-[170px] py-3 bg-[#396cf0] text-white text-sm font-medium rounded-lg hover:bg-[#2f57c6] transition">
            Send Message
          </button>
        </div>
      </div>

      {/* MAP */}
      <div className="w-full h-[60vh] overflow-hidden">
        <iframe
          className="w-full h-full"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8354345092713!2d144.95373531584403!3d-37.81627974202153!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf5770b0eaf0d30f0!2sVictoria%20Harbour%2C%20Docklands%20VIC%203008%2C%20Australia!5e0!3m2!1sen!2sus!4v1700000000000" 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      <Footer />
    </>
  );
};

export default Contact_us;
