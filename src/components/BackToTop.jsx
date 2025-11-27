import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);

    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {visible && (
        <button
          onClick={scrollToTop}
          className="
            fixed bottom-6 right-6 
            w-10 h-10 rounded-full 
            bg-blue-600 text-white 
            flex items-center justify-center 
            shadow-xl 
            hover:bg-blue-700 
            transition-all 
            duration-300 
            animate-fade-in
          "
        >
          <ChevronUp />
        </button>
      )}
    </>
  );
}
