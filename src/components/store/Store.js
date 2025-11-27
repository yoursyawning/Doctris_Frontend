import { configureStore } from "@reduxjs/toolkit";
import signupReducer from "../Auth/Redux/slice/RegisterSlice";
import authReducer from "../Auth/Redux/slice/LoginSlice";
import departmentReducer from "../departments/redux/DepartmentSlice";
import doctorsReducer from "../timetable doctor/slicedoc/DoctorSlice";
export const store = configureStore({
  reducer: {
    signup: signupReducer,
    auth: authReducer,
    departments: departmentReducer,
    doctors: doctorsReducer,
  },
});

export default store;
