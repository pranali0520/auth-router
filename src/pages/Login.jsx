import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../redux/authReducer";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const userData = { email, password };
    console.log("Logging in with data:", userData);
    dispatch(login({ user: userData }));
    navigate("/dashboard", { replace: true });
  };

  return (
    <div className=" w-100 mx-auto h-100 flex flex-col items-center pt-16 shadow-lg mt-20 rounded bg-sky-200">
      <h1 className=" font-semibold">Login Page</h1>
      <div className=" flex flex-col items-center mt-8 gap-4">
        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className=" p-2 rounded mb-4 w-90 bg-white shadow-lg"
        />

        <input
          type="password"
          placeholder="Your Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className=" p-2 rounded mb-4 w-90 bg-white shadow-lg"
        />
        <button
          onClick={handleLogin}
          className=" bg-blue-500 text-white p-2 rounded w-90"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;
