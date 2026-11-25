import { Details } from "@/pages/Details";
import { MainPage } from "@/pages/Main";
import { Route, Routes } from "react-router";
// import { MainPage } from "../../pages/Main";
// import { GameContainer } from "../../pages/Game";

const currentRoutes = [
  {
    path: "/",
    element: <MainPage />,
  },
  {
    path: "/details",
    element: <Details />,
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
