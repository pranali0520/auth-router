import React, { use } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { logout } from "../redux/authReducer";

const Header = () => {
  const dispatch = useDispatch();
  const { isAuth } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className=" w-0.5/1 h-16 bg-gray-800 text-white flex justify-between items-center px-4">
      <div className=" flex gap-8 items-center">
        <h1>REDUX APP</h1>
        <ul className=" flex gap-4">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to={"/about"}>About</Link>
          </li>
          {isAuth && (
            <li>
              <Link to={"/dashboard"}>Dashboard</Link>
            </li>
          )}
        </ul>
      </div>
      {isAuth ? (
        <Link
          to={"/login"}
          onClick={handleLogout}
          className=" bg-blue-100 text-black rounded p-1 px-3 "
        >
          Logout
        </Link>
      ) : (
        <Link
          to={"/login"}
          className=" bg-blue-100 text-black rounded p-1 px-3 "
        >
          Login
        </Link>
      )}
    </div>
  );
};

export default Header;
