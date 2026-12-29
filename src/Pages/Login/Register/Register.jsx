import { useContext, useState } from "react";
import loginImg from "../../../assets/login/login.webp";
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
    <div className="my-12 lg:my-16 px-7 lg:px-16 flex flex-col lg:flex-row items-center gap-10">
      <img
        className="w-full lg:w-1/2 rounded-xl object-cover shadow-md"
        src={loginImg}
        alt="Baby's Toy Out register illustration"
      />
      <div className="w-full lg:w-1/2 card bg-base-100 border border-base-300 shadow-sm p-6 lg:p-12">
        <h2 className="text-3xl lg:text-5xl font-bold text-center mb-8">
          Create <span className="text-[#F79837]">Account</span>
        </h2>
        <form onSubmit={handleSubmit(handleRegister)}>
          <div className="space-y-5">
            <label className="flex flex-col gap-2 text-base font-medium">
              Name
              <input
                className="input input-bordered w-full bg-base-100"
                {...register("name", { required: "Name is required" })}
                placeholder="Your Name"
                type="text"
              />
              {errors.name && (
                <span className="text-sm text-error">
                  {errors.name.message}
                </span>
              )}
            </label>
            <label className="flex flex-col gap-2 text-base font-medium">
              Photo URL
              <input
                className="input input-bordered w-full bg-base-100"
                {...register("image", { required: "Photo URL is required" })}
                placeholder="https://..."
                type="url"
              />
              {errors.image && (
                <span className="text-sm text-error">
                  {errors.image.message}
                </span>
              )}
            </label>
            <label className="flex flex-col gap-2 text-base font-medium">
              Email
              <input
                className="input input-bordered w-full bg-base-100"
                {...register("email", { required: "Email is required" })}
                placeholder="Your Email"
                type="email"
              />
              {errors.email && (
                <span className="text-sm text-error">
                  {errors.email.message}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-2 text-base font-medium">
              Password
              <input
                className="input input-bordered w-full bg-base-100"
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
                <span className="text-sm text-error">
                  {errors.password.message}
                </span>
              )}
            </label>
            {errorMessage && (
              <p className="text-error font-semibold text-sm">{errorMessage}</p>
            )}
            <button
              className="btn w-full text-base font-bold text-white bg-[#F79837] border-2 border-[#F79837] rounded hover:bg-[#e58524] hover:border-[#e58524]"
              type="submit"
            >
              Register
            </button>
          </div>
        </form>
        <p className="text-base mt-6 text-center">
          Already have an account? Please{" "}
          <Link to="/login" className="underline text-[#F79837] font-semibold">
            Login
          </Link>
        </p>

        <div className="divider">OR</div>

        <button
          type="button"
          onClick={handleGoogleSignIn}
          className="btn btn-outline w-full inline-flex items-center gap-2 text-base font-semibold border-base-300 hover:bg-base-200 rounded-full"
        >
          <FcGoogle className="h-6 w-6" /> Sign In with Google
        </button>
      </div>
    </div>
  );
};

export default Register;
