import follow1 from "../../assets/follow-us/follow-01.webp";
import follow2 from "../../assets/follow-us/follow-02.webp";
import follow3 from "../../assets/follow-us/follow-03.webp";
import follow4 from "../../assets/follow-us/follow-04.webp";
import follow5 from "../../assets/follow-us/follow-05.webp";
import follow6 from "../../assets/follow-us/follow-06.webp";
import follow7 from "../../assets/follow-us/follow-07.webp";
import logo from "../../assets/toy-logo.svg";
import { FaInstagram, FaArrowRight } from "react-icons/fa";

const FOLLOW_IMAGES = [
  { src: follow1, alt: "Instagram showcase 1" },
  { src: follow2, alt: "Instagram showcase 2" },
  { src: follow3, alt: "Instagram showcase 3" },
  { src: follow4, alt: "Instagram showcase 4" },
  { src: follow5, alt: "Instagram showcase 5" },
  { src: follow6, alt: "Instagram showcase 6" },
  { src: follow7, alt: "Instagram showcase 7" },
];

const FollowUs = () => {
  return (
    <div className="my-24 px-7 lg:px-16">
      <div className="space-y-4 mb-12">
        <h2 className="text-3xl lg:text-5xl font-bold text-center">
          Follow Us <span className="text-[#F79837]">Instagram</span>
        </h2>
        <p className="text-center text-lg lg:text-xl opacity-80">
          Follow us on Instagram to get every new toy drop and collector update.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {FOLLOW_IMAGES.map((item) => (
          <div
            key={item.alt}
            className="card bg-base-100 w-full h-full border border-[#F79837]/60 p-3 shadow-sm"
          >
            <img
              loading="lazy"
              className="w-full h-56 lg:h-32 object-cover rounded"
              src={item.src}
              alt={item.alt}
            />
            <div className="flex items-center justify-end mt-4 gap-2 text-sm opacity-80">
              <FaInstagram className="h-4 w-4" aria-hidden="true" />
              <span>Follow Us</span>
              <FaArrowRight className="h-3 w-3" aria-hidden="true" />
            </div>
          </div>
        ))}
      </div>

      <div className="stats stats-vertical lg:stats-horizontal bg-base-200 border border-base-300 shadow mt-14 w-full">
        <div className="stat">
          <div className="stat-figure text-primary">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              className="inline-block w-8 h-8 stroke-current"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </div>
          <div className="stat-title">Total Likes on Instagram</div>
          <div className="stat-value text-primary">25.6K</div>
          <div className="stat-desc">21% more than last month</div>
        </div>

        <div className="stat">
          <div className="stat-figure text-secondary">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              className="inline-block w-8 h-8 stroke-current"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          </div>
          <div className="stat-title">Page Views</div>
          <div className="stat-value text-secondary">2.6M</div>
          <div className="stat-desc">21% more than last month</div>
        </div>

        <div className="stat">
          <div className="stat-figure text-secondary">
            <div className="avatar avatar-online">
              <div className="w-16 rounded-full bg-base-100 p-1">
                <img src={logo} alt="Baby's Toy Out logo" />
              </div>
            </div>
          </div>
          <div className="stat-value">86%</div>
          <div className="stat-title">Engaged Collectors</div>
          <div className="stat-desc text-secondary">
            31 orders delivering now
          </div>
        </div>
      </div>
    </div>
  );
};

export default FollowUs;
