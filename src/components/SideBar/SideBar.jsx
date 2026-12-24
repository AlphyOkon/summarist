
import { NavLink, useNavigate } from "react-router-dom";
import { logoutUser } from "../../firebase/auth";
import {
  HiOutlineHome,
  HiOutlineBookOpen,
  HiOutlineCog,
  HiOutlineQuestionMarkCircle,
  HiOutlineLogout,
  HiOutlineStar,
} from "react-icons/hi";

import "./SideBar.css";

function SideBar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <aside className="sidebar">
      <div className="sidebar__logo">
        <img src="/images/logo.png" alt="Summarist" />
      </div>

      <nav className="sidebar__nav">
        <NavLink to="/for-you" className="sidebar__link">
          <HiOutlineHome />
          <span>For You</span>
        </NavLink>

        <NavLink to="/library" className="sidebar__link">
          <HiOutlineBookOpen />
          <span>My Library</span>
        </NavLink>

        <NavLink to="/choose-plan" className="sidebar__link">
          <HiOutlineStar />
          <span>Choose Your Plan</span>
        </NavLink>

        <NavLink to="/settings" className="sidebar__link">
          <HiOutlineCog />
          <span>Settings</span>
        </NavLink>
      </nav>

      <div className="sidebar__bottom">
        <button className="sidebar__link">
          <HiOutlineQuestionMarkCircle />
          <span>Help & Support</span>
        </button>

        <button
          className="sidebar__link"
          onClick={handleLogout}
        >
          <HiOutlineLogout />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
}

export default SideBar;
