import { useContext, useState } from "react";
import loginImg from "../../../assets/Login/login.jpg";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { AuthContext } from "../../../Providers/AuthContext";
import useTitle from "../../../hooks/useTitle";

const Login = () => {
  const { logInUser, googleLogin } = useContext(AuthContext);
  const [errorMessage, setErrorMessage] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  useTitle("Login");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleLogin = (data) => {
    setErrorMessage("");
    if (data.password.length < 6) {
      setErrorMessage("Passwords must be at least 6 characters");
      return;
    }
    logInUser(data.email, data.password)
      .then(() => {
        navigate(location.state?.from?.pathname || "/", { replace: true });
      })
      .catch((error) => {
        setErrorMessage(error.message);
      });
  };

  const handleGoogleLogin = () => {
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
        alt="Baby's Toy Out login illustration"
      />
      <div className="w-full lg:w-1/2 card border border-gray-300 p-6 lg:p-16">
        <h2 className="text-3xl lg:text-5xl font-bold text-center mb-10 lg:mb-14">
          Please Login
        </h2>
        <form onSubmit={handleSubmit(handleLogin)}>
          <div className="space-y-6">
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
              Login
            </button>
          </div>
        </form>
        <p className="text-lg mt-6 text-center">
          No account yet? Please{" "}
          <Link to="/register" className="underline text-[#F79837]">
            Register
          </Link>
        </p>

        <div className="flex items-center justify-center mt-6 gap-6">
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="btn btn-outline inline-flex items-center gap-2 text-lg font-semibold border-2 border-[#F79837] hover:bg-[#F79837] hover:text-white hover:border-[#F79837] rounded-full"
          >
            <FcGoogle className="h-6 w-6" /> Login with Google
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
