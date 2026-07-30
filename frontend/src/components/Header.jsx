import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import api from "../services/api";
import { useDispatch } from "react-redux";
import { signOut } from "../redux/user/userSlice";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const { currentUser } = useSelector((state) => state.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
  try {
    await api.post("/auth/signout");

    dispatch(signOut());

    navigate("/sign-in");
  } catch (error) {
    console.log(error);
  }
};

  return (
    <header className="bg-white shadow-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-blue-600"
        >
          MERN Shop
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-6">

          <Link
            to="/"
            className="hover:text-blue-600"
          >
            Home
          </Link>

          {currentUser ? (
            <>
              <Link
               to="/profile"
               className="hover:text-blue-600"
             >
               {currentUser.username}
             </Link>
           
             <button
               onClick={handleLogout}
               className="text-red-600 hover:text-red-700"
             >
               Logout
             </button>
            </>
          ) : (
            <>
              <Link
                to="/sign-in"
                className="hover:text-blue-600"
              >
                Sign In
              </Link>

              <Link
                to="/sign-up"
                className="hover:text-blue-600"
              >
                Sign Up
              </Link>
            </>
          )}

        </nav>

      </div>
    </header>
  );
};

export default Header;