import React, { useState, useEffect } from "react";

const Testimonials = () => {
  const reviews = [
    {
      quote:
        "Exceptional service! The staff made me feel comfortable from the moment I walked in. Highly professional and caring.",
      name: "Aarav Mehta",
      role: "Software Engineer",
      rating: 5,
      img: "https://randomuser.me/api/portraits/men/11.jpg",
    },
    {
      quote:
        "Very detailed and patient explanation. I finally understand my condition clearly. Truly grateful for the guidance.",
      name: "Isabella Martinez",
      role: "Teacher",
      rating: 5,
      img: "https://randomuser.me/api/portraits/women/12.jpg",
    },
    {
      quote:
        "Great experience overall. The clinic was clean, modern, and the staff were extremely polite. Would definitely recommend!",
      name: "Harshit Verma",
      role: "Business Owner",
      rating: 4,
      img: "https://randomuser.me/api/portraits/men/29.jpg",
    },
    {
      quote:
        "The doctor was very gentle and reassuring. I appreciated how thoroughly they answered all my questions.",
      name: "Emily Clark",
      role: "Marketing Specialist",
      rating: 5,
      img: "https://randomuser.me/api/portraits/women/18.jpg",
    },
    {
      quote:
        "Fast, efficient, and friendly. I was in and out without any hassle. The service exceeded my expectations.",
      name: "Vikram Singh",
      role: "Accountant",
      rating: 4,
      img: "https://randomuser.me/api/portraits/men/41.jpg",
    },
    {
      quote:
        "Honestly the best consultation I’ve ever had. The doctor genuinely cared about helping me get better.",
      name: "Mia Johnson",
      role: "Artist",
      rating: 5,
      img: "https://randomuser.me/api/portraits/women/39.jpg",
    },
    {
      quote:
        "Everything from the reception to the final treatment was handled perfectly. Felt very safe throughout the entire process.",
      name: "Rohan Sharma",
      role: "Civil Engineer",
      rating: 5,
      img: "https://randomuser.me/api/portraits/men/37.jpg",
    },
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  const current = reviews[index];

  return (
    <section className="bg-white py-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-2xl font-semibold text-gray-800">Patients Says</h1>
        <p className="text-[#8492a6] mt-4 leading-relaxed max-w-[650px] mx-auto">
          Great doctor if you need your family member to get effective immediate
          assistance, emergency treatment or a simple consultation.
        </p>

        {/* Quote */}
        <p className="italic text-[#8492a6] mt-12 max-w-2xl font-[400] mx-auto">
          “ {current.quote} ”
        </p>

        {/* User Image */}
        <div className="mt-12 flex flex-col items-center">
          <img
            src={current.img}
            className="w-16 h-16 rounded-full object-cover"
            alt={current.name}
          />

          {/* Rating */}
          <div className="flex gap-1 mt-4">
            {[...Array(current.rating)].map((_, i) => (
              <span key={i} className="text-yellow-400 text-lg">
                ★
              </span>
            ))}
          </div>

          {/* Name */}
          <p className="mt-3 font-semibold text-blue-600">
            - {current.name}{" "}
            <span className="font-normal text-gray-500">{current.role}</span>
          </p>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {reviews.map((_, i) => (
            <div
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${
                i === index ? "bg-blue-500" : "bg-blue-200"
              }`}
            ></div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
