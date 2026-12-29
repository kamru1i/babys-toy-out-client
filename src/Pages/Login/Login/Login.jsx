import { useContext, useState } from "react";
import loginImg from "../../../assets/login/login.webp";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { FaRocket } from "react-icons/fa";
import { AuthContext } from "../../../Providers/AuthContext";
import { DEMO_EMAIL } from "../../../Providers/AuthProvider";
import useTitle from "../../../hooks/useTitle";

const Login = () => {
  const { logInUser, googleLogin, demoLogin } = useContext(AuthContext);
  const [errorMessage, setErrorMessage] = useState("");
  const [demoLoading, setDemoLoading] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  useTitle("Login");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const redirectTo = location.state?.from?.pathname || "/";

  const handleLogin = (data) => {
    setErrorMessage("");
    if (data.password.length < 6) {
      setErrorMessage("Passwords must be at least 6 characters");
      return;
    }
    logInUser(data.email, data.password)
      .then(() => {
        navigate(redirectTo, { replace: true });
      })
      .catch((error) => {
        setErrorMessage(error.message);
      });
  };

  const handleGoogleLogin = () => {
    setErrorMessage("");
    googleLogin()
      .then(() => {
        navigate(redirectTo, { replace: true });
      })
      .catch((error) => {
        setErrorMessage(error.message);
      });
  };

  const handleDemoLogin = async () => {
    setErrorMessage("");
    setDemoLoading(true);
    try {
      await demoLogin();
      navigate(redirectTo, { replace: true });
    } catch (error) {
      setErrorMessage(error.message || "Demo login failed. Please try again.");
    } finally {
      setDemoLoading(false);
    }
  };

  return (
    <div className="my-12 lg:my-16 px-7 lg:px-16 flex flex-col lg:flex-row items-center gap-10">
      <img
        className="w-full lg:w-1/2 rounded-xl object-cover shadow-md"
        src={loginImg}
        alt="Baby's Toy Out login illustration"
      />
      <div className="w-full lg:w-1/2 card bg-base-100 border border-base-300 shadow-sm p-6 lg:p-12">
        <h2 className="text-3xl lg:text-5xl font-bold text-center mb-6">
          Please <span className="text-[#F79837]">Login</span>
        </h2>

        <div className="mb-8 p-4 rounded-xl bg-base-200 border border-[#F79837]/50 text-center space-y-3">
          <p className="text-sm opacity-80">
            Recruiter or visitor? Try the marketplace instantly with preloaded
            seller listings ({DEMO_EMAIL}).
          </p>
          <button
            type="button"
            disabled={demoLoading}
            onClick={handleDemoLogin}
            className="btn w-full bg-[#F79837] text-white border-[#F79837] hover:bg-[#e58524] hover:border-[#e58524] text-base font-bold"
          >
            <FaRocket aria-hidden="true" />
            {demoLoading ? "Signing in as Demo..." : "Try Demo Account"}
          </button>
        </div>

        <form onSubmit={handleSubmit(handleLogin)}>
          <div className="space-y-5">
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
              className="btn btn-outline w-full text-base font-bold border-2 border-[#F79837] text-[#F79837] hover:bg-[#F79837] hover:text-white hover:border-[#F79837]"
              type="submit"
            >
              Login with Email
            </button>
          </div>
        </form>

        <p className="text-base mt-6 text-center">
          No account yet? Please{" "}
          <Link to="/register" className="underline text-[#F79837] font-semibold">
            Register
          </Link>
        </p>

        <div className="divider">OR</div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="btn btn-outline w-full inline-flex items-center gap-2 text-base font-semibold border-base-300 hover:bg-base-200 rounded-full"
        >
          <FcGoogle className="h-6 w-6" /> Login with Google
        </button>
      </div>
    </div>
  );
};

export default Login;
