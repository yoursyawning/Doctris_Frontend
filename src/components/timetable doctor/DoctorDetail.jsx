import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDoctors } from "../timetable doctor/slicedoc/DoctorSlice";
import Footer from "../footer/Footer"
import { MapPin, Clock3, BadgeDollarSign } from "lucide-react";

import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaTwitter,
  FaStar,
} from "react-icons/fa";
import { HiHeart } from "react-icons/hi";
import { Link } from "react-router-dom";

export default function DoctorDetail() {
  const dispatch = useDispatch();
  const { list: doctors, loading } = useSelector((state) => state.doctors);

  useEffect(() => {
    dispatch(fetchDoctors());
  }, [dispatch]);

  return (
    <>
    <div className="w-full py-2 bg-white">
      <div className="w-full py-40 bg-[#f8f9fa]">
        <h1 className="text-[28px] font-semibold text-center mb-3">
          Doctors team
        </h1>

        <p className="text-center text-[#8492a6] text-[16px] max-w-[650px] mx-auto mb-8">
          Great doctor if you need your family member to get effective immediate
          assistance, emergency treatment or a simple consultation.
        </p>

        {/* Breadcrumb */}
        <div className="flex justify-center text-black items-center gap-2 text-[12px] mb-14">
         <Link to="/"> <span className="cursor-pointer hover:text-[#396CF0] transition">
            DOCTRIS
          </span></Link>
          <span className=" text-black font-bold">›</span>
          <span className="cursor-pointer text-[#396CF0] transition">
            DOCTORS
          </span>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-[1300px] mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8 px-3 pt-20">
        {doctors?.map((doctor, index) => (
          <div
            key={index}
            className="group bg-white rounded-[8px] border border-[#eff0f0] shadow-[0_0_10px_rgba(0,0,0,0.03)] transition duration-300 p-4">
            {/* IMAGE SECTION */}
            <div className="relative overflow-hidden rounded-xl">
              <img
                src={doctor.profileimg}
                alt={doctor.name}
                className="w-full h-[300px] object-cover group-hover:scale-105 transition duration-500"
              />

              {/* FAVORITE BUTTON */}
              <button className="absolute top-3 right-3 bg-[#F0735A1A] hover:bg-[#f0735a] shadow-md p-2 rounded-full transition">
                <HiHeart className="text-[#ff9aa2] hover:text-white transition" size={20} />
              </button>
            </div>

            {/* DOCTOR INFO */}
            <div className="pt-5">
              <h3 className="text-[18px] font-semibold text-gray-800 transition">
                {doctor.name}
              </h3>
              <p className="text-sm text-gray-500">{doctor.departmentName}</p>

              {/* RATINGS */}
              <div className="flex justify-between items-center mt-3">
                <div className="flex gap-2 text-[#FFB400]">
                  {Array(5)
                    .fill()
                    .map((_, i) => (
                      <FaStar key={i} size={15} />
                    ))}
                </div>
                <p className="text-sm font-medium text-gray-600">5 Star</p>
              </div>

              {/* DETAILS */}
              <div className="mt-4 space-y-1 text-[#8492a6] text-sm">
                <p> <MapPin className="inline text-[#396CF0]" size={15} /> {doctor.address || "PG Shustoke, UK"}</p>
                <p> <Clock3 className="inline text-[#396CF0]" size={15} /> {doctor.timing || "Mon: 2:00 PM – 6:00 PM"}</p>
                <p> <BadgeDollarSign className="inline text-[#396CF0]" size={15} /> {doctor.fee || "$ 75 USD / Visit"}</p>
              </div>

              {/* SOCIAL ICONS */}
              <div className="flex justify-center gap-4 pt-6 pb-2">
                {[FaFacebookF, FaLinkedinIn, FaInstagram, FaTwitter].map(
                  (Icon, i) => (
                    <div
                      key={i}
                      className="bg-[#396cf01a] text-[#396CF0] shadow-sm p-3 rounded-full cursor-pointer border border-[#396cf033]
                      transition hover:bg-[#396CF0] hover:text-white hover:shadow-lg"
                    >
                      <Icon size={15} />
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    <Footer/>
    </>
  );
}
