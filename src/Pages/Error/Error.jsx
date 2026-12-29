import error404 from "../../assets/error-404.jpg";
import { Link } from "react-router-dom";
import useTitle from "../../hooks/useTitle";

const Error = () => {
  useTitle("Error");

  return (
    <div className="flex flex-col items-center justify-center px-6 py-8">
      <img
        className="w-full max-w-xl mx-auto h-[calc(100vh-140px)] object-contain"
        src={error404}
        alt="Page not found"
      />
      <Link
        to="/"
        className="inline-block mt-4 mb-6 px-6 py-3 text-lg font-bold bg-[#F79837] text-white border-2 border-[#F79837] rounded hover:bg-transparent hover:text-[#F79837] transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default Error;
