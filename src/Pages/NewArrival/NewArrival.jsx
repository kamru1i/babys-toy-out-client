import { useEffect } from "react";
import img1 from "../../assets/new arrival/A-Frame Cabin.png";
import img2 from "../../assets/new arrival/Land Rover Classic.png";
import img3 from "../../assets/new arrival/Table Football.png";
import img4 from "../../assets/new arrival/THE LORD OF THE RINGS.png";
import img5 from "../../assets/new arrival/Colosseum.png";
import img6 from "../../assets/new arrival/The Little Mermaid.png";
import AOS from "aos";
import "aos/dist/aos.css";

const NewArrival = () => {
  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  return (
    <div
      data-aos="fade-up"
      data-aos-duration="3000"
      className="mt-36 mb-16 px-7 lg:px-16"
    >
      <div className="space-y-6 mb-16">
        <h2 className="text-3xl lg:text-5xl font-bold text-center">
          New Arrival <span className="text-[#F79837]">Toy</span>
        </h2>
        <p className="text-center text-xl">
          The very recent and New updated item only for your kids
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-center rounded-box bg-white">
        <img
          className="w-full object-contain border border-[#F79837] shadow-lg p-5 h-96"
          src={img1}
          alt="LEGO A-Frame Cabin"
        />
        <div className="grid grid-cols-2 gap-4 w-full">
          <img
            className="w-full h-40 lg:h-44 object-contain border border-[#F79837] shadow-lg p-4"
            src={img2}
            alt="LEGO Land Rover Classic"
          />
          <img
            className="w-full h-40 lg:h-44 object-contain border border-[#F79837] shadow-lg p-4"
            src={img3}
            alt="LEGO Table Football"
          />
          <img
            className="w-full h-40 lg:h-44 object-contain border border-[#F79837] shadow-lg p-4"
            src={img4}
            alt="LEGO The Lord of the Rings"
          />
          <img
            className="w-full h-40 lg:h-44 object-contain border border-[#F79837] shadow-lg p-4"
            src={img5}
            alt="LEGO Colosseum"
          />
        </div>
        <img
          className="w-full object-contain border border-[#F79837] shadow-lg p-5 h-96"
          src={img6}
          alt="LEGO The Little Mermaid"
        />
      </div>
    </div>
  );
};

export default NewArrival;
