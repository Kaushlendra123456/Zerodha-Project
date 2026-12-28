import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { clearSession } from "../../api";

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    clearSession();
    navigate("/login", { replace: true });
  }, [navigate]);

  return null;
}

export default Logout;