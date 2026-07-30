import { useEffect } from "react";
import { useDispatch } from "react-redux";
import api from "../services/api";
import { signInSuccess } from "../redux/user/userSlice";

const AuthInitializer = ({ children }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await api.get("/auth/me");

        dispatch(signInSuccess(res.data.user));
      } catch (error) {
        // User is not logged in
      }
    };

    checkAuth();
  }, [dispatch]);

  return children;
};

export default AuthInitializer;