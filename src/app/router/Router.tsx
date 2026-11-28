import { Admin } from "@/pages/Admin";
import { Details } from "@/pages/Details";
import { MainPage } from "@/pages/Main";
import { Route, Routes } from "react-router";

const currentRoutes = [
  {
    path: "/",
    element: <MainPage />,
  },
  {
    path: "/details",
    element: <Details />,
  },
  {
    path: "/admin",
    element: <Admin />,
  },
];

export const Router = () => {
  return (
    <Routes>
      {currentRoutes.map((route) => (
        <Route key={route.path} path={route.path} element={route.element} />
      ))}
    </Routes>
  );
};
