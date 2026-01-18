import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import { FreeMode, Pagination, Navigation, Autoplay } from "swiper/modules";
import "./projects.css";

// 🔹 Dummy Projects Data with dynamic links
const projectsData = [
  {
    id: 1,
    name: "NOLOGO Racing Shop",
    description:
      "E-commerce website selling BMX and MTB racing apparel and accessories online.",
    image: "/Compound_Path__1.avif",
    link: "https://www.nologoracing.ch/",
  },
  {
    id: 2,
    name: "CricMax Cricket Platform",
    description:
      "Cricket coaching platform showcasing training programs, facilities, academies and services.",
    image: "/Cricmax-Logo-RGB-full-colour-Horizontal.png",
    link: "https://cricmax.com/",
  },
  {
    id: 3,
    name: "Acodely Corporate Website",
    description:
      "Corporate service website presenting company profile, services, expertise and business solutions.",
    image: "/Group-1000004177.svg",
    link: "https://acodely.se/",
  },
  {
    id: 4,
    name: "Hammer Teams Store",
    description:
      "Sports merchandise e-commerce website offering team gear and branded products.",
    image: "/hammer-cricket-logo.webp",
    link: "https://hammerteams.com/",
  },
  {
    id: 5,
    name: "Trey5 Dispensary Store",
    description:
      "Online dispensary e-commerce store selling hemp, CBD products and accessories.",
    image: "/Image-5.jpg",
    link: "https://trey5dispensary.com/",
  },
  {
    id: 6,
    name: "GotThisForYou Store",
    description:
      "Product-based business website showcasing lifestyle and wellness related offerings.",
    image: "/image-32.png",
    link: "https://gotthisforyou.com/",
  },
  {
    id: 7,
    name: "Forecastable SaaS",
    description:
      "SaaS landing page explaining forecasting software features and business value.",
    image: "/logo-1.svg",
    link: "https://forecastable.com/",
  },
  {
    id: 8,
    name: "SmartBuyRes Store",
    description:
      "E-commerce platform selling multiple consumer products through online shopping experience.",
    image: "/Logo-SmartBuyres.webp",
    link: "https://smartbuyres.com/",
  },
  {
    id: 9,
    name: "J Silver Business",
    description:
      "Corporate business website presenting industrial services, company overview and contact information.",
    image: "/logo.png",
    link: "http://jsilveraltd.com/",
  },
  {
    id: 10,
    name: "Networkers Platform",
    description:
      "Business networking website focused on professional connections and community engagement.",
    image: "/NETWORKERS_LOGO-PNG-2-1.png",
    link: "https://networkers.biz/",
  },
  {
    id: 11,
    name: "Positive Zen Energy",
    description:
      "Wellness e-commerce website selling energy and lifestyle related products online.",
    image: "/positivezenenergy-logo.webp",
    link: "https://positivezenenergy.com/",
  },
  {
    id: 12,
    name: "Rajasthan Coach Builders",
    description:
      "Business landing page designed for showcasing services and generating customer leads.",
    image: "/rcbpl1-2.webp",
    link: "https://ewebworld.in/client-demo/rajasthan-coach-builders/",
  },
  {
    id: 13,
    name: "Sabal Services",
    description:
      "Corporate services website highlighting business solutions, expertise and client trust.",
    image: "/Sabal-Services-Logo-3.png",
    link: "https://sabalservices.com/",
  },
  {
    id: 14,
    name: "Sta Terra",
    description:
      "Corporate landing page focused on brand presence and business inquiries.",
    image: "/StaLogo-1.webp",
    link: "https://sta-terra.com/",
  },
  {
    id: 15,
    name: "Dad and Kid",
    description:
      "Brand e-commerce website showcasing products with modern shopping experience.",
    image: "/dadandkid.png",
    link: "https://dadandkid.com/",
  },
  {
    id: 16,
    name: "SportsMax Media",
    description:
      "Sports media platform providing news, updates and community driven content.",
    image: "/Sportsmax-RGB-white-color-png-1 1.svg",
    link: "https://thesportsmax.com/",
  },
  {
    id: 17,
    name: "Nordic Physio",
    description:
      "Healthcare website presenting physiotherapy services, treatments and patient information.",
    image: "/Mask group.png",
    link: "https://nordicphysio.com.au/",
  },
  {
    id: 18,
    name: "Vita Planners",
    description:
      "Financial services landing page explaining planning solutions and consultation offerings.",
    image: "/image 278.svg",
    link: "https://ewebworld.in/client-demo/vitaplanners/",
  },
  {
    id: 19,
    name: "CricMax Connect",
    description:
      "Cricket community platform connecting players, teams and sports enthusiasts.",
    image: "/Cricmax-Connect-RGB-Full-Color-Horizontal.png",
    link: "https://cricmaxconnect.com/",
  },
  {
    id: 20,
    name: "Regent Landing",
    description:
      "Real-estate landing page built for brand visibility and lead generation.",
    image: "/Container.svg",
    link: "https://ewebworld.in/client-demo/regent/",
  },
];



export default function Projects() {
  return (
<>
  <div className="text-center mb-14 px-4" id="project">
          <h2 className="text-4xl font-bold text-white mb-4">
            My Projects
          </h2>
         <p className="text-gray-400 max-w-2xl mx-auto">
  This portfolio includes selected projects that highlight my hands-on
  experience in designing and developing complete web solutions. These works are
  shared to demonstrate my technical capabilities and professional growth.
</p>

        </div>


    
   <Swiper
  slidesPerView={3}
  spaceBetween={30}
  freeMode={true}
  loop={true} 
  //  autoplay={{
  //         delay: 3000,
  //         disableOnInteraction: false,
  //       }}
  pagination={{ clickable: true }}
  navigation={false}   // 🔥 yeh line add
  modules={[FreeMode, Pagination, Navigation, Autoplay]}
  breakpoints={{
    320: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  }}
  className="mySwiper pb-10"
>
      {projectsData.map((project) => (
        <SwiperSlide key={project.id}>
          <div className="h-full bg-[#040506] border border-gray-800 p-6 
                          flex flex-col items-center text-center 
                          hover:border-[#9685fe] transition-all duration-300">
            
            {/* Project Image / Logo */}
            {/* <div className="w-16 h-20 rounded-xl bg-black flex items-center justify-center mb-4">
              <img
                src={project.image}
                alt={project.name}
                className="w-10 h-10 object-contain"
              />
            </div> */}

<div className="rounded-xl bg-black flex items-center justify-center mb-4 project-image-box">
              <img
                src={project.image}
                alt={project.name}
                className="project-image"
              />
            </div>
            {/* Project Name */}
            <h3 className="text-white text-lg font-semibold mb-2">
              {project.name}
            </h3>

            {/* Project Description */}
            <p className="text-gray-400 text-sm mb-6">
              {project.description}
            </p>

            {/* Button with dynamic link */}
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto px-5 py-2 text-sm font-medium rounded-full
             bg-[#9685fe] text-white
             border-2 border-[#9685fe]
             hover:bg-transparent hover:text-[#9685fe]
             transition-all duration-300"
            >
              View More →
            </a>

          </div>
        </SwiperSlide>
      ))}

    
    </Swiper>
    </>
  );
}
