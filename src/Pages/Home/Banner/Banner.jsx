import { Link } from "react-router-dom";
import heroBg from "../../../assets/banner-hero.webp";

const Banner = () => {
  return (
    <div
      className="hero min-h-[calc(100svh-74px)] bg-cover bg-center"
      style={{
        backgroundImage: `url(${heroBg})`,
      }}
    >
      <div className="hero-content max-w-none w-full h-full min-h-[calc(100svh-74px)] justify-start items-center text-left text-white bg-gradient-to-r from-[#111827]/90 via-[#111827]/65 to-transparent px-7 lg:px-16 py-16">
        <div className="max-w-3xl">
          <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#F79837]/20 border border-[#F79837]/50 text-[#F79837] font-semibold text-sm tracking-wide">
            Curated Collector LEGO Marketplace
          </span>
          <h1 className="mb-5 text-4xl lg:text-7xl font-extrabold leading-tight">
            Baby&apos;s <span className="text-[#F79837]">Toy Out,</span> Makes a
            Sweet Memory
          </h1>
          <p className="mb-8 text-lg lg:text-xl text-gray-200 max-w-2xl">
            Discover authentic LEGO City, Star Wars, Architecture, and Technic
            sets with real-time filtering, customer reviews, wishlist, and
            seamless demo checkout.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/allToys"
              className="inline-block px-6 py-3 text-lg font-bold bg-[#F79837] text-white border-2 border-[#F79837] rounded-lg hover:bg-transparent hover:text-[#F79837] transition-colors"
            >
              Explore Toys
            </Link>
            <a
              href="#categories"
              className="inline-block px-6 py-3 text-lg font-bold text-white border-2 border-white/70 rounded-lg hover:bg-white hover:text-gray-900 transition-colors"
            >
              Browse Categories
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
