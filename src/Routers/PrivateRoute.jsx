import { useContext, useEffect, useRef } from "react";
import { Navigate, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import { ClipLoader } from "react-spinners";
import { AuthContext } from "../Providers/AuthContext";

const RedirectToLogin = ({ location }) => {
  const hasAlerted = useRef(false);

  useEffect(() => {
    if (!hasAlerted.current) {
      hasAlerted.current = true;
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "You have to login first to access this page",
      });
    }
  }, []);

  return <Navigate to="/login" state={{ from: location }} replace />;
};

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex items-center justify-center p-40">
        <ClipLoader color="#F79837" loading size={70} speedMultiplier={1} />
      </div>
    );
  }

  if (user) {
    return children;
  }

  return <RedirectToLogin location={location} />;
};

export default PrivateRoute;
