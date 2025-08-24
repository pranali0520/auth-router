import React from "react";
import Header from "./Header";
import AppRoutes from "../routes/AppRoutes";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
};

export default MainLayout;
