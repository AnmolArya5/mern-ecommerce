import { Button, Label, TextInput, Alert } from "flowbite-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import api from "../services/api";
import {
  signInStart,
  signInSuccess,
  signInFailure,
} from "../redux/user/userSlice";

const SignIn = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { loading, error } = useSelector((state) => state.user);

  const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.id]: e.target.value,
  });
};

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.email || !formData.password) {
    return dispatch(signInFailure("All fields are required."));
  }

  try {
    dispatch(signInStart());

    const res = await api.post("/auth/signin", formData);

    dispatch(signInSuccess(res.data.user));

    navigate("/");
  } catch (error) {
    dispatch(
      signInFailure(
        error.response?.data?.message || "Something went wrong."
      )
    );
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-lg">

        <h1 className="mb-6 text-center text-3xl font-bold">
          Sign In
        </h1>

        <form className="space-y-4" onSubmit={handleSubmit}>

          <div>
            <Label htmlFor="email" value="Email" />
            <TextInput
              id="email"
              type="email"
              placeholder="Enter email"
                value={formData.email}
                onChange={handleChange}
            />
          </div>

          <div>
            <Label htmlFor="password" value="Password" />
            <TextInput
              id="password"
              type="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:bg-gradient-to-bl focus:ring-cyan-300 dark:focus:ring-cyan-800"
            disabled={loading}
          >
            {loading ? "Loading..." : "Sign In"}
          </Button>
          

          {error && (
            <Alert color="failure">
              {error}
            </Alert>
          )}

        </form>

        <p className="mt-5 text-center">
          Don't have an account?{" "}
          <Link
            to="/sign-up"
            className="text-blue-600 hover:underline"
          >
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  );
};

export default SignIn;