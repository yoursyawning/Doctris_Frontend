import React, { useState } from 'react'
import { House } from "lucide-react";
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../Auth/Redux/slice/LoginSlice";

import signinbg from "../../assets/signupbg.png";
import logo from "../../assets/logo-dark.png";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector((state) => state.auth);

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(loginUser({ email, password }))
      .unwrap()
      .then(() => {
        navigate("/"); 
      })
      .catch(() => {});
  };

  return (
    <div className="relative w-full min-h-screen bg-[#F8F9FA] flex items-center justify-center p-4">

      {/* Background Image */}
      <img
        className="absolute inset-0 w-full h-full object-cover -z-10"
        src={signinbg}
        alt="background"
      />

      {/* Wrapper */}
      <div className="relative z-10 w-full max-w-[450px] flex flex-col items-center">

        {/* Logo */}
        <img
          className="w-[110px] h-[110px] object-contain mb-6 md:w-[130px] md:h-[130px]"
          src={logo}
          alt="logo"
        />

        {/* Card */}
        <div className="bg-white w-full p-6 md:p-10 rounded-lg shadow-[0_6px_24px_0_rgba(0,0,0,0.05)]">

          <h2 className="text-xl md:text-2xl font-bold mb-6 text-center">Sign In</h2>

          <form className="space-y-6" onSubmit={handleSubmit}>

            {/* Email */}
            <div className="flex flex-col w-full">
              <label className="text-sm font-medium">Your Email</label>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full mt-1 p-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col w-full">
              <label className="text-sm font-medium">Password</label>

              <div className="relative flex items-center">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full mt-1 p-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                />

                {/* Toggle Password */}
                <span
                  className="absolute right-3 top-4 cursor-pointer text-lg"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "🙈" : "👁️"}
                </span>
              </div>

              {/* Forgot Password */}
              <Link to="/forget-password">
                <span className="text-[14px] font-bold mt-2 inline-block text-right w-full">
                  Forgot Password?
                </span>
              </Link>
            </div>

            {/* Error */}
            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#396cf0] text-white p-3 rounded-md text-lg font-medium hover:bg-blue-700 transition"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>

            {/* Signup Redirect */}
            <p className="text-[.9em] text-center text-sm mt-2">
              Don't have an account?{" "}
              <Link to="/signup">
                <span className="text-[15px] font-bold cursor-pointer">
                  Sign up
                </span>
              </Link>
            </p>

          </form>
        </div>
      </div>

      {/* Home Button */}
      <Link to="/">
        <button
          type="button"
          className="absolute bottom-4 right-4 w-[40px] h-[40px] bg-[#396cf0] text-white p-2 rounded-md hover:bg-blue-700 transition z-20 flex items-center justify-center"
        >
          <House size={20} />
        </button>
      </Link>
    </div>
  );
};

export default SignIn;
