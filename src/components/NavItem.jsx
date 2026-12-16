import { NavLink } from "react-router-dom";

const NavItem = ({ to, label, onClick }) => {
  return (
    <NavLink
      to={to}
      end={to === "/"}
      onClick={onClick} // closes the mobile menu after you pick a page
      className={({ isActive }) =>
        `p-2 rounded-ui block ${
          isActive
            ? "bg-[linear-gradient(to_right,#f97316,#f59e0b)]  text-slate-900 w-[90%] "
            : "hover:bg-sky-400/10 hover:text-[var(--generic-7)] w-[90%] hover:animate-pulse-once text-[var(--generic-2)]"
        }`
      }
    >
      {label}
    </NavLink>
  );
};

export default NavItem;
