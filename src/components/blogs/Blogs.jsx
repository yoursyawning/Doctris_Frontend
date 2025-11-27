import {
  Calendar,
  Clock,
  Heart,
  MessageCircle,
  ChevronRight,
} from "lucide-react";
import blog1 from "../../assets/blog_img_1.jpg";
import blog2 from "../../assets/blog_img_2.jpg";
import blog3 from "../../assets/blog_img_3.jpg";
import image6 from "../../assets/footer_images/image-1.png";
import image5 from "../../assets/footer_images/image-2.png";
import image4 from "../../assets/footer_images/image-3.png";
import image3 from "../../assets/footer_images/image-4.png";
import image2 from "../../assets/footer_images/image-5.png";
import image1 from "../../assets/footer_images/image-6.png";

const blogs = [
  {
    img: blog2,
    date: "20th November, 2020",
    read: "5 min read",
    title: "You can easily connect to doctor and make a treatment",
  },
  {
    img: blog3,
    date: "20th November, 2020",
    read: "5 min read",
    title: "Lockdowns lead to fewer people seeking medical care",
  },
  {
    img: blog1,
    date: "20th November, 2020",
    read: "5 min read",
    title: "Emergency medicine research course for the doctors",
  },
];

const Blogs = () => {
  return (
    <div className="w-full min-h-[800px] flex flex-col items-center pt-2 px-4 sm:px-6 gap-12">
      <div className="flex flex-col items-center text-center gap-2 max-w-[620px]">
        <span className="text-[12px] bg-[#396CF01A] rounded-full text-[#396CF0] tracking-[.5px] py-1 px-3 font-semibold">
          Read News
        </span>

        <h4 className="text-[28px] font-semibold text-[#212529]">
          Latest News & Blogs
        </h4>

        <p className="text-[14px] font-medium text-[#8492a6]">
          Great doctor if you need your family member to get effective immediate
          assistance, emergency treatment or a simple consultation.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-[1300px]">
        {blogs.map((blog, index) => (
          <div
            key={index}
            className="bg-white rounded-[0.375rem] shadow-sm transition-all duration-300"
          >

            <img
              src={blog.img}
              className="w-full h-[240px] object-cover rounded-t-[0.375rem] border-b-[2px] border-black shadow-[0_4px_10px_rgba(0,0,0,0.2)] block"
            />

   
            <div className="p-5">
     
              <div className="flex items-center gap-4 text-[13.5px] text-[#8492a6] font-medium mb-3">
                <span className="flex items-center gap-1">
                  <Calendar className="text-[#212529]" size={14} /> {blog.date}
                </span>

                <span className="flex items-center gap-1">
                  <Clock className="text-[#212529]" size={14} /> {blog.read}
                </span>
              </div>

   
              <h3 className="text-[18px] font-semibold text-[#212529] leading-snug mb-6 hover:text-[#396cf0] transition-all duration-300 cursor-pointer">
                {blog.title}
              </h3>

              <div className="flex items-center justify-between mt-6">
                <div className="flex items-center gap-4 text-[#8492a6]">
                  <span className="flex items-center gap-1 hover:text-[#396cf0] transition-all duration-300 text-[14px]">
                    <Heart size={15} /> 33
                  </span>
                  <span className="flex items-center gap-1 text-[14px] hover:text-[#396cf0] transition-all duration-300">
                    <MessageCircle size={15} /> 08
                  </span>
                </div>

                <a
                  href="#"
                  className="flex items-center gap-1 text-[#396cf0] font-medium text-[15px]"
                >
                  Read More <ChevronRight size={16} />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* LOGO STRIP SECTION */}
      <div className="w-full py-18 bg-[#f8f9fa]">
        <div className="max-w-[1300px] mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center">
          <img
            src={image1}
            alt="logo 1"
            className="w-[130px] transition"
          />
          <img
            src={image2}
            alt="logo 2"
            className="w-[130px] transition"
          />
          <img
            src={image3}
            alt="logo 3"
            className="w-[130px]  transition"
          />
          <img
            src={image4}
            alt="logo 4"
            className="w-[130px] transition"
          />
          <img
            src={image5}
            alt="logo 5"
            className="w-[130px]  transition"
          />
          <img
            src={image6}
            alt="logo 6"
            className="w-[130px]  transition"
          />
        </div>
      </div>
    </div>
  );
};

export default Blogs;
