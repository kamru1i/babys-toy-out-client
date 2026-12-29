import { useContext, useState } from "react";
import loginImg from "../../../assets/Login/login.jpg";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { AuthContext } from "../../../Providers/AuthContext";
import useTitle from "../../../hooks/useTitle";

const Register = () => {
  const { createUser, googleLogin, updateUserProfile } =
    useContext(AuthContext);
  const [errorMessage, setErrorMessage] = useState("");

  const location = useLocation();
  const navigate = useNavigate();
  useTitle("Register");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleRegister = async (data) => {
    setErrorMessage("");

    if (data.password.length < 6) {
      setErrorMessage("Passwords must be at least 6 characters");
      return;
    }

    try {
      await createUser(data.email, data.password);
      await updateUserProfile(data.name, data.image);
      navigate(location.state?.from?.pathname || "/", { replace: true });
    } catch (error) {
      setErrorMessage(error.message);
    }
  };

  const handleGoogleSignIn = () => {
    setErrorMessage("");
    googleLogin()
      .then(() => {
        navigate(location.state?.from?.pathname || "/", { replace: true });
      })
      .catch((error) => {
        setErrorMessage(error.message);
      });
  };

  return (
    <div className="my-16 px-7 lg:px-16 flex flex-col lg:flex-row items-center gap-10">
      <img
        className="w-full lg:w-1/2 rounded-lg object-cover"
        src={loginImg}
        alt="Baby's Toy Out register illustration"
      />
      <div className="w-full lg:w-1/2 card border border-gray-300 p-6 lg:p-16">
        <h2 className="text-3xl lg:text-5xl font-bold text-center mb-10 lg:mb-14">
          Please Register
        </h2>
        <form onSubmit={handleSubmit(handleRegister)}>
          <div className="space-y-6">
            <label className="flex flex-col gap-2 text-lg">
              Name
              <input
                className="p-4 border border-gray-300 rounded"
                {...register("name", { required: "Name is required" })}
                placeholder="Your Name"
                type="text"
              />
              {errors.name && (
                <span className="text-sm text-red-600">
                  {errors.name.message}
                </span>
              )}
            </label>
            <label className="flex flex-col gap-2 text-lg">
              Photo URL
              <input
                className="p-4 border border-gray-300 rounded"
                {...register("image", { required: "Photo URL is required" })}
                placeholder="Photo URL"
                type="url"
              />
              {errors.image && (
                <span className="text-sm text-red-600">
                  {errors.image.message}
                </span>
              )}
            </label>
            <label className="flex flex-col gap-2 text-lg">
              Email
              <input
                className="p-4 border border-gray-300 rounded"
                {...register("email", { required: "Email is required" })}
                placeholder="Your Email"
                type="email"
              />
              {errors.email && (
                <span className="text-sm text-red-600">
                  {errors.email.message}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-2 text-lg">
              Password
              <input
                className="p-4 border border-gray-300 rounded"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Passwords must be at least 6 characters",
                  },
                })}
                placeholder="Your password"
                type="password"
              />
              {errors.password && (
                <span className="text-sm text-red-600">
                  {errors.password.message}
                </span>
              )}
            </label>
            {errorMessage && (
              <p className="text-red-600 font-semibold">{errorMessage}</p>
            )}
            <button
              className="btn btn-ghost text-lg font-bold text-white bg-[#F79837] w-full border-2 border-[#F79837] rounded hover:bg-transparent hover:text-[#F79837]"
              type="submit"
            >
              Register
            </button>
          </div>
        </form>
        <p className="text-lg mt-6 text-center">
          Already have an account? Please{" "}
          <Link to="/login" className="underline text-[#F79837]">
            Login
          </Link>
        </p>

        <div className="flex items-center justify-center mt-6 gap-6">
          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="btn btn-outline inline-flex items-center gap-2 text-lg font-semibold border-2 border-[#F79837] hover:bg-[#F79837] hover:text-white hover:border-[#F79837] rounded-full"
          >
            <FcGoogle className="h-6 w-6" /> Sign In with Google
          </button>
        </div>
      </div>
    </div>
  );
};

export default Register;
