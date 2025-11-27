import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDoctors } from "./slicedoc/DoctorSlice";
import { Link } from "react-router-dom";

import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";

export default function DoctorCard() {
  const dispatch = useDispatch();
  const { list: doctors, loading } = useSelector((state) => state.doctors);

  useEffect(() => {
    dispatch(fetchDoctors());
  }, [dispatch]);

  return (
    <div className="w-full py-16 bg-white">
      <h1 className="text-2xl font-[600] text-center mb-3">Doctors</h1>
      <p className="text-center text-gray-500 max-w-3xl mx-auto mb-14">
        Great doctor if you need your family member to get effective immediate
        assistance, emergency treatment or a simple consultation.
      </p>

      {loading && <p className="text-center text-gray-500">Loading...</p>}

      <div className="max-w-[1300px] mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8 px-3">
        {doctors.slice(0, 4).map((doctor, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-sm transition pt-0 group"
          >
            <div className="relative overflow-hidden">
              <img
                src={doctor.profileimg}
                alt={doctor.name}
                className="w-full h-auto rounded-[0.375rem]"
              />

              {/* Sliding Social Icons */}
              <div
                className="
                  absolute top-1/2 left-0 -translate-y-1/2 flex flex-col gap-3
                  opacity-0 -translate-x-6
                  group-hover:opacity-100 group-hover:translate-x-3
                  transition-all duration-500
                "
              >
                {[FaFacebookF, FaLinkedinIn, FaInstagram, FaTwitter].map(
                  (Icon, i) => (
                    <div
                      key={i}
                      className="bg-[#eaf1ff] shadow-[0_0_12px_rgba(56,108,240,0.25)] p-3 rounded-full cursor-pointer 
                        text-[#396CF0] transition transform hover:bg-[#396CF0] hover:text-white hover:shadow-[0_0_15px_rgba(56,108,240,0.55)]"
                    >
                      <Icon size={16} />
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="text-center bg-white text-black py-4 rounded-b-lg transition-all duration-300 group-hover:bg-[#396CF0] group-hover:text-white">
              <h3 className="text-lg font-semibold">{doctor.name}</h3>
              <p className="text-sm opacity-80 group-hover:opacity-100">
                {doctor.departmentName}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
       <Link to="/doctorDetail"> <button className="px-6 py-3 bg-[#396CF0] text-white rounded-lg hover:bg-[#305ccc] transition">
          See More
        </button></Link>
      </div>
    </div>
  );
}
