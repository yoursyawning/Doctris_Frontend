import { Routes, Route, useLocation } from "react-router-dom"
import Home from "./components/Home/Home.jsx"
import BackToTop from "./components/BackToTop"
import SignUp from "./components/Auth/SignUp"
import Contact_us from "./components/contact-us/Contact_us"
import NavBar from "./components/NavBar/NavBar.jsx"
import SignIn from "./components/Auth/SignIn"
import ForgetPass from "./components/Auth/ForgetPass"
import DepartmentComponent from "./components/departments/DepartmentComponent"
import ScrollToTop from "./components/ScrollToTop"
import DoctorDetail from "./components/timetable doctor/DoctorDetail"
import Appointment from "./components/Appointment/Appointment.jsx"
import AppointmentConfirm from "./components/Appointment/AppointmentConfirm"

function App() {
  const location = useLocation();

  // Pages where navbar should not appear
  const hideNavbarRoutes = ["/signup", "/sign-in", "/forget-password"];

  const hideNavbar = hideNavbarRoutes.includes(location.pathname);

  return (
    <>
      {!hideNavbar && <NavBar />}

      <Routes>
        <Route path="/signup" element={<SignUp />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/" element={<Home />} />
        <Route path="/contact-us" element={<Contact_us />} />
          <Route path="/forget-password" element={<ForgetPass />} />
          <Route path="/departmentComp" element={<DepartmentComponent />} />
          <Route path="/doctorDetail" element={<DoctorDetail />} />
          <Route path="/appointment" element={<Appointment />} />
          <Route path="/appointment-confirmation/:id" element={<AppointmentConfirm />} />
      </Routes>

      <BackToTop />
      <ScrollToTop />
    </>
  )
}

export default App
