import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { getProfile } from "../../services/authservices";

const PrivateRoute = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    getProfile()
      .then(() => {
        setAuthenticated(true);
        setLoading(false);
      })
      .catch(() => {
        setAuthenticated(false);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  return authenticated ? children : <Navigate to="/login" />;
};

export default PrivateRoute;
