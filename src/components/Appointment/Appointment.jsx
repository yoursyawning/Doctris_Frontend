// src/pages/Appointment.jsx
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Footer from "../footer/Footer";
import API from "../Auth/Redux/AxiosIntance"; // axios instance with token + patientId interceptor

const AppointmentSchema = Yup.object().shape({
  patientName: Yup.string().required("Patient name is required"),
  departmentId: Yup.number().required("Please choose a department"),
  doctorId: Yup.number().required("Please choose a doctor"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phone: Yup.string()
    .matches(/^[0-9()+\-\s]*$/, "Invalid phone number")
    .min(7, "Phone too short")
    .required("Phone is required"),
  message: Yup.string().required("Message is required"),
});

const pad = (n) => (n < 10 ? `0${n}` : `${n}`);
const toLocalIsoNoTZ = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate()
  )}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(
    date.getSeconds()
  )}`;

const Appointment = () => {
  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const navigate = useNavigate();

  // fetch departments & doctors
  useEffect(() => {
    const load = async () => {
      try {
        const [dept, doc] = await Promise.all([
          API.get("/departments"),
          API.get("/doctors"),
        ]);

        setDepartments(Array.isArray(dept.data) ? dept.data : dept.data?.data ?? []);
        setDoctors(Array.isArray(doc.data) ? doc.data : doc.data?.data ?? []);
      } catch (err) {
        console.error(err);
        if (err?.response?.status === 401) {
          localStorage.removeItem("token");
          navigate("/sign-in");
        }
        setFeedback({
          type: "error",
          message: "Failed to load departments/doctors.",
        });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [navigate]);

  // fetch doctor booked slots
  const fetchBookedSlotsForDoctor = async (doctorId) => {
    try {
      const res = await API.get(`/appointments/doctor/${doctorId}`);
      const arr = Array.isArray(res.data) ? res.data : res.data?.data ?? [];
      return arr
        .map((a) => new Date(a?.scheduledAt))
        .filter((d) => !isNaN(d.getTime()))
        .sort((a, b) => a - b);
    } catch {
      return [];
    }
  };

  const computeNextAvailableSlot = async (doctorId) => {
    const doc = doctors.find((d) => Number(d.id) === Number(doctorId));
    const slotMinutes = Number(doc?.slotDurationMinutes ?? 30);
    const startHour = Number(doc?.workStartHour ?? 10);
    const endHour = Number(doc?.workEndHour ?? 17);

    const booked = await fetchBookedSlotsForDoctor(doctorId);
    const isBooked = (c) => booked.some((b) => b.getTime() === c.getTime());

    let candidate = new Date();
    candidate.setSeconds(0, 0);

    const todayStart = new Date(candidate);
    todayStart.setHours(startHour, 0, 0, 0);

    if (candidate < todayStart) candidate = new Date(todayStart);
    else {
      const minutes = candidate.getMinutes();
      const remainder = minutes % slotMinutes;
      if (remainder !== 0)
        candidate = new Date(candidate.getTime() + (slotMinutes - remainder) * 60000);
      if (candidate.getHours() >= endHour) {
        candidate = new Date(todayStart.getTime() + 86400000);
      }
    }

    for (let d = 0; d < 30; d++) {
      while (candidate.getHours() < endHour) {
        candidate.setSeconds(0, 0);
        if (!isBooked(candidate)) return toLocalIsoNoTZ(candidate);
        candidate = new Date(candidate.getTime() + slotMinutes * 60000);
      }
      candidate = new Date(candidate.getTime() + 86400000);
      candidate.setHours(startHour, 0, 0, 0);
    }

    const fallback = new Date();
    fallback.setDate(fallback.getDate() + 2);
    fallback.setHours(startHour, 0, 0, 0);
    return toLocalIsoNoTZ(fallback);
  };

  const initialValues = {
    patientName: "",
    departmentId: "",
    doctorId: "",
    email: "",
    phone: "",
    message: "",
  };

  const handleSubmit = async (values, { resetForm }) => {
    setSubmitting(true);
    setFeedback(null);

    try {
      const selectedDept = departments.find((x) => x.id === Number(values.departmentId));
      const selectedDoc = doctors.find((x) => x.id === Number(values.doctorId));

      if (!selectedDept || !selectedDoc) {
        setFeedback({
          type: "error",
          message: "Invalid department or doctor.",
        });
        setSubmitting(false);
        return;
      }

      const scheduledAt = await computeNextAvailableSlot(values.doctorId);

      await API.post("/appointments", {
        patientName: values.patientName,
        email: values.email,
        phone: values.phone,
        message: values.message,
        departmentId: selectedDept.id,
        doctorId: selectedDoc.id,
        scheduledAt,
      });

      setFeedback({
        type: "success",
        message: `Appointment booked successfully for ${scheduledAt}`,
      });

      resetForm();
    } catch (err) {
      console.error(err);
      if (err?.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/sign-in");
      }
      setFeedback({
        type: "error",
        message: err?.response?.data?.message || "Booking failed.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* HERO */}
      <div className="w-full py-2 bg-white">
        <div className="relative w-full py-40 bg-[#f8f9fa] overflow-hidden">
          <h1 className="text-[28px] font-semibold text-center mb-3">
            Book an appointment
          </h1>
          <p className="text-center text-[#8492a6] text-[16px] max-w-[650px] mx-auto mb-8">
            Book an appointment with our doctors to get immediate assistance.
          </p>
          <div className="flex justify-center items-center gap-2 text-[12px] mb-14">
            <Link to="/"><span className="cursor-pointer text-black hover:text-[#396CF0]">DOCTRIS</span></Link>
            <span className="font-bold">›</span>
            <span className="text-[#396CF0]">APPOINTMENT</span>
          </div>
        </div>
      </div>

      {/* FORM */}
      <div className="max-w-3xl mx-auto px-4 py-16">
        {loading ? (
          <p className="text-center py-10">Loading data…</p>
        ) : (
          <div className="bg-white shadow-sm border rounded-[6px] p-6">
            {feedback && (
              <div
                className={`mb-4 p-3 rounded ${
                  feedback.type === "success"
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {feedback.message}
              </div>
            )}

            <Formik initialValues={initialValues} validationSchema={AppointmentSchema} onSubmit={handleSubmit}>
              {({ values, setFieldValue }) => (
                <Form>
                  <label className="block mb-4">
                    <span className="block mb-2 text-sm font-medium">Patient Name *</span>
                    <Field name="patientName" placeholder="Patient Name"
                      className="w-full border focus:border-[#396CF0] outline-none rounded-md px-4 py-2 text-sm" />
                    <ErrorMessage name="patientName" component="div" className="text-xs text-red-500" />
                  </label>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label>
                      <span className="block mb-2 text-sm font-medium">Department *</span>
                      <Field as="select" name="departmentId"
                        className="w-full border focus:border-[#396CF0] outline-none rounded-md px-4 py-2 text-sm"
                        onChange={(e) => {
                          setFieldValue("departmentId", e.target.value);
                          setFieldValue("doctorId", "");
                        }}>
                        <option value="">Select Department</option>
                        {departments.map((d) => (
                          <option key={d.id} value={d.id}>{d.name}</option>
                        ))}
                      </Field>
                      <ErrorMessage name="departmentId" component="div" className="text-xs text-red-500" />
                    </label>

                    <label>
                      <span className="block mb-2 text-sm font-medium">Doctor *</span>
                      <Field as="select" name="doctorId"
                        className="w-full border focus:border-[#396CF0] outline-none rounded-md px-4 py-2 text-sm">
                        <option value="">Select Doctor</option>
                        {doctors
                          .filter((doc) => !values.departmentId || doc.departmentId === Number(values.departmentId))
                          .map((doc) => (
                            <option key={doc.id} value={doc.id}>{doc.name}</option>
                          ))}
                      </Field>
                      <ErrorMessage name="doctorId" component="div" className="text-xs text-red-500" />
                    </label>

                    <label>
                      <span className="block mb-2 text-sm font-medium">Email *</span>
                      <Field name="email" placeholder="Your email"
                        className="w-full border focus:border-[#396CF0] outline-none rounded-md px-4 py-2 text-sm" />
                      <ErrorMessage name="email" component="div" className="text-xs text-red-500" />
                    </label>

                    <label>
                      <span className="block mb-2 text-sm font-medium">Phone *</span>
                      <Field name="phone" placeholder="Your phone"
                        className="w-full border focus:border-[#396CF0] outline-none rounded-md px-4 py-2 text-sm" />
                      <ErrorMessage name="phone" component="div" className="text-xs text-red-500" />
                    </label>
                  </div>

                  <div className="mt-4">
                    <label>
                      <span className="block mb-1 text-sm font-medium">Comments *</span>
                      <Field as="textarea" name="message" rows="6" placeholder="Your Message"
                        className="w-full border focus:border-[#396CF0] outline-none rounded-md px-4 py-2 text-sm" />
                      <ErrorMessage name="message" component="div" className="text-xs text-red-500" />
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className={`w-full mt-6 py-2 rounded-md text-white font-medium ${
                      submitting ? "bg-blue-300" : "bg-[#396cf0] hover:bg-blue-700"
                    }`}
                  >
                    {submitting ? "Booking..." : "Book An Appointment"}
                  </button>
                </Form>
              )}
            </Formik>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
};

export default Appointment;
