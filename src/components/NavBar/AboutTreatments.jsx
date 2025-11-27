import React, { useState } from 'react'
import Docvid from "../../assets/DOCVID1.png"
import { ArrowRight } from "lucide-react"

const AboutTreatments = () => {
   const [open, setOpen] = useState(false);
  return (
    <>
      <div className="max-w-[1350px] mx-auto px-4 mt-10 lg:mt-24 pb-10">

        <div className="w-full flex flex-col lg:flex-row items-center justify-evenly gap-10 lg:gap-0 pt-10">

          {/* IMAGE */}
          <div className="relative w-full lg:w-1/2 flex items-center justify-center px-0 lg:px-36">
            <img
              src={Docvid}
              alt="docvid"
              className="w-full h-auto object-cover rounded-md"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                onClick={() => setOpen(true)}
                className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl cursor-pointer hover:scale-110 transition"
              >
                <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-blue-600 border-b-[12px] border-b-transparent ml-1"></div>
              </div>
            </div>
          </div>

          {/* CONTENT */}
          <div className="w-full lg:w-1/2 flex flex-col items-start justify-center text-left max-w-[600px]">

            <h1 className="text-[24px] mb-4 font-semibold">
              About Our Treatments
            </h1>

            <p className="text-[#8492a6] mb-4">
              Great doctor if you need your family member to get immediate
              assistance, examination, emergency treatment or a simple consultation.
              Thank you.
            </p>

            <p className="text-[#8492a6] mb-4">
              The most well-known dummy text is the 'Lorem Ipsum', which is said
              to have originated in the 16th century. Lorem Ipsum is composed in a
              pseudo-Latin language that corresponds to proper Latin.
            </p>

            <button className="bg-[#4f46e5] text-white px-6 py-2 mt-4 flex items-center gap-2 rounded-md">
              Read More
              <ArrowRight size={14} />
            </button>
          </div>

        </div>
      </div>

      {/* VIDEO MODAL */}
      {open && (
        <div
          className="fixed inset-0 bg-[#1a2a3af0] z-50 flex items-center justify-center"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative bg-white rounded-xl shadow-2xl w-[90%] max-w-3xl overflow-hidden"
            onClick={(e) => e.stopPropagation()} 
          >
            {/* Close Button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-2 right-2 text-black bg-white rounded-full w-8 h-8 flex items-center justify-center shadow hover:bg-gray-200"
            >
              ✖
            </button>

            {/* YouTube Video */}
            <iframe
              className="w-full aspect-video"
              src="https://www.youtube.com/embed/yba7hPeTSjk"
              title="YouTube video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </>
  )
}

export default AboutTreatments
