import React, { useEffect } from "react";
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
import { Link } from "react-router-dom";

const Department = () => {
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
    <div className="w-full min-h-[800px] flex flex-col items-center pt-6 px-4 sm:px-6 gap-12">
      {/* Header */}
      <div className="flex flex-col items-center text-center gap-2 max-w-[600px]">
        <span className="text-[12px] bg-[#396CF01A] rounded-full text-[#396CF0] tracking-[.5px] py-1 px-2 font-semibold">
          Departments
        </span>

        <h4 className="text-[24px] text-[#212529] font-semibold">
          Our Medical Services
        </h4>

        <p className="text-[14px] font-medium text-[#8492a6]">
          Great doctor if you need your family member to get effective immediate assistance,
          emergency treatment or a simple consultation.
        </p>
      </div>

      {/* Departments Grid */}
      <div
        className="
          grid 
          grid-cols-1 
          sm:grid-cols-2 
          lg:grid-cols-4 
          gap-10 
          mb-16 
          w-full 
          max-w-[1100px]
        "
      >
        {loading && (
          <p className="col-span-full text-center text-gray-500">Loading departments...</p>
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
            const Icon = departmentIcons[dept.name] || Activity;

            return (
              <div
                key={dept.id}
                className="
                  flex 
                  flex-col 
                  gap-3 
                  cursor-pointer 
                  transition-all 
                  duration-300
                  w-full
                "
              >
                {/* Icon Box */}
                <div className="w-16 h-16 rounded-xl bg-[#396cf00d] flex items-center justify-center">
                  <Icon size={32} className="text-[#396CF0]" />
                </div>

                {/* Title */}
                <Link to="/departmentComp">
                  <p className="font-semibold text-[#212529] hover:text-[#396CF0] text-[18px]">
                    {dept.name}
                  </p>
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
  );
};

export default Department;
