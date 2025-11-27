import React, { useEffect } from "react";
import departmentbg from "../../assets/department_bg.jpg";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDepartments } from "./redux/DepartmentSlice";
import {
  ArrowRight,
  Eye,
  Activity,
  Stethoscope,
  UserRound,
  Pill,
  Microscope,
  Route,
  BrainCircuit,
  WandSparkles,
  Apple,
  HeartHandshake,
} from "lucide-react";
import Footer from "../footer/Footer"




const DepartmentComponent = () => {


  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.departments);

  useEffect(() => {
    dispatch(fetchDepartments());
  }, [dispatch]);



   const departmentIcons = {
    "Eye Care": Eye,
    "Psychotherapy": BrainCircuit,
    "Physical Therapists": HeartHandshake,
    "Primary Care": Stethoscope,
    "Nutritionists": Apple,
    "Dental Care": Pill,
    "Gynecology": UserRound,
    "Orthopedic": Microscope,
    "Cardiology": Activity,
    "Neurology": Route,
    "Dermatologists": WandSparkles,
  };

  return (
    <>
     <div className="relative w-full h-[170vh] md:h-[85vh] overflow-hidden">

  {/* BACKGROUND IMAGE */}
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{ backgroundImage: `url(${departmentbg})` }}
  ></div>

  {/* DARK OVERLAY */}
  <div className="absolute inset-0 bg-[#3c4858b3]"></div>

  {/* CENTER CONTENT */}
  <div className="relative z-10 flex flex-col items-center justify-center text-center text-white h-full mt-10 px-4">
    <h1 className="text-[32px] font-semibold mb-3 
      md:text-[32px] text-[26px] leading-tight">
      Departments
    </h1>

    <p className="
      text-[15px] text-[#FFFFFFB3]
      w-[600px] max-w-full 
      md:px-0 px-2 
      leading-relaxed
    ">
      Great doctor if you need your family member to get effective
      immediate assistance, emergency treatment or a simple consultation.
    </p>

    {/* BREADCRUMB BOX */}
   <div
  className="
    inline-flex items-center 
    bg-white 
    rounded-[5px] 
    h-[32px] 
    mt-[10px]
    p-3
    md:w-auto
    justify-center
  "
>
  <ul
    className="
      flex items-center 
      space-x-2 
      text-[#212529] md:text-[#212529] 
      text-[12px]
      flex-row
    "
  >
    <li className="flex items-center">
      <Link
        to="/"
        className="flex items-center font-medium tracking-wider"
      >
        DOCTRIS
        <ChevronRight className="ml-1 inline text-[#396cf0]" size={12} />
      </Link>
    </li>

    <li className="text-[#396cf0] font-medium tracking-wide">
      DEPARTMENTS
    </li>
  </ul>
</div>

  </div>

  {/* CURVE SVG */}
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


        {/* Cards Grid */}
       <div className="w-full min-h-[800px] grid grid-rows-[auto_1fr] justify-items-center pt-6 px-6 gap-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 w-full max-w-[1100px]">
          {loading && (
            <p className="col-span-full text-center text-gray-500">
              Loading departments...
            </p>
          )}

          {error && (
            <p className="col-span-full text-center text-red-500">
              Error fetching departments: {error}
            </p>
          )}

          {!loading && !error && data.length === 0 && (
            <p className="col-span-full text-center text-gray-500">
              No departments found.
            </p>
          )}

          {!loading &&
            !error &&
            data.map((dept) => {
              const Icon = departmentIcons[dept.name] || Activity; // fallback icon

              return (
                <div
                  key={dept.id}
                  className="flex flex-col gap-3 cursor-pointer transition-all duration-300"
                >
                  {/* Icon Box */}
                  <div className="w-16 h-16 rounded-xl bg-[#396cf00d] flex items-center justify-center">
                    <Icon size={32} className="text-[#396CF0]" />
                  </div>

                  <Link to="/departmentComp">
                    <a
                      href="#"
                      className="font-semibold text-[#212529] hover:text-[#396CF0] text-[18px]"
                    >
                      {dept.name}
                    </a>
                  </Link>

                  {/* Description */}
                  <p className="text-[#8492a6] text-[15px] mt-4 leading-6">
                    {dept.description ||
                      "There is now an abundance of readable dummy texts required purely to fill a space."}
                  </p>

                  {/* Read More */}
                  <Link to="/departmentComp">
                    <button className="text-[#396CF0] text-[14px] font-medium inline-flex items-center gap-1">
                      Read More <ArrowRight size={16} />
                    </button>
                  </Link>
                </div>
              );
            })}
        </div>
       </div>
       <Footer/>
    </>
  );
};

export default DepartmentComponent;
