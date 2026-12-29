import { useEffect } from "react";
import img1 from "../../assets/new-arrival/a-frame-cabin.webp";
import img2 from "../../assets/new-arrival/land-rover-classic.webp";
import img3 from "../../assets/new-arrival/table-football.webp";
import img4 from "../../assets/new-arrival/lord-of-the-rings.webp";
import img5 from "../../assets/new-arrival/colosseum.webp";
import img6 from "../../assets/new-arrival/little-mermaid.webp";
import AOS from "aos";
import "aos/dist/aos.css";

const NewArrival = () => {
  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  return (
    <div
      data-aos="fade-up"
      data-aos-duration="1200"
      className="mt-24 mb-16 px-7 lg:px-16"
    >
      <div className="space-y-4 mb-12">
        <h2 className="text-3xl lg:text-5xl font-bold text-center">
          New Arrival <span className="text-[#F79837]">Toy</span>
        </h2>
        <p className="text-center text-lg lg:text-xl opacity-80">
          The newest display sets freshly added to our collection.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-center rounded-box bg-base-200 p-4">
        <img
          loading="lazy"
          className="w-full object-contain border border-[#F79837]/60 bg-white rounded-xl shadow-md p-5 h-96"
          src={img1}
          alt="LEGO A-Frame Cabin"
        />
        <div className="grid grid-cols-2 gap-4 w-full">
          <img
            loading="lazy"
            className="w-full h-40 lg:h-44 object-contain border border-[#F79837]/60 bg-white rounded-xl shadow-md p-4"
            src={img2}
            alt="LEGO Land Rover Classic"
          />
          <img
            loading="lazy"
            className="w-full h-40 lg:h-44 object-contain border border-[#F79837]/60 bg-white rounded-xl shadow-md p-4"
            src={img3}
            alt="LEGO Table Football"
          />
          <img
            loading="lazy"
            className="w-full h-40 lg:h-44 object-contain border border-[#F79837]/60 bg-white rounded-xl shadow-md p-4"
            src={img4}
            alt="LEGO The Lord of the Rings"
          />
          <img
            loading="lazy"
            className="w-full h-40 lg:h-44 object-contain border border-[#F79837]/60 bg-white rounded-xl shadow-md p-4"
            src={img5}
            alt="LEGO Colosseum"
          />
        </div>
        <img
          loading="lazy"
          className="w-full object-contain border border-[#F79837]/60 bg-white rounded-xl shadow-md p-5 h-96"
          src={img6}
          alt="LEGO The Little Mermaid"
        />
      </div>
    </div>
  );
};

export default NewArrival;
