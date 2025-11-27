import React, { useState, useEffect } from "react";
import signupbg from "../../assets/signupbg.png";
import logo from "../../assets/logo-dark.png";
import { House } from "lucide-react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerUser, resetSignupState } from "../Auth/Redux/slice/RegisterSlice";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  });

  const [errors, setErrors] = useState({});

  const dispatch = useDispatch();
  const { loading, success, error } = useSelector((state) => state.signup);

  const validate = () => {
    let newErrors = {};

    if (!form.name.trim()) newErrors.name = "Full name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email))
      newErrors.email = "Invalid email format";

    if (!form.password.trim()) newErrors.password = "Password is required";
    else if (form.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^[0-9]{10}$/.test(form.phone))
      newErrors.phone = "Phone must be 10 digits";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    dispatch(registerUser(form));
  };

  useEffect(() => {
    if (success) {
      alert("Signup successful!");
      dispatch(resetSignupState());
      setForm({ name: "", email: "", password: "", phone: "" });
    }
  }, [success, dispatch]);

  useEffect(() => {
    if (error) {
      alert(error);
    }
  }, [error]);

  return (
    <div className="relative w-full min-h-screen bg-[#F8F9FA]">
      {/* Background Image */}
      <img
        className="w-full h-full object-cover absolute top-0 left-0 -z-10"
        src={signupbg}
        alt="background"
      />

      <div className="relative z-10 w-full min-h-screen flex flex-col items-center pt-16 px-4">
        
        {/* Logo */}
        <img
          className="w-[120px] h-[120px] object-contain mb-4"
          src={logo}
          alt="logo"
        />

        {/* Form Card */}
        <div className="
          bg-white p-6 rounded-lg shadow-lg
          w-full max-w-[450px]
        ">
          <h2 className="text-2xl font-bold mb-6 text-center">Sign Up</h2>

          {Object.keys(errors).length > 0 && (
            <div className="bg-red-100 border border-red-400 text-red-700 p-2 rounded mb-3 text-sm">
              {Object.values(errors).map((err, index) => (
                <p key={index}>• {err}</p>
              ))}
            </div>
          )}

          <form className="space-y-4">
            {/* Name */}
            <div>
              <label className="text-[15px] font-medium">Full Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Full Name"
                className="w-full mt-1 p-2 border border-gray-300 rounded"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-[15px] font-medium">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Email"
                className="w-full mt-1 p-2 border border-gray-300 rounded"
              />
            </div>

            {/* Password */}
            <div>
              <label className="text-[15px] font-medium">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Password"
                  className="w-full mt-1 p-2 border border-gray-300 rounded"
                />
                <span
                  className="absolute right-3 top-3 cursor-pointer"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "🙈" : "👁️"}
                </span>
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="text-[15px] font-medium">Phone</label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="Phone"
                className="w-full mt-1 p-2 border border-gray-300 rounded"
              />
            </div>

            {/* Submit Button */}
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-[#396cf0] text-white p-2 rounded-md text-lg font-medium hover:bg-blue-700 transition"
            >
              {loading ? "Registering..." : "Register"}
            </button>

            <p className="text-[.9em] text-sm mt-2 text-center">
              Already have an account?{" "}
              <Link to="/sign-in">
                <span className="text-[15px] font-bold cursor-pointer">
                  Sign in
                </span>
              </Link>
            </p>
          </form>
        </div>
      </div>

      {/* Home Button */}
      <Link to="/">
        <button className="absolute bottom-4 right-4 w-[40px] h-[40px] bg-[#396cf0] text-white rounded-md">
          <House />
        </button>
      </Link>
    </div>
  );
};

export default SignUp;
