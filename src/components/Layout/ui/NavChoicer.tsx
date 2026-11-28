import { useNavigate } from "react-router";
import { navs } from "../lib/layout-data";

export const NavChoicer = () => {
  const navigate = useNavigate();

  return (
    <div className="flex gap-4 text-orange-700 text-xl">
      {navs.map((n, key) => (
        <span
          key={key}
          onClick={() => navigate(n.link)}
          className="cursor-pointer"
        >
          {n.name}
        </span>
      ))}
    </div>
  );
};
