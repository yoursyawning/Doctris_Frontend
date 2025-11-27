import bg from "../../assets/Heroimg.jpg";
import { useState } from "react";

const FeedBack = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative w-full bg-white pt-20 md:pt-60">
      <div className="relative flex justify-center">
        <div className="absolute z-20 -top-22 md:-top-62 w-full max-w-6xl px-4">
          <div className="rounded-[10px] overflow-hidden shadow-2xl aspect-video bg-white">
            <img
              src={bg}
              alt="medical team"
              className="w-full h-full object-cover"
            />

            {/* Play Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                onClick={() => setOpen(true)}
                className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl cursor-pointer hover:scale-110 transition"
              >
                <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-blue-600 border-b-[12px] border-b-transparent ml-1"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- BLUE STATS SECTION --- */}
      {/* Statistics Section */}
      <div className="relative bg-[#396CF0] pt-29 md:pt-110 pb-26">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center text-white items-end">
          {/* Stat 1 */}
          <div className="flex flex-col justify-end">
            <h2 className="text-5xl md:text-[42px] font-medium mb-2">10%</h2>
            <h3 className="text-[18px] font-[600] mb-1">Positive feedback</h3>
            <p className="text-[#FFFFFF80] text-sm">From Doctors</p>
          </div>

          {/* Stat 2 */}
          <div className="flex flex-col justify-end">
            <h2 className="text-5xl md:text-[42px] font-medium mb-2">2+</h2>
            <h3 className="text-[18px] font-[600] mb-1">Experienced Clinics</h3>
            <p className="text-[#FFFFFF80] text-sm">High Qualified</p>
          </div>

          {/* Stat 3 */}
          <div className="flex flex-col justify-end">
            <h2 className="text-5xl md:text-[42px] font-medium mb-2">95+</h2>
            <h3 className="text-[18px] font-[600] mb-1">Questions & Answers</h3>
            <p className="text-[#FFFFFF80] text-sm">Your Questions</p>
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
    </div>
  );
};

export default FeedBack;
