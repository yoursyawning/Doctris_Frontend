import React, { useState } from "react";
import { House } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import signinbg from "../../assets/signupbg.png";
import logo from "../../assets/logo-dark.png";

const ForgetPassword = () => {
  const [phone, setPhone] = useState("");
  const [oldpassword, setOldPassword] = useState("");
  const [newpassword, setNewPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.put(
        `http://localhost:8080/api/users/${phone}`,
        { phone, oldpassword, newpassword }
      );

      alert("Password changed successfully!");
      navigate("/sign-in");
    } catch (err) {
      setError(err.response?.data || "Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="relative w-full min-h-screen bg-[#F8F9FA]">

      <img
        className="w-full h-full object-cover absolute top-0 left-0 -z-10"
        src={signinbg}
        alt="background"
      />

      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center pt-18">
        
        <img
          className="w-[130px] h-[130px] object-contain"
          src={logo}
          alt="logo"
        />

        <div className="bg-white p-10 rounded-lg w-[450px] shadow-[0_6px_24px_0_rgba(0,0,0,0.05),0_0_0_1px_rgba(0,0,0,0.08)]">
          <h2 className="text-2xl font-bold mb-6 text-center">Reset Password</h2>

          <form className="space-y-6" onSubmit={handleSubmit}>

            <div>
              <label className="text-sm font-medium">Your Phone</label>
              <input
                type="text"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full mt-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Old Password</label>
              <input
                type="password"
                placeholder="Old Password"
                value={oldpassword}
                onChange={(e) => setOldPassword(e.target.value)}
                className="w-full mt-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium">New Password</label>
              <input
                type="password"
                placeholder="New Password"
                value={newpassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full mt-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {error && <p className="text-red-500 text-sm text-center">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#396cf0] text-white p-2 rounded-md text-lg font-medium hover:bg-blue-700 transition"
            >
              {loading ? "Updating..." : "Update Password"}
            </button>

            <p className="text-[.9em] text-center text-sm mt-2">
              Remembered password?{" "}
              <Link to="/sign-in">
                <span className="text-[15px] font-bold cursor-pointer">
                  Sign in
                </span>
              </Link>
            </p>
          </form>
        </div>
      </div>

      <Link to="/">
        <button
          type="button"
          className="absolute bottom-4 right-4 w-[40px] h-[40px] bg-[#396cf0] text-white p-2 rounded-md text-lg font-medium hover:bg-blue-700 transition z-20"
        >
          <House />
        </button>
      </Link>
    </div>
  );
};

export default ForgetPassword;
