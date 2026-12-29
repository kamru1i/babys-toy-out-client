import { useEffect } from "react";
import img1 from "../../../assets/gallery/lego-city-01.webp";
import img2 from "../../../assets/gallery/lego-city-02.webp";
import img3 from "../../../assets/gallery/lego-city-03.webp";
import img4 from "../../../assets/gallery/lego-starwar-01.webp";
import img5 from "../../../assets/gallery/lego-starwar-02.webp";
import img6 from "../../../assets/gallery/lego-starwar-03.webp";
import img7 from "../../../assets/gallery/lego-arch-01.webp";
import img8 from "../../../assets/gallery/lego-arch-02.webp";
import img9 from "../../../assets/gallery/lego-arch-03.webp";
import img10 from "../../../assets/gallery/lego-car-01.webp";
import img11 from "../../../assets/gallery/lego-car-02.webp";
import img12 from "../../../assets/gallery/lego-car-03.webp";
import AOS from "aos";
import "aos/dist/aos.css";

const GALLERY_IMAGES = [
  { src: img1, alt: "LEGO City Police Station Chase" },
  { src: img2, alt: "LEGO City Downtown Rescue Fire Hub" },
  { src: img3, alt: "LEGO City Express Passenger Train" },
  { src: img4, alt: "LEGO Star Wars Millennium Falcon" },
  { src: img5, alt: "LEGO Star Wars Imperial AT-AT Walker" },
  { src: img6, alt: "LEGO Star Wars X-Wing Starfighter" },
  { src: img7, alt: "LEGO Architecture Taj Mahal" },
  { src: img8, alt: "LEGO Architecture Paris Skyline" },
  { src: img9, alt: "LEGO Architecture Empire State Tower" },
  { src: img10, alt: "LEGO Technic Ferrari Daytona SP3" },
  { src: img11, alt: "LEGO Technic Bugatti Chiron" },
  { src: img12, alt: "LEGO Speed Champions Porsche 911 GT3 RS" },
];

const Gallery = () => {
  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  return (
    <div
      data-aos="fade-up"
      data-aos-duration="1200"
      className="mt-24 mb-16 px-7 lg:px-16"
    >
      <div className="space-y-4">
        <h2 className="text-3xl lg:text-5xl font-bold text-center">
          Hot <span className="text-[#F79837]">Gallery</span>
        </h2>
        <p className="text-center text-lg lg:text-xl opacity-80">
          The collector LEGO builds your family will love for years to come.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {GALLERY_IMAGES.map((item) => (
          <div
            key={item.alt}
            className="border border-[#F79837]/60 bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow"
          >
            <img
              loading="lazy"
              className="h-72 w-full object-contain hover:scale-105 transition-transform duration-300"
              src={item.src}
              alt={item.alt}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
