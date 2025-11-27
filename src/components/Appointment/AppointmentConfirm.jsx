import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../Auth/Redux/AxiosIntance"; 

export default function AppointmentConfirmation() {
  const { id } = useParams();
  const [appointment, setAppointment] = useState(null);

  useEffect(() => {
    API.get(`/appointments/${id}`).then((res) => setAppointment(res.data.data));
  }, [id]);

  if (!appointment) return <p className="text-center mt-20 text-xl">Loading...</p>;

  return (
    <div className="min-h-screen bg-[#f0f6ff] flex items-center justify-center py-20">
      <div className="bg-white/90 backdrop-blur-xl shadow-xl border border-blue-100 rounded-3xl p-10 max-w-[700px] w-full text-center">

        <h1 className="text-4xl font-semibold text-blue-700 mb-4">
          Appointment Confirmed 🎉
        </h1>

        <p className="text-gray-500 mb-10 text-lg">
          Thank you for booking with us. Your appointment details are below.
        </p>

        <div className="space-y-3 text-left mx-auto max-w-[400px]">
          <p><strong>Appointment ID:</strong> #{appointment.id}</p>
          <p><strong>Patient:</strong> {appointment.patientName}</p>
          <p><strong>Doctor:</strong> {appointment.doctor?.name}</p>
          <p><strong>Department:</strong> {appointment.department?.name}</p>
          <p><strong>Schedule:</strong> {appointment.scheduledAt}</p>
        </div>

        <button className="mt-10 px-8 py-3 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition">
          Download Receipt (PDF)
        </button>

        <Link to="/" className="block mt-6 text-blue-600 underline hover:text-blue-800">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
